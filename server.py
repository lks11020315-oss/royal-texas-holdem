"""
Zero-dependency Async HTTP + RFC 6455 WebSocket Server for Royal Texas Hold'em Online.
Runs on Python 3.9+ standard library only (no pip install required).

Usage:
    python server.py
    PORT=8765 python server.py
"""
from __future__ import annotations

import asyncio
import base64
import hashlib
import json
import mimetypes
import os
import random
import socket
import struct
import time
from pathlib import Path
from typing import Any, Dict, Optional, Set, Tuple

from holdem_server_engine import OnlineHoldemRoom

BASE_DIR = Path(__file__).resolve().parent
WS_GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"

ALLOWED_STATIC = {
    "/": "index.html",
    "/index.html": "index.html",
    "/styles.css": "styles.css",
    "/game.js": "game.js",
    "/js/eggy.js": "js/eggy.js",
    "/js/skins.js": "js/skins.js",
    "/js/evaluator.js": "js/evaluator.js",
    "/js/ai.js": "js/ai.js",
    "/js/advisor.js": "js/advisor.js",
    "/js/engine.js": "js/engine.js",
    "/js/sound.js": "js/sound.js",
    "/js/multiplayer.js": "js/multiplayer.js",
    "/js/app.js": "js/app.js",
}


class WSClient:
    def __init__(self, reader: asyncio.StreamReader, writer: asyncio.StreamWriter):
        self.reader = reader
        self.writer = writer
        self.uid: Optional[str] = None
        self.room_code: Optional[str] = None
        self.closed = False

    async def send_json(self, payload: Dict[str, Any]) -> None:
        if self.closed:
            return
        try:
            data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
            frame = encode_ws_frame(data, opcode=0x1)
            self.writer.write(frame)
            await self.writer.drain()
        except Exception:
            self.closed = True

    async def close(self) -> None:
        if self.closed:
            return
        self.closed = True
        try:
            self.writer.write(encode_ws_frame(b"", opcode=0x8))
            await self.writer.drain()
        except Exception:
            pass
        try:
            self.writer.close()
            await self.writer.wait_closed()
        except Exception:
            pass


def encode_ws_frame(payload: bytes, opcode: int = 0x1) -> bytes:
    header = bytearray()
    header.append(0x80 | (opcode & 0x0F))
    length = len(payload)
    if length < 126:
        header.append(length)
    elif length < 65536:
        header.append(126)
        header.extend(struct.pack("!H", length))
    else:
        header.append(127)
        header.extend(struct.pack("!Q", length))
    return bytes(header) + payload


async def read_ws_frame(reader: asyncio.StreamReader) -> Tuple[Optional[int], Optional[bytes]]:
    try:
        hdr = await reader.readexactly(2)
    except Exception:
        return None, None
    b1, b2 = hdr[0], hdr[1]
    opcode = b1 & 0x0F
    masked = (b2 & 0x80) != 0
    length = b2 & 0x7F
    try:
        if length == 126:
            length = struct.unpack("!H", await reader.readexactly(2))[0]
        elif length == 127:
            length = struct.unpack("!Q", await reader.readexactly(8))[0]
        if length > 2 * 1024 * 1024:  # 2MB safety cap
            return None, None
        mask_key = await reader.readexactly(4) if masked else b""
        data = await reader.readexactly(length)
    except Exception:
        return None, None

    if masked:
        data = bytes(b ^ mask_key[i & 3] for i, b in enumerate(data))
    return opcode, data


class HoldemOnlineServer:
    def __init__(self) -> None:
        self.rooms: Dict[str, OnlineHoldemRoom] = {}
        self.room_clients: Dict[str, Set[WSClient]] = {}
        self.room_tasks: Dict[str, asyncio.Task] = {}
        self.cleanup_tasks: Dict[str, asyncio.Task] = {}

    def _gen_room_code(self) -> str:
        alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
        for _ in range(50):
            code = "".join(random.choice(alphabet) for _ in range(6))
            if code not in self.rooms:
                return code
        return str(random.randint(100000, 999999))

    async def broadcast_room(self, room_code: str, fx: Optional[Dict[str, Any]] = None) -> None:
        room = self.rooms.get(room_code)
        clients = list(self.room_clients.get(room_code, set()))
        if not room:
            return
        dead: list[WSClient] = []
        for c in clients:
            if c.closed or not c.uid:
                dead.append(c)
                continue
            msg: Dict[str, Any] = {
                "type": "room_state",
                "state": room.build_view_for(c.uid),
            }
            if fx:
                msg["fx"] = fx
            await c.send_json(msg)
        for d in dead:
            self.room_clients.get(room_code, set()).discard(d)

    async def broadcast_chat(self, room_code: str, payload: Dict[str, Any]) -> None:
        clients = list(self.room_clients.get(room_code, set()))
        for c in clients:
            if not c.closed:
                await c.send_json(payload)

    def schedule_automation(self, room_code: str) -> None:
        old = self.room_tasks.get(room_code)
        if old and not old.done():
            old.cancel()
        self.room_tasks[room_code] = asyncio.create_task(self._drive_room_auto(room_code))

    async def _drive_room_auto(self, room_code: str) -> None:
        try:
            while True:
                room = self.rooms.get(room_code)
                if not room or room.stage in ("idle", "showdown"):
                    return

                if room.runout_mode:
                    await asyncio.sleep(0.95)
                    res = room.advance_stage()
                    fx = {"event": "win"} if res.get("showdown") else {"event": "street"}
                    await self.broadcast_room(room_code, fx=fx)
                    if res.get("showdown"):
                        return
                    continue

                idx = room.active_index
                if idx < 0 or idx >= len(room.players):
                    return
                active = room.players[idx]
                if active["isAI"]:
                    await asyncio.sleep(0.75)
                    decision = room.decide_ai_action(idx)
                    res = room.apply_action(idx, decision)
                    if res.get("ok"):
                        fx = {
                            "event": "win" if res.get("handEnded") else "action",
                            "seatIndex": idx,
                            "actionType": res.get("actionType", ""),
                            "stageChanged": bool(res.get("stageChanged")),
                        }
                        await self.broadcast_room(room_code, fx=fx)
                        if res.get("handEnded"):
                            return
                        continue
                # Waiting for a human player
                return
        except asyncio.CancelledError:
            return
        except Exception as exc:
            print(f"[room {room_code}] auto loop error:", exc)

    async def handle_message(self, client: WSClient, msg: Dict[str, Any]) -> None:
        mtype = msg.get("type", "")

        if mtype == "ping":
            await client.send_json({"type": "pong"})
            return

        if mtype == "create_room":
            uid = str(msg.get("uid") or f"u-{random.randint(100000, 999999)}")
            name = str(msg.get("name") or "玩家").strip()[:12] or "玩家"
            avatar = str(msg.get("avatar") or "😎")[:4]
            config = msg.get("config") or {}

            requested_code = str(msg.get("roomCode") or "").strip().upper()
            code = requested_code if (len(requested_code) == 6 and requested_code.isalnum() and requested_code not in self.rooms) else self._gen_room_code()
            room = OnlineHoldemRoom(code, uid, config)
            room.add_human(uid, name, avatar)

            self._detach_client(client)
            self.rooms[code] = room
            self.room_clients[code] = {client}
            client.uid = uid
            client.room_code = code

            await self.broadcast_room(code)
            return

        if mtype == "join_room":
            code = str(msg.get("roomCode") or "").strip().upper()
            uid = str(msg.get("uid") or f"u-{random.randint(100000, 999999)}")
            name = str(msg.get("name") or "玩家").strip()[:12] or "玩家"
            avatar = str(msg.get("avatar") or "😎")[:4]

            room = self.rooms.get(code)
            if not room:
                await client.send_json({"type": "error", "message": f"未找到房间 {code}，请检查房间号"})
                return

            ok, reason = room.add_human(uid, name, avatar)
            if not ok:
                await client.send_json({"type": "error", "message": reason})
                return

            self._detach_client(client)
            old_cleanup = self.cleanup_tasks.pop(code, None)
            if old_cleanup and not old_cleanup.done():
                old_cleanup.cancel()
            self.room_clients.setdefault(code, set()).add(client)
            client.uid = uid
            client.room_code = code
            await self.broadcast_room(code)
            return

        # All commands below require an active room
        if not client.room_code or client.room_code not in self.rooms or not client.uid:
            await client.send_json({"type": "error", "message": "尚未加入任何房间"})
            return

        code = client.room_code
        room = self.rooms[code]

        if mtype == "leave_room":
            self._detach_client(client)
            await client.send_json({"type": "left_room"})
            return

        if mtype == "add_ai":
            if client.uid != room.host_id:
                await client.send_json({"type": "error", "message": "只有房主可以添加机器人"})
                return
            ok, reason = room.add_ai_bot()
            if not ok:
                await client.send_json({"type": "error", "message": reason})
                return
            await self.broadcast_room(code)
            return

        if mtype == "remove_ai":
            if client.uid != room.host_id:
                await client.send_json({"type": "error", "message": "只有房主可以移除机器人"})
                return
            ok, reason = room.remove_ai_bot(str(msg.get("uid") or ""))
            if not ok:
                await client.send_json({"type": "error", "message": reason})
                return
            await self.broadcast_room(code)
            return

        if mtype in ("start_game", "next_hand"):
            if mtype == "start_game" and client.uid != room.host_id:
                await client.send_json({"type": "error", "message": "等待房主开始牌局"})
                return
            if room.stage not in ("idle", "showdown"):
                return
            res = room.start_hand()
            if not res.get("ok"):
                await client.send_json({"type": "error", "message": res.get("reason", "无法发牌")})
                return
            await self.broadcast_room(code, fx={"event": "deal"})
            self.schedule_automation(code)
            return

        if mtype == "rebuy":
            ok, reason = room.rebuy(client.uid)
            if not ok:
                await client.send_json({"type": "error", "message": reason})
                return
            await self.broadcast_room(code)
            return

        if mtype == "action":
            idx = room.find_player_index(client.uid)
            action = msg.get("action") or {}
            res = room.apply_action(idx, action)
            if not res.get("ok"):
                await client.send_json({"type": "error", "message": res.get("reason", "操作无效")})
                return
            fx = {
                "event": "win" if res.get("handEnded") else "action",
                "seatIndex": idx,
                "actionType": res.get("actionType", ""),
                "stageChanged": bool(res.get("stageChanged")),
            }
            await self.broadcast_room(code, fx=fx)
            if not res.get("handEnded"):
                self.schedule_automation(code)
            return

        if mtype == "chat":
            text = str(msg.get("text") or "").strip()[:80]
            if not text:
                return
            idx = room.find_player_index(client.uid)
            if idx < 0:
                return
            sender = room.players[idx]
            await self.broadcast_chat(code, {
                "type": "chat",
                "seatIndex": idx,
                "sender": sender["name"],
                "avatar": sender["avatar"],
                "text": text,
                "ts": int(time.time() * 1000),
            })

    async def _delayed_room_cleanup(self, code: str, delay_sec: float = 120.0) -> None:
        try:
            await asyncio.sleep(delay_sec)
            if not self.room_clients.get(code):
                task = self.room_tasks.pop(code, None)
                if task and not task.done():
                    task.cancel()
                self.rooms.pop(code, None)
                self.room_clients.pop(code, None)
                self.cleanup_tasks.pop(code, None)
        except asyncio.CancelledError:
            return

    def _detach_client(self, client: WSClient) -> None:
        code = client.room_code
        uid = client.uid
        client.room_code = None
        if not code:
            return
        peers = self.room_clients.get(code)
        if peers:
            peers.discard(client)
        room = self.rooms.get(code)
        if room and uid:
            room.mark_disconnected(uid)
            if peers:
                asyncio.create_task(self.broadcast_room(code))
            else:
                # Keep empty room alive for 120s so host refresh or slow friend join still works
                old = self.cleanup_tasks.pop(code, None)
                if old and not old.done():
                    old.cancel()
                self.cleanup_tasks[code] = asyncio.create_task(self._delayed_room_cleanup(code, 120.0))

    async def handle_connection(self, reader: asyncio.StreamReader, writer: asyncio.StreamWriter) -> None:
        try:
            raw_req = await asyncio.wait_for(reader.readuntil(b"\r\n\r\n"), timeout=10.0)
        except Exception:
            writer.close()
            return

        try:
            text = raw_req.decode("utf-8", errors="replace")
            lines = text.split("\r\n")
            req_line = lines[0].split(" ")
            if len(req_line) < 2:
                writer.close()
                return
            method, raw_path = req_line[0], req_line[1]
            path = raw_path.split("?", 1)[0]

            headers: Dict[str, str] = {}
            for line in lines[1:]:
                if ":" in line:
                    k, v = line.split(":", 1)
                    headers[k.strip().lower()] = v.strip()

            # WebSocket upgrade on /ws
            if path == "/ws" and headers.get("upgrade", "").lower() == "websocket":
                ws_key = headers.get("sec-websocket-key", "")
                accept = base64.b64encode(hashlib.sha1((ws_key + WS_GUID).encode("utf-8")).digest()).decode("ascii")
                resp = (
                    "HTTP/1.1 101 Switching Protocols\r\n"
                    "Upgrade: websocket\r\n"
                    "Connection: Upgrade\r\n"
                    f"Sec-WebSocket-Accept: {accept}\r\n\r\n"
                )
                writer.write(resp.encode("utf-8"))
                await writer.drain()
                await self._ws_loop(reader, writer)
                return

            # Health check endpoint for cloud hosts
            if path == "/health":
                body = json.dumps({"ok": True, "rooms": len(self.rooms)}).encode("utf-8")
                await self._send_http(writer, 200, "application/json; charset=utf-8", body)
                return

            if path == "/favicon.ico":
                await self._send_http(writer, 204, "image/x-icon", b"")
                return

            if method not in ("GET", "HEAD"):
                await self._send_http(writer, 405, "text/plain", b"Method Not Allowed")
                return

            rel = ALLOWED_STATIC.get(path)
            if not rel:
                await self._send_http(writer, 404, "text/plain; charset=utf-8", b"Not Found")
                return

            file_path = BASE_DIR / rel
            if not file_path.is_file():
                await self._send_http(writer, 404, "text/plain; charset=utf-8", b"Not Found")
                return

            ctype, _ = mimetypes.guess_type(str(file_path))
            if not ctype:
                ctype = "application/octet-stream"
            if ctype.startswith("text/") or "javascript" in ctype:
                ctype += "; charset=utf-8"
            body = file_path.read_bytes()
            await self._send_http(writer, 200, ctype, b"" if method == "HEAD" else body, content_len=len(body))
        except Exception:
            try:
                writer.close()
            except Exception:
                pass

    async def _send_http(
        self,
        writer: asyncio.StreamWriter,
        status: int,
        content_type: str,
        body: bytes,
        content_len: Optional[int] = None,
    ) -> None:
        reason = {200: "OK", 204: "No Content", 404: "Not Found", 405: "Method Not Allowed"}.get(status, "Error")
        clen = content_len if content_len is not None else len(body)
        head = (
            f"HTTP/1.1 {status} {reason}\r\n"
            f"Content-Type: {content_type}\r\n"
            f"Content-Length: {clen}\r\n"
            "Cache-Control: no-cache\r\n"
            "Connection: close\r\n\r\n"
        ).encode("utf-8")
        writer.write(head + body)
        await writer.drain()
        writer.close()

    async def _ws_loop(self, reader: asyncio.StreamReader, writer: asyncio.StreamWriter) -> None:
        client = WSClient(reader, writer)
        try:
            while not client.closed:
                opcode, data = await read_ws_frame(reader)
                if opcode is None:
                    break
                if opcode == 0x8:  # close
                    break
                if opcode == 0x9:  # ping
                    writer.write(encode_ws_frame(data or b"", opcode=0xA))
                    await writer.drain()
                    continue
                if opcode == 0xA:  # pong
                    continue
                if opcode == 0x1 and data is not None:
                    try:
                        msg = json.loads(data.decode("utf-8"))
                    except Exception:
                        continue
                    await self.handle_message(client, msg)
        finally:
            self._detach_client(client)
            await client.close()


def get_lan_ip() -> str:
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


async def main() -> None:
    host = os.environ.get("HOST", "0.0.0.0")
    port = int(os.environ.get("PORT", "8765"))
    app = HoldemOnlineServer()
    server = await asyncio.start_server(app.handle_connection, host, port)
    lan_ip = get_lan_ip()
    print("=" * 56)
    print("  皇家德州扑克 · 线上联机服务器已启动！")
    print(f"  本机访问：http://localhost:{port}")
    print(f"  局域网联机：http://{lan_ip}:{port}")
    print("  异地公网联机：部署到 Render/Zeabur 或使用 cloudflared 穿透")
    print("=" * 56)
    async with server:
        await server.serve_forever()


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("\n服务器已停止。")
