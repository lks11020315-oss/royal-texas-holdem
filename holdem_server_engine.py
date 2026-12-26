"""
Server-authoritative Texas Hold'em engine for online multiplayer rooms.
Pure Python standard library — zero external dependencies.
"""
from __future__ import annotations

import itertools
import random
import time
from typing import Any, Dict, List, Optional, Set, Tuple

SUITS = ["s", "h", "d", "c"]
SUIT_SYMBOLS = {"s": "♠", "h": "♥", "d": "♦", "c": "♣"}
RANKS = list(range(2, 15))

HAND_NAMES = [
    "高牌",
    "一对",
    "两对",
    "三条",
    "顺子",
    "同花",
    "葫芦",
    "四条",
    "同花顺",
    "皇家同花顺",
]

STAGE_NAMES = {
    "idle": "等待开局",
    "preflop": "翻牌前 (Pre-Flop)",
    "flop": "翻牌圈 (Flop)",
    "turn": "转牌圈 (Turn)",
    "river": "河牌圈 (River)",
    "showdown": "摊牌结算 (Showdown)",
}

AI_PROFILES = [
    {"name": "林远(AI)", "title": "紧凶鲨鱼", "avatar": "🦈", "tightness": 0.62, "aggression": 0.72, "bluff": 0.14, "call_station": 0.25},
    {"name": "苏晴(AI)", "title": "松凶猎手", "avatar": "🦊", "tightness": 0.36, "aggression": 0.80, "bluff": 0.24, "call_station": 0.35},
    {"name": "老陈(AI)", "title": "稳健磐石", "avatar": "🗿", "tightness": 0.74, "aggression": 0.42, "bluff": 0.05, "call_station": 0.20},
    {"name": "阿杰(AI)", "title": "跟注达人", "avatar": "🐼", "tightness": 0.32, "aggression": 0.35, "bluff": 0.10, "call_station": 0.72},
    {"name": "维克多(AI)", "title": "职业牌手", "avatar": "🎩", "tightness": 0.55, "aggression": 0.68, "bluff": 0.18, "call_station": 0.32},
]


def rank_label(rank: int) -> str:
    return {14: "A", 13: "K", 12: "Q", 11: "J"}.get(rank, str(rank))


def rank_short(rank: int) -> str:
    return "T" if rank == 10 else rank_label(rank)


def make_card(rank: int, suit: str) -> Dict[str, Any]:
    return {
        "rank": rank,
        "suit": suit,
        "id": rank_short(rank) + suit,
        "label": rank_label(rank),
        "symbol": SUIT_SYMBOLS[suit],
        "isRed": suit in ("h", "d"),
    }


def create_deck() -> List[Dict[str, Any]]:
    deck = [make_card(r, s) for s in SUITS for r in RANKS]
    random.shuffle(deck)
    return deck


def encode_score(category: int, tb: List[int]) -> int:
    score = category
    for i in range(5):
        score = score * 15 + (tb[i] if i < len(tb) else 0)
    return score


def describe_hand(category: int, tb: List[int]) -> str:
    if category == 9:
        return "皇家同花顺"
    if category == 8:
        return f"同花顺 ({rank_label(tb[0])}高)"
    if category == 7:
        return f"四条 ({rank_label(tb[0])})"
    if category == 6:
        return f"葫芦 ({rank_label(tb[0])}带{rank_label(tb[1])})"
    if category == 5:
        return f"同花 ({rank_label(tb[0])}高)"
    if category == 4:
        return f"顺子 ({rank_label(tb[0])}高)"
    if category == 3:
        return f"三条 ({rank_label(tb[0])})"
    if category == 2:
        return f"两对 ({rank_label(tb[0])} & {rank_label(tb[1])})"
    if category == 1:
        return f"一对 ({rank_label(tb[0])})"
    return f"高牌 ({rank_label(tb[0])})"


def evaluate5(cards: List[Dict[str, Any]]) -> Dict[str, Any]:
    ordered = sorted(cards, key=lambda c: c["rank"], reverse=True)
    ranks = [c["rank"] for c in ordered]
    is_flush = len({c["suit"] for c in ordered}) == 1
    all_distinct = len(set(ranks)) == 5

    is_straight = False
    straight_high = 0
    is_wheel = False
    if all_distinct:
        if ranks[0] - ranks[4] == 4:
            is_straight = True
            straight_high = ranks[0]
        elif ranks == [14, 5, 4, 3, 2]:
            is_straight = True
            straight_high = 5
            is_wheel = True

    if is_flush and is_straight:
        category = 9 if straight_high == 14 else 8
        tb = [straight_high, 0, 0, 0, 0]
        best_cards = [ordered[1], ordered[2], ordered[3], ordered[4], ordered[0]] if is_wheel else ordered
    else:
        counts: Dict[int, int] = {}
        for r in ranks:
            counts[r] = counts.get(r, 0) + 1
        groups = sorted(counts.items(), key=lambda kv: (kv[1], kv[0]), reverse=True)

        if groups[0][1] == 4:
            category = 7
            tb = [groups[0][0], groups[1][0], 0, 0, 0]
        elif groups[0][1] == 3 and groups[1][1] == 2:
            category = 6
            tb = [groups[0][0], groups[1][0], 0, 0, 0]
        elif is_flush:
            category = 5
            tb = ranks[:]
        elif is_straight:
            category = 4
            tb = [straight_high, 0, 0, 0, 0]
        elif groups[0][1] == 3:
            category = 3
            tb = [groups[0][0], groups[1][0], groups[2][0], 0, 0]
        elif groups[0][1] == 2 and groups[1][1] == 2:
            category = 2
            tb = [groups[0][0], groups[1][0], groups[2][0], 0, 0]
        elif groups[0][1] == 2:
            category = 1
            tb = [groups[0][0], groups[1][0], groups[2][0], groups[3][0], 0]
        else:
            category = 0
            tb = ranks[:]

        if category == 4 and is_wheel:
            best_cards = [ordered[1], ordered[2], ordered[3], ordered[4], ordered[0]]
        elif category in (0, 4, 5):
            best_cards = ordered
        else:
            rank_order = {g[0]: idx for idx, g in enumerate(groups)}
            best_cards = sorted(ordered, key=lambda c: (rank_order[c["rank"]], -c["rank"]))

    return {
        "category": category,
        "name": HAND_NAMES[category],
        "detail": describe_hand(category, tb),
        "tiebreakers": tb,
        "score": encode_score(category, tb),
        "bestCards": best_cards,
    }


def evaluate_best(cards: List[Dict[str, Any]]) -> Optional[Dict[str, Any]]:
    n = len(cards)
    if n == 0:
        return None
    if n < 5:
        ordered = sorted(cards, key=lambda c: c["rank"], reverse=True)
        if n == 2 and ordered[0]["rank"] == ordered[1]["rank"]:
            tb = [ordered[0]["rank"], 0, 0, 0, 0]
            return {
                "category": 1,
                "name": HAND_NAMES[1],
                "detail": f"口袋对 ({rank_label(ordered[0]['rank'])})",
                "tiebreakers": tb,
                "score": encode_score(1, tb),
                "bestCards": ordered,
            }
        tb = [ordered[0]["rank"], ordered[1]["rank"] if n > 1 else 0, 0, 0, 0]
        suited = " 同花" if (n == 2 and ordered[0]["suit"] == ordered[1]["suit"]) else ""
        detail = rank_label(ordered[0]["rank"]) + (rank_label(ordered[1]["rank"]) if n > 1 else "") + suited
        return {
            "category": 0,
            "name": HAND_NAMES[0],
            "detail": detail,
            "tiebreakers": tb,
            "score": encode_score(0, tb),
            "bestCards": ordered,
        }
    if n == 5:
        return evaluate5(cards)
    best = None
    for comb in itertools.combinations(cards, 5):
        res = evaluate5(list(comb))
        if best is None or res["score"] > best["score"]:
            best = res
    return best


def preflop_strength(c1: Dict[str, Any], c2: Dict[str, Any]) -> float:
    hi = max(c1["rank"], c2["rank"])
    lo = min(c1["rank"], c2["rank"])
    suited = c1["suit"] == c2["suit"]
    base = {14: 10, 13: 8, 12: 7, 11: 6, 10: 5, 9: 4.5, 8: 4, 7: 3.5, 6: 3, 5: 2.5, 4: 2, 3: 1.5, 2: 1}
    pts = base.get(hi, 1.0)
    if hi == lo:
        pts = max(5.0, pts * 2.0)
    else:
        if suited:
            pts += 2.0
        gap = hi - lo - 1
        if gap == 1:
            pts -= 1.0
        elif gap == 2:
            pts -= 2.0
        elif gap == 3:
            pts -= 4.0
        elif gap >= 4:
            pts -= 5.0
        if gap <= 1 and hi < 12:
            pts += 1.0
    return max(0.05, min(1.0, (pts + 1.5) / 21.5))


class OnlineHoldemRoom:
    def __init__(self, room_code: str, host_id: str, config: Optional[Dict[str, Any]] = None):
        cfg = config or {}
        self.room_code = room_code
        self.host_id = host_id
        self.created_at = time.time()
        self.config = {
            "maxPlayers": max(2, min(6, int(cfg.get("maxPlayers", 6)))),
            "startingChips": max(200, int(cfg.get("startingChips", 2000))),
            "smallBlind": max(1, int(cfg.get("smallBlind", 10))),
            "bigBlind": max(2, int(cfg.get("bigBlind", 20))),
            "blindIncreaseEvery": max(0, int(cfg.get("blindIncreaseEvery", 0))),
            "allowAdvisor": bool(cfg.get("allowAdvisor", False)),
        }
        self.small_blind = self.config["smallBlind"]
        self.big_blind = self.config["bigBlind"]
        self.in_game = False
        self.hand_number = 0
        self.dealer_index = -1
        self.deck: List[Dict[str, Any]] = []
        self.community_cards: List[Dict[str, Any]] = []
        self.stage = "idle"
        self.pot = 0
        self.pots: List[Dict[str, Any]] = []
        self.current_bet = 0
        self.min_raise = self.big_blind
        self.raises_this_round = 0
        self.active_index = -1
        self.sb_index = -1
        self.bb_index = -1
        self.winners: List[Dict[str, Any]] = []
        self.winning_card_ids: Set[str] = set()
        self.logs: List[Dict[str, Any]] = []
        self.runout_mode = False
        self.players: List[Dict[str, Any]] = []
        self.ai_counter = 0

    def add_log(self, text: str, log_type: str = "info") -> None:
        self.logs.insert(0, {
            "id": f"{time.time():.6f}-{random.randint(100,999)}",
            "hand": self.hand_number,
            "text": text,
            "type": log_type,
        })
        if len(self.logs) > 80:
            self.logs = self.logs[:80]

    def find_player_index(self, player_id: str) -> int:
        for i, p in enumerate(self.players):
            if p["uid"] == player_id:
                return i
        return -1

    def add_human(self, uid: str, name: str, avatar: str) -> Tuple[bool, str]:
        idx = self.find_player_index(uid)
        if idx >= 0:
            self.players[idx]["connected"] = True
            self.players[idx]["name"] = name or self.players[idx]["name"]
            self.players[idx]["avatar"] = avatar or self.players[idx]["avatar"]
            return True, "reconnected"

        if len(self.players) >= self.config["maxPlayers"]:
            return False, "房间已满"

        seat_id = len(self.players)
        self.players.append({
            "id": seat_id,
            "uid": uid,
            "name": (name or f"玩家{seat_id + 1}")[:12],
            "title": "房主" if uid == self.host_id else "真人",
            "avatar": avatar or "😎",
            "isHuman": True,
            "isAI": False,
            "connected": True,
            "profile": None,
            "chips": self.config["startingChips"],
            "cards": [],
            "roundBet": 0,
            "totalContribution": 0,
            "folded": self.in_game,  # joins mid-hand folded until next hand
            "allIn": False,
            "out": False,
            "hasActed": False,
            "lastAction": "观战等待下局" if self.in_game else "",
            "lastActionType": "blind" if self.in_game else "",
            "handEval": None,
            "wonAmount": 0,
        })
        self.add_log(f"{self.players[-1]['name']} 加入了房间", "system")
        return True, "joined"

    def add_ai_bot(self) -> Tuple[bool, str]:
        if len(self.players) >= self.config["maxPlayers"]:
            return False, "座位已满"
        prof = AI_PROFILES[self.ai_counter % len(AI_PROFILES)]
        self.ai_counter += 1
        seat_id = len(self.players)
        uid = f"ai-{self.ai_counter}-{random.randint(1000,9999)}"
        self.players.append({
            "id": seat_id,
            "uid": uid,
            "name": prof["name"],
            "title": prof["title"],
            "avatar": prof["avatar"],
            "isHuman": False,
            "isAI": True,
            "connected": True,
            "profile": prof,
            "chips": self.config["startingChips"],
            "cards": [],
            "roundBet": 0,
            "totalContribution": 0,
            "folded": self.in_game,
            "allIn": False,
            "out": False,
            "hasActed": False,
            "lastAction": "",
            "lastActionType": "",
            "handEval": None,
            "wonAmount": 0,
        })
        self.add_log(f"机器人 {prof['name']} 补位入座", "system")
        return True, "added"

    def remove_ai_bot(self, uid: str) -> Tuple[bool, str]:
        if self.in_game and self.stage not in ("idle", "showdown"):
            return False, "牌局进行中无法移除座位"
        idx = self.find_player_index(uid)
        if idx < 0 or not self.players[idx]["isAI"]:
            return False, "未找到该机器人"
        removed = self.players.pop(idx)
        for i, p in enumerate(self.players):
            p["id"] = i
        self.add_log(f"已移除机器人 {removed['name']}", "system")
        return True, "removed"

    def mark_disconnected(self, uid: str) -> None:
        idx = self.find_player_index(uid)
        if idx < 0:
            return
        self.players[idx]["connected"] = False
        self.add_log(f"{self.players[idx]['name']} 暂时离线", "system")
        # Reassign host if host left and another connected human exists
        if uid == self.host_id:
            for p in self.players:
                if p["isHuman"] and p["connected"] and p["uid"] != uid:
                    self.host_id = p["uid"]
                    p["title"] = "房主"
                    self.add_log(f"{p['name']} 成为新房主", "system")
                    break

    def rebuy(self, uid: str) -> Tuple[bool, str]:
        idx = self.find_player_index(uid)
        if idx < 0:
            return False, "未在房间中"
        p = self.players[idx]
        if self.stage not in ("idle", "showdown") and not p["out"]:
            return False, "请在本局结束后补充筹码"
        if p["chips"] > 0:
            return False, "当前仍有筹码，无需重买"
        p["chips"] = self.config["startingChips"]
        p["out"] = False
        self.add_log(f"{p['name']} 补充了 {p['chips']} 筹码重返牌桌", "system")
        return True, "rebought"

    def _active_players(self) -> List[Dict[str, Any]]:
        return [p for p in self.players if not p["out"]]

    def _in_hand_players(self) -> List[Dict[str, Any]]:
        return [p for p in self.players if not p["out"] and not p["folded"]]

    def _actionable_players(self) -> List[Dict[str, Any]]:
        return [p for p in self.players if not p["out"] and not p["folded"] and not p["allIn"]]

    def _next_seat(self, from_idx: int, pred) -> int:
        n = len(self.players)
        if n == 0:
            return -1
        for offset in range(1, n + 1):
            idx = (from_idx + offset) % n
            if pred(self.players[idx]):
                return idx
        return -1

    def start_hand(self) -> Dict[str, Any]:
        for p in self.players:
            p["out"] = p["chips"] <= 0
        active = self._active_players()
        if len(active) < 2:
            return {"ok": False, "reason": "至少需要 2 名有筹码的玩家才能发牌"}

        self.in_game = True
        self.hand_number += 1
        if (
            self.config["blindIncreaseEvery"] > 0
            and self.hand_number > 1
            and (self.hand_number - 1) % self.config["blindIncreaseEvery"] == 0
        ):
            self.small_blind *= 2
            self.big_blind *= 2
            self.add_log(f"盲注升级：{self.small_blind} / {self.big_blind}", "system")

        self.deck = create_deck()
        self.community_cards = []
        self.stage = "preflop"
        self.pot = 0
        self.pots = []
        self.current_bet = 0
        self.min_raise = self.big_blind
        self.raises_this_round = 0
        self.winners = []
        self.winning_card_ids = set()
        self.runout_mode = False

        for p in self.players:
            p["cards"] = []
            p["roundBet"] = 0
            p["totalContribution"] = 0
            p["folded"] = p["out"]
            p["allIn"] = False
            p["hasActed"] = False
            p["lastAction"] = ""
            p["lastActionType"] = ""
            p["handEval"] = None
            p["wonAmount"] = 0

        if self.dealer_index < 0 or self.dealer_index >= len(self.players):
            self.dealer_index = random.randrange(len(self.players))
            if self.players[self.dealer_index]["out"]:
                self.dealer_index = self._next_seat(self.dealer_index, lambda pl: not pl["out"])
        else:
            self.dealer_index = self._next_seat(self.dealer_index, lambda pl: not pl["out"])

        is_hu = len(active) == 2
        if is_hu:
            self.sb_index = self.dealer_index
            self.bb_index = self._next_seat(self.dealer_index, lambda pl: not pl["out"])
        else:
            self.sb_index = self._next_seat(self.dealer_index, lambda pl: not pl["out"])
            self.bb_index = self._next_seat(self.sb_index, lambda pl: not pl["out"])

        self.add_log(f"—— 第 {self.hand_number} 局开始 (盲注 {self.small_blind}/{self.big_blind}) ——", "header")

        # Deal 2 hole cards
        for _ in range(2):
            for off in range(1, len(self.players) + 1):
                idx = (self.dealer_index + off) % len(self.players)
                if not self.players[idx]["out"]:
                    self.players[idx]["cards"].append(self.deck.pop())

        self._post_blind(self.sb_index, self.small_blind, "小盲")
        self._post_blind(self.bb_index, self.big_blind, "大盲")
        self.current_bet = max(self.players[self.sb_index]["roundBet"], self.players[self.bb_index]["roundBet"])
        self.min_raise = self.big_blind

        if self._should_auto_runout():
            self.active_index = -1
            self.runout_mode = True
            return {"ok": True, "runout": True}

        first_preflop = self.sb_index if is_hu else self._next_seat(
            self.bb_index, lambda pl: not pl["out"] and not pl["folded"] and not pl["allIn"]
        )
        if first_preflop >= 0 and not self.players[first_preflop]["allIn"]:
            self.active_index = first_preflop
        else:
            self.active_index = self._next_seat(
                first_preflop, lambda pl: not pl["out"] and not pl["folded"] and not pl["allIn"]
            )
        return {"ok": True, "runout": False}

    def _post_blind(self, idx: int, amount: int, label: str) -> None:
        p = self.players[idx]
        posted = min(p["chips"], amount)
        p["chips"] -= posted
        p["roundBet"] += posted
        p["totalContribution"] += posted
        self.pot += posted
        if p["chips"] == 0:
            p["allIn"] = True
            p["lastAction"] = f"{label} 全下 {posted}"
            p["lastActionType"] = "allin"
        else:
            p["lastAction"] = f"{label} {posted}"
            p["lastActionType"] = "blind"
        self.add_log(f"{p['name']} 下注{label} {posted}", "blind")

    def get_available_actions(self, idx: int) -> Optional[Dict[str, Any]]:
        if idx < 0 or idx >= len(self.players) or self.stage in ("idle", "showdown"):
            return None
        p = self.players[idx]
        if p["out"] or p["folded"] or p["allIn"]:
            return None
        to_call = max(0, self.current_bet - p["roundBet"])
        can_check = to_call == 0
        call_amount = min(to_call, p["chips"])
        max_total = p["roundBet"] + p["chips"]
        min_delta = max(self.min_raise, self.big_blind)
        min_raise_total = self.big_blind if self.current_bet == 0 else self.current_bet + min_delta
        can_raise = p["chips"] > to_call and max_total > self.current_bet
        return {
            "canFold": True,
            "canCheck": can_check,
            "canCall": to_call > 0,
            "callAmount": call_amount,
            "isCallAllIn": to_call >= p["chips"] and p["chips"] > 0,
            "canRaise": can_raise,
            "minRaiseTotal": min(min_raise_total, max_total),
            "maxRaiseTotal": max_total,
            "currentBet": self.current_bet,
            "playerRoundBet": p["roundBet"],
        }

    def apply_action(self, idx: int, action: Dict[str, Any]) -> Dict[str, Any]:
        if idx != self.active_index or self.stage in ("idle", "showdown"):
            return {"ok": False, "reason": "当前不是你的回合"}
        p = self.players[idx]
        to_call = max(0, self.current_bet - p["roundBet"])
        act_type = action.get("type", "")

        if act_type == "fold":
            p["folded"] = True
            p["hasActed"] = True
            p["lastAction"] = "弃牌"
            p["lastActionType"] = "fold"
            self.add_log(f"{p['name']} 弃牌", "fold")
        elif act_type == "check":
            if to_call > 0:
                return {"ok": False, "reason": "当前需跟注，无法过牌"}
            p["hasActed"] = True
            p["lastAction"] = "过牌"
            p["lastActionType"] = "check"
            self.add_log(f"{p['name']} 过牌", "check")
        elif act_type == "call":
            pay = min(to_call, p["chips"])
            p["chips"] -= pay
            p["roundBet"] += pay
            p["totalContribution"] += pay
            self.pot += pay
            p["hasActed"] = True
            if p["chips"] == 0:
                p["allIn"] = True
                p["lastAction"] = f"全下 {p['roundBet']}"
                p["lastActionType"] = "allin"
                self.add_log(f"{p['name']} 跟注并全下 ({pay})", "allin")
            else:
                p["lastAction"] = f"跟注 {pay}"
                p["lastActionType"] = "call"
                self.add_log(f"{p['name']} 跟注 {pay}", "call")
        elif act_type in ("raise", "allin"):
            max_total = p["roundBet"] + p["chips"]
            target = max_total if act_type == "allin" else int(action.get("amount", max_total))
            target = min(target, max_total)
            min_delta = max(self.min_raise, self.big_blind)
            min_legal = self.big_blind if self.current_bet == 0 else self.current_bet + min_delta
            if target < min_legal and target < max_total:
                target = min(min_legal, max_total)

            pay = max(0, target - p["roundBet"])
            if pay <= 0:
                return self.apply_action(idx, {"type": "call" if to_call > 0 else "check"})

            prev_bet = self.current_bet
            p["chips"] -= pay
            p["roundBet"] += pay
            p["totalContribution"] += pay
            self.pot += pay
            p["hasActed"] = True

            is_allin = p["chips"] == 0
            if is_allin:
                p["allIn"] = True

            if p["roundBet"] > prev_bet:
                delta = p["roundBet"] - prev_bet
                is_full_raise = prev_bet == 0 or delta >= self.min_raise
                self.current_bet = p["roundBet"]
                self.raises_this_round += 1
                if is_full_raise:
                    self.min_raise = max(self.big_blind, delta)
                    for i, other in enumerate(self.players):
                        if i != idx and not other["out"] and not other["folded"] and not other["allIn"]:
                            other["hasActed"] = False
                else:
                    for i, other in enumerate(self.players):
                        if (
                            i != idx
                            and not other["out"]
                            and not other["folded"]
                            and not other["allIn"]
                            and other["roundBet"] < self.current_bet
                        ):
                            other["hasActed"] = False

            if is_allin:
                p["lastAction"] = f"全下 {p['roundBet']}"
                p["lastActionType"] = "allin"
                self.add_log(f"{p['name']} 全下至 {p['roundBet']}！", "allin")
            elif prev_bet == 0:
                p["lastAction"] = f"下注 {p['roundBet']}"
                p["lastActionType"] = "raise"
                self.add_log(f"{p['name']} 下注 {p['roundBet']}", "raise")
            else:
                p["lastAction"] = f"加注至 {p['roundBet']}"
                p["lastActionType"] = "raise"
                self.add_log(f"{p['name']} 加注至 {p['roundBet']}", "raise")
        else:
            return {"ok": False, "reason": "未知操作"}

        fx_act = p["lastActionType"]

        in_hand = self._in_hand_players()
        if len(in_hand) == 1:
            self._resolve_fold_win(in_hand[0])
            return {"ok": True, "handEnded": True, "stageChanged": True, "actionType": fx_act}

        if self._is_round_complete():
            if self.stage == "river":
                self._resolve_showdown()
                return {"ok": True, "handEnded": True, "stageChanged": True, "actionType": fx_act}
            if self._should_auto_runout():
                self.active_index = -1
                self.runout_mode = True
                return {"ok": True, "handEnded": False, "stageChanged": False, "startRunout": True, "actionType": fx_act}
            self.advance_stage()
            return {"ok": True, "handEnded": False, "stageChanged": True, "actionType": fx_act}

        self.active_index = self._next_seat(idx, lambda pl: not pl["out"] and not pl["folded"] and not pl["allIn"])
        return {"ok": True, "handEnded": False, "stageChanged": False, "actionType": fx_act}

    def _is_round_complete(self) -> bool:
        for p in self._actionable_players():
            if not p["hasActed"] or p["roundBet"] != self.current_bet:
                return False
        return True

    def _should_auto_runout(self) -> bool:
        if len(self._in_hand_players()) <= 1:
            return False
        act = self._actionable_players()
        if len(act) == 0:
            return True
        if len(act) == 1 and act[0]["roundBet"] >= self.current_bet:
            return True
        return False

    def advance_stage(self) -> Dict[str, Any]:
        for p in self.players:
            p["roundBet"] = 0
            p["hasActed"] = False
            if not p["folded"] and not p["allIn"] and not p["out"]:
                p["lastAction"] = ""
                p["lastActionType"] = ""
        self.current_bet = 0
        self.min_raise = self.big_blind
        self.raises_this_round = 0

        if self.stage == "preflop":
            self.stage = "flop"
            self.deck.pop()
            self.community_cards.extend([self.deck.pop(), self.deck.pop(), self.deck.pop()])
            s = " ".join(c["symbol"] + c["label"] for c in self.community_cards)
            self.add_log(f"翻牌：{s}", "street")
        elif self.stage == "flop":
            self.stage = "turn"
            self.deck.pop()
            c = self.deck.pop()
            self.community_cards.append(c)
            self.add_log(f"转牌：{c['symbol']}{c['label']}", "street")
        elif self.stage == "turn":
            self.stage = "river"
            self.deck.pop()
            c = self.deck.pop()
            self.community_cards.append(c)
            self.add_log(f"河牌：{c['symbol']}{c['label']}", "street")
        elif self.stage == "river":
            self._resolve_showdown()
            return {"showdown": True}

        if self.runout_mode or self._should_auto_runout():
            self.runout_mode = True
            self.active_index = -1
            return {"showdown": False, "runout": True}

        self.active_index = self._next_seat(
            self.dealer_index, lambda pl: not pl["out"] and not pl["folded"] and not pl["allIn"]
        )
        return {"showdown": False, "runout": False}

    def calculate_pots(self) -> List[Dict[str, Any]]:
        levels = sorted({p["totalContribution"] for p in self.players if p["totalContribution"] > 0})
        raw: List[Dict[str, Any]] = []
        prev = 0
        for lvl in levels:
            amount = 0
            eligible: List[int] = []
            for p in self.players:
                amount += max(0, min(p["totalContribution"], lvl) - prev)
                if not p["folded"] and not p["out"] and p["totalContribution"] >= lvl:
                    eligible.append(p["id"])
            if amount > 0 and eligible:
                key = ",".join(map(str, eligible))
                if raw and raw[-1]["key"] == key:
                    raw[-1]["amount"] += amount
                else:
                    raw.append({"key": key, "amount": amount, "eligibleIds": eligible})
            prev = lvl
        return [
            {
                "name": "主池" if i == 0 else f"边池 {i}",
                "amount": r["amount"],
                "eligibleIds": r["eligibleIds"],
                "isUncalled": len(r["eligibleIds"]) == 1,
            }
            for i, r in enumerate(raw)
        ]

    def _resolve_fold_win(self, winner: Dict[str, Any]) -> None:
        self.stage = "showdown"
        self.active_index = -1
        self.runout_mode = False
        winner["chips"] += self.pot
        winner["wonAmount"] = self.pot
        self.pots = [{"name": "主池", "amount": self.pot, "eligibleIds": [winner["id"]], "isUncalled": False}]
        self.winners = [{
            "playerId": winner["id"],
            "name": winner["name"],
            "amount": self.pot,
            "handDetail": "其余玩家弃牌",
            "potName": "底池",
        }]
        self.add_log(f"{winner['name']} 赢得底池 {self.pot}（对手全部弃牌）", "win")

    def _resolve_showdown(self) -> None:
        self.stage = "showdown"
        self.active_index = -1
        self.runout_mode = False

        in_hand = self._in_hand_players()
        for p in in_hand:
            p["handEval"] = evaluate_best(p["cards"] + self.community_cards)

        pots = self.calculate_pots()
        self.pots = pots
        summary: Dict[int, Dict[str, Any]] = {}
        win_cards: Set[str] = set()

        seat_order = [(self.dealer_index + off) % len(self.players) for off in range(1, len(self.players) + 1)]

        for pi, pot in enumerate(pots):
            if len(pot["eligibleIds"]) == 1:
                sole = self.players[pot["eligibleIds"][0]]
                sole["chips"] += pot["amount"]
                sole["wonAmount"] += pot["amount"]
                entry = summary.setdefault(sole["id"], {
                    "playerId": sole["id"],
                    "name": sole["name"],
                    "amount": 0,
                    "handDetail": sole["handEval"]["detail"] if sole["handEval"] else "",
                    "potNames": [],
                })
                entry["amount"] += pot["amount"]
                entry["potNames"].append("退回未跟注")
                continue

            best_score = -1
            pot_winners: List[Dict[str, Any]] = []
            for eid in pot["eligibleIds"]:
                p = self.players[eid]
                sc = p["handEval"]["score"]
                if sc > best_score:
                    best_score = sc
                    pot_winners = [p]
                elif sc == best_score:
                    pot_winners.append(p)

            pot_winners.sort(key=lambda w: seat_order.index(w["id"]))
            base_share = pot["amount"] // len(pot_winners)
            rem = pot["amount"] % len(pot_winners)

            for w in pot_winners:
                share = base_share + (1 if rem > 0 else 0)
                if rem > 0:
                    rem -= 1
                w["chips"] += share
                w["wonAmount"] += share
                if pi == 0 and w["handEval"]:
                    for c in w["handEval"]["bestCards"]:
                        win_cards.add(c["id"])
                entry = summary.setdefault(w["id"], {
                    "playerId": w["id"],
                    "name": w["name"],
                    "amount": 0,
                    "handDetail": w["handEval"]["detail"],
                    "potNames": [],
                })
                entry["amount"] += share
                entry["potNames"].append(pot["name"])

        self.winning_card_ids = win_cards
        self.winners = [
            {
                "playerId": e["playerId"],
                "name": e["name"],
                "amount": e["amount"],
                "handDetail": e["handDetail"],
                "potName": " + ".join(e["potNames"]),
            }
            for e in summary.values()
        ]
        for w in self.winners:
            self.add_log(f"{w['name']} 凭【{w['handDetail']}】赢得 {w['amount']} ({w['potName']})", "win")

    def decide_ai_action(self, idx: int) -> Dict[str, Any]:
        p = self.players[idx]
        prof = p.get("profile") or AI_PROFILES[0]
        avail = self.get_available_actions(idx)
        if not avail:
            return {"type": "fold"}
        to_call = avail["callAmount"]
        pot = max(self.pot, self.big_blind)

        if self.stage == "preflop":
            strength = preflop_strength(p["cards"][0], p["cards"][1])
        else:
            ev = evaluate_best(p["cards"] + self.community_cards)
            cat_map = {9: 1.0, 8: 0.99, 7: 0.97, 6: 0.93, 5: 0.87, 4: 0.81, 3: 0.74, 2: 0.63, 1: 0.48, 0: 0.22}
            strength = cat_map.get(ev["category"] if ev else 0, 0.22)

        eff = max(0.05, min(1.0, strength + (random.random() - 0.5) * 0.12))
        pot_odds = to_call / (pot + to_call) if to_call > 0 else 0.0

        if avail["canCheck"]:
            if avail["canRaise"] and (eff >= 0.54 + prof["tightness"] * 0.12 - prof["aggression"] * 0.12 or random.random() < prof["bluff"] * 0.7):
                amt = int(self.current_bet + pot * (0.55 + random.random() * 0.25))
                amt = max(avail["minRaiseTotal"], min(avail["maxRaiseTotal"], amt))
                return {"type": "raise", "amount": amt}
            return {"type": "check"}

        if avail["canRaise"] and eff >= 0.72 and self.raises_this_round < 3 and random.random() < 0.7:
            amt = int(self.current_bet + (pot + to_call) * 0.65)
            amt = max(avail["minRaiseTotal"], min(avail["maxRaiseTotal"], amt))
            return {"type": "raise", "amount": amt}

        call_th = pot_odds * 0.9 + prof["tightness"] * 0.22 - prof["call_station"] * 0.16
        if eff >= call_th or (self.stage == "preflop" and to_call <= self.big_blind and eff >= 0.26):
            return {"type": "call"}
        return {"type": "fold"}

    def build_view_for(self, viewer_uid: str) -> Dict[str, Any]:
        """Build a strictly sanitized state snapshot for a specific player (anti-cheat!)."""
        my_idx = self.find_player_index(viewer_uid)
        is_showdown = self.stage == "showdown"
        in_hand_count = len(self._in_hand_players())

        sanitized_players = []
        for idx, p in enumerate(self.players):
            can_see_cards = (
                idx == my_idx
                or (is_showdown and not p["folded"] and not p["out"] and in_hand_count > 1)
            )
            cards_out = p["cards"] if can_see_cards else ([None] * len(p["cards"]))
            sanitized_players.append({
                "id": p["id"],
                "uid": p["uid"],
                "name": p["name"],
                "title": p["title"],
                "avatar": p["avatar"],
                "isHuman": p["isHuman"],
                "isAI": p["isAI"],
                "connected": p["connected"],
                "chips": p["chips"],
                "cards": cards_out,
                "roundBet": p["roundBet"],
                "totalContribution": p["totalContribution"],
                "folded": p["folded"],
                "allIn": p["allIn"],
                "out": p["out"],
                "lastAction": p["lastAction"],
                "lastActionType": p["lastActionType"],
                "handEval": p["handEval"] if can_see_cards else None,
                "wonAmount": p["wonAmount"],
            })

        my_avail = self.get_available_actions(my_idx) if my_idx == self.active_index else None
        my_eval = None
        if my_idx >= 0 and self.players[my_idx]["cards"]:
            my_eval = evaluate_best(self.players[my_idx]["cards"] + self.community_cards)

        return {
            "roomCode": self.room_code,
            "hostId": self.host_id,
            "isHost": viewer_uid == self.host_id,
            "myUid": viewer_uid,
            "mySeatIndex": my_idx,
            "inGame": self.in_game,
            "config": self.config,
            "smallBlind": self.small_blind,
            "bigBlind": self.big_blind,
            "handNumber": self.hand_number,
            "stage": self.stage,
            "stageLabel": STAGE_NAMES.get(self.stage, ""),
            "pot": self.pot,
            "pots": self.pots if is_showdown else self.calculate_pots(),
            "currentBet": self.current_bet,
            "minRaise": self.min_raise,
            "raisesThisRound": self.raises_this_round,
            "dealerIndex": self.dealer_index,
            "sbIndex": self.sb_index,
            "bbIndex": self.bb_index,
            "activeIndex": self.active_index,
            "runoutMode": self.runout_mode,
            "communityCards": self.community_cards,
            "winners": self.winners,
            "winningCardIds": list(self.winning_card_ids),
            "logs": self.logs[:40],
            "players": sanitized_players,
            "availableActions": my_avail,
            "myHandEval": my_eval,
        }
