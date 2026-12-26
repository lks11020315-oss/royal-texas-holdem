import { DurableObject } from "cloudflare:workers";

const SUITS = ["s", "h", "d", "c"];
const SUIT_SYMBOLS = { s: "♠", h: "♥", d: "♦", c: "♣" };
const RANKS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
const HAND_NAMES = [
  "高牌", "一对", "两对", "三条", "顺子", "同花", "葫芦", "四条", "同花顺", "皇家同花顺",
];
const STAGE_NAMES = {
  idle: "等待开局",
  preflop: "翻牌前 (Pre-Flop)",
  flop: "翻牌圈 (Flop)",
  turn: "转牌圈 (Turn)",
  river: "河牌圈 (River)",
  showdown: "摊牌结算 (Showdown)",
};
const AI_PROFILES = [
  { name: "林远(AI)", title: "紧凶鲨鱼", avatar: "🦈", tightness: 0.62, aggression: 0.72, bluff: 0.14, callStation: 0.25 },
  { name: "苏晴(AI)", title: "松凶猎手", avatar: "🦊", tightness: 0.36, aggression: 0.80, bluff: 0.24, callStation: 0.35 },
  { name: "老陈(AI)", title: "稳健磐石", avatar: "🗿", tightness: 0.74, aggression: 0.42, bluff: 0.05, callStation: 0.20 },
  { name: "阿杰(AI)", title: "跟注达人", avatar: "🐼", tightness: 0.32, aggression: 0.35, bluff: 0.10, callStation: 0.72 },
  { name: "维克多(AI)", title: "职业牌手", avatar: "🎩", tightness: 0.55, aggression: 0.68, bluff: 0.18, callStation: 0.32 },
];

function rankLabel(r) {
  if (r === 14) return "A";
  if (r === 13) return "K";
  if (r === 12) return "Q";
  if (r === 11) return "J";
  return String(r);
}

function rankShort(r) {
  return r === 10 ? "T" : rankLabel(r);
}

function makeCard(rank, suit) {
  return {
    rank,
    suit,
    id: rankShort(rank) + suit,
    label: rankLabel(rank),
    symbol: SUIT_SYMBOLS[suit],
    isRed: suit === "h" || suit === "d",
  };
}

function createShuffledDeck() {
  const deck = [];
  for (const s of SUITS) {
    for (const r of RANKS) deck.push(makeCard(r, s));
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = deck[i];
    deck[i] = deck[j];
    deck[j] = t;
  }
  return deck;
}

function encodeScore(cat, tb) {
  let sc = cat;
  for (let i = 0; i < 5; i++) sc = sc * 15 + (tb[i] || 0);
  return sc;
}

function describeHand(cat, tb) {
  switch (cat) {
    case 9: return "皇家同花顺";
    case 8: return `同花顺 (${rankLabel(tb[0])}高)`;
    case 7: return `四条 (${rankLabel(tb[0])})`;
    case 6: return `葫芦 (${rankLabel(tb[0])}带${rankLabel(tb[1])})`;
    case 5: return `同花 (${rankLabel(tb[0])}高)`;
    case 4: return `顺子 (${rankLabel(tb[0])}高)`;
    case 3: return `三条 (${rankLabel(tb[0])})`;
    case 2: return `两对 (${rankLabel(tb[0])} & ${rankLabel(tb[1])})`;
    case 1: return `一对 (${rankLabel(tb[0])})`;
    default: return `高牌 (${rankLabel(tb[0])})`;
  }
}

function evaluate5(cards) {
  const sorted = cards.slice().sort((a, b) => b.rank - a.rank);
  const r0 = sorted[0].rank, r1 = sorted[1].rank, r2 = sorted[2].rank, r3 = sorted[3].rank, r4 = sorted[4].rank;
  const isFlush = sorted.every((c) => c.suit === sorted[0].suit);
  const allDistinct = r0 !== r1 && r1 !== r2 && r2 !== r3 && r3 !== r4;

  let isStraight = false, straightHigh = 0, isWheel = false;
  if (allDistinct) {
    if (r0 - r4 === 4) { isStraight = true; straightHigh = r0; }
    else if (r0 === 14 && r1 === 5 && r2 === 4 && r3 === 3 && r4 === 2) {
      isStraight = true; straightHigh = 5; isWheel = true;
    }
  }

  let cat = 0;
  let tb = [0, 0, 0, 0, 0];
  let bestCards = sorted;

  if (isFlush && isStraight) {
    cat = straightHigh === 14 ? 9 : 8;
    tb = [straightHigh, 0, 0, 0, 0];
    if (isWheel) bestCards = [sorted[1], sorted[2], sorted[3], sorted[4], sorted[0]];
  } else {
    const counts = Object.create(null);
    for (const c of sorted) counts[c.rank] = (counts[c.rank] || 0) + 1;
    const groups = Object.keys(counts)
      .map((k) => ({ rank: Number(k), count: counts[k] }))
      .sort((a, b) => (b.count !== a.count ? b.count - a.count : b.rank - a.rank));

    if (groups[0].count === 4) { cat = 7; tb = [groups[0].rank, groups[1].rank, 0, 0, 0]; }
    else if (groups[0].count === 3 && groups[1].count === 2) { cat = 6; tb = [groups[0].rank, groups[1].rank, 0, 0, 0]; }
    else if (isFlush) { cat = 5; tb = [r0, r1, r2, r3, r4]; }
    else if (isStraight) {
      cat = 4; tb = [straightHigh, 0, 0, 0, 0];
      if (isWheel) bestCards = [sorted[1], sorted[2], sorted[3], sorted[4], sorted[0]];
    } else if (groups[0].count === 3) { cat = 3; tb = [groups[0].rank, groups[1].rank, groups[2].rank, 0, 0]; }
    else if (groups[0].count === 2 && groups[1].count === 2) { cat = 2; tb = [groups[0].rank, groups[1].rank, groups[2].rank, 0, 0]; }
    else if (groups[0].count === 2) { cat = 1; tb = [groups[0].rank, groups[1].rank, groups[2].rank, groups[3].rank, 0]; }
    else { cat = 0; tb = [r0, r1, r2, r3, r4]; }

    if (cat !== 0 && cat !== 4 && cat !== 5) {
      const order = Object.create(null);
      groups.forEach((g, idx) => { order[g.rank] = idx; });
      bestCards = sorted.slice().sort((a, b) => (order[a.rank] !== order[b.rank] ? order[a.rank] - order[b.rank] : b.rank - a.rank));
    }
  }

  return {
    category: cat,
    name: HAND_NAMES[cat],
    detail: describeHand(cat, tb),
    tiebreakers: tb,
    score: encodeScore(cat, tb),
    bestCards,
  };
}

function evaluateBest(cards) {
  const n = cards.length;
  if (n === 0) return null;
  if (n < 5) {
    const sorted = cards.slice().sort((a, b) => b.rank - a.rank);
    if (n === 2 && sorted[0].rank === sorted[1].rank) {
      const tb = [sorted[0].rank, 0, 0, 0, 0];
      return { category: 1, name: HAND_NAMES[1], detail: `口袋对 (${rankLabel(sorted[0].rank)})`, tiebreakers: tb, score: encodeScore(1, tb), bestCards: sorted };
    }
    const tb = [sorted[0].rank, sorted[1] ? sorted[1].rank : 0, 0, 0, 0];
    const suited = n === 2 && sorted[0].suit === sorted[1].suit ? " 同花" : "";
    return {
      category: 0,
      name: HAND_NAMES[0],
      detail: rankLabel(sorted[0].rank) + (sorted[1] ? rankLabel(sorted[1].rank) : "") + suited,
      tiebreakers: tb,
      score: encodeScore(0, tb),
      bestCards: sorted,
    };
  }
  if (n === 5) return evaluate5(cards);
  let best = null;
  for (let a = 0; a < n - 4; a++)
    for (let b = a + 1; b < n - 3; b++)
      for (let c = b + 1; c < n - 2; c++)
        for (let d = c + 1; d < n - 1; d++)
          for (let e = d + 1; e < n; e++) {
            const res = evaluate5([cards[a], cards[b], cards[c], cards[d], cards[e]]);
            if (!best || res.score > best.score) best = res;
          }
  return best;
}

function preflopStrength(c1, c2) {
  const hi = Math.max(c1.rank, c2.rank);
  const lo = Math.min(c1.rank, c2.rank);
  const base = { 14: 10, 13: 8, 12: 7, 11: 6, 10: 5, 9: 4.5, 8: 4, 7: 3.5, 6: 3, 5: 2.5, 4: 2, 3: 1.5, 2: 1 };
  let pts = base[hi] || 1;
  if (hi === lo) pts = Math.max(5, pts * 2);
  else {
    if (c1.suit === c2.suit) pts += 2;
    const gap = hi - lo - 1;
    if (gap === 1) pts -= 1;
    else if (gap === 2) pts -= 2;
    else if (gap === 3) pts -= 4;
    else if (gap >= 4) pts -= 5;
    if (gap <= 1 && hi < 12) pts += 1;
  }
  return Math.max(0.05, Math.min(1, (pts + 1.5) / 21.5));
}

export class PokerRoom extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.room = null;
    ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(`
        CREATE TABLE IF NOT EXISTS room_state (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          data TEXT NOT NULL
        )
      `);
      const row = this.ctx.storage.sql.exec("SELECT data FROM room_state WHERE id = 1").toArray()[0];
      if (row && row.data) {
        try {
          this.room = JSON.parse(row.data);
        } catch {
          this.room = null;
        }
      }
    });
  }

  _persist() {
    if (!this.room) {
      this.ctx.storage.sql.exec("DELETE FROM room_state WHERE id = 1");
      return;
    }
    this.ctx.storage.sql.exec(
      "INSERT OR REPLACE INTO room_state (id, data) VALUES (1, ?)",
      JSON.stringify(this.room)
    );
  }

  async fetch(request) {
    const upgradeHeader = request.headers.get("Upgrade");
    if (!upgradeHeader || upgradeHeader.toLowerCase() !== "websocket") {
      return new Response("Expected WebSocket upgrade", { status: 426 });
    }
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ uid: null });
    return new Response(null, { status: 101, webSocket: client });
  }

  _send(ws, obj) {
    try {
      ws.send(JSON.stringify(obj));
    } catch {
      // ignore closed socket
    }
  }

  _broadcastRoom(fx = null) {
    if (!this.room) return;
    for (const ws of this.ctx.getWebSockets()) {
      const att = ws.deserializeAttachment() || {};
      if (!att.uid) continue;
      const msg = { type: "room_state", state: this._buildViewFor(att.uid) };
      if (fx) msg.fx = fx;
      this._send(ws, msg);
    }
  }

  _broadcastChat(payload) {
    for (const ws of this.ctx.getWebSockets()) {
      this._send(ws, payload);
    }
  }

  _addLog(text, type = "info") {
    if (!this.room) return;
    this.room.logs.unshift({ id: `${Date.now()}-${Math.random()}`, hand: this.room.handNumber, text, type });
    if (this.room.logs.length > 80) this.room.logs.length = 80;
  }

  _findIdx(uid) {
    if (!this.room) return -1;
    return this.room.players.findIndex((p) => p.uid === uid);
  }

  _activePlayers() { return this.room.players.filter((p) => !p.out); }
  _inHandPlayers() { return this.room.players.filter((p) => !p.out && !p.folded); }
  _actionablePlayers() { return this.room.players.filter((p) => !p.out && !p.folded && !p.allIn); }

  _nextSeat(fromIdx, pred) {
    const n = this.room.players.length;
    if (!n) return -1;
    for (let off = 1; off <= n; off++) {
      const idx = (fromIdx + off) % n;
      if (pred(this.room.players[idx])) return idx;
    }
    return -1;
  }

  _createRoom(code, uid, name, avatar, cfg = {}) {
    const maxPlayers = Math.max(2, Math.min(6, Number(cfg.maxPlayers) || 6));
    const startingChips = Math.max(200, Number(cfg.startingChips) || 2000);
    const smallBlind = Math.max(1, Number(cfg.smallBlind) || 10);
    const bigBlind = Math.max(2, Number(cfg.bigBlind) || smallBlind * 2);
    this.room = {
      roomCode: code,
      hostId: uid,
      config: {
        maxPlayers,
        startingChips,
        smallBlind,
        bigBlind,
        blindIncreaseEvery: Math.max(0, Number(cfg.blindIncreaseEvery) || 0),
        allowAdvisor: !!cfg.allowAdvisor,
      },
      smallBlind,
      bigBlind,
      inGame: false,
      handNumber: 0,
      dealerIndex: -1,
      deck: [],
      communityCards: [],
      stage: "idle",
      pot: 0,
      pots: [],
      currentBet: 0,
      minRaise: bigBlind,
      raisesThisRound: 0,
      activeIndex: -1,
      sbIndex: -1,
      bbIndex: -1,
      winners: [],
      winningCardIds: [],
      logs: [],
      runoutMode: false,
      players: [],
      aiCounter: 0,
    };
    this._addHuman(uid, name, avatar);
  }

  _addHuman(uid, name, avatar) {
    const r = this.room;
    const idx = this._findIdx(uid);
    if (idx >= 0) {
      r.players[idx].connected = true;
      if (name) r.players[idx].name = name.slice(0, 12);
      if (avatar) r.players[idx].avatar = avatar;
      return { ok: true };
    }
    if (r.players.length >= r.config.maxPlayers) return { ok: false, message: "房间已满" };
    const id = r.players.length;
    r.players.push({
      id,
      uid,
      name: (name || `玩家${id + 1}`).slice(0, 12),
      title: uid === r.hostId ? "房主" : "真人",
      avatar: avatar || "😎",
      isHuman: true,
      isAI: false,
      connected: true,
      profile: null,
      chips: r.config.startingChips,
      cards: [],
      roundBet: 0,
      totalContribution: 0,
      folded: r.inGame,
      allIn: false,
      out: false,
      hasActed: false,
      lastAction: r.inGame ? "观战等待下局" : "",
      lastActionType: r.inGame ? "blind" : "",
      handEval: null,
      wonAmount: 0,
    });
    this._addLog(`${r.players[id].name} 加入了房间`, "system");
    return { ok: true };
  }

  _addAI() {
    const r = this.room;
    if (r.players.length >= r.config.maxPlayers) return { ok: false, message: "座位已满" };
    const prof = AI_PROFILES[r.aiCounter % AI_PROFILES.length];
    r.aiCounter++;
    const id = r.players.length;
    r.players.push({
      id,
      uid: `ai-${r.aiCounter}-${Math.floor(Math.random() * 9000 + 1000)}`,
      name: prof.name,
      title: prof.title,
      avatar: prof.avatar,
      isHuman: false,
      isAI: true,
      connected: true,
      profile: prof,
      chips: r.config.startingChips,
      cards: [],
      roundBet: 0,
      totalContribution: 0,
      folded: r.inGame,
      allIn: false,
      out: false,
      hasActed: false,
      lastAction: "",
      lastActionType: "",
      handEval: null,
      wonAmount: 0,
    });
    this._addLog(`机器人 ${prof.name} 补位入座`, "system");
    return { ok: true };
  }

  _removeAI(uid) {
    const r = this.room;
    if (r.inGame && r.stage !== "idle" && r.stage !== "showdown") return { ok: false, message: "牌局进行中无法移除座位" };
    const idx = this._findIdx(uid);
    if (idx < 0 || !r.players[idx].isAI) return { ok: false, message: "未找到该机器人" };
    const [removed] = r.players.splice(idx, 1);
    r.players.forEach((p, i) => { p.id = i; });
    this._addLog(`已移除机器人 ${removed.name}`, "system");
    return { ok: true };
  }

  _postBlind(idx, amount, label) {
    const r = this.room;
    const p = r.players[idx];
    const posted = Math.min(p.chips, amount);
    p.chips -= posted;
    p.roundBet += posted;
    p.totalContribution += posted;
    r.pot += posted;
    if (p.chips === 0) {
      p.allIn = true;
      p.lastAction = `${label} 全下 ${posted}`;
      p.lastActionType = "allin";
    } else {
      p.lastAction = `${label} ${posted}`;
      p.lastActionType = "blind";
    }
    this._addLog(`${p.name} 下注${label} ${posted}`, "blind");
  }

  _shouldAutoRunout() {
    if (this._inHandPlayers().length <= 1) return false;
    const act = this._actionablePlayers();
    if (act.length === 0) return true;
    if (act.length === 1 && act[0].roundBet >= this.room.currentBet) return true;
    return false;
  }

  _isRoundComplete() {
    for (const p of this._actionablePlayers()) {
      if (!p.hasActed || p.roundBet !== this.room.currentBet) return false;
    }
    return true;
  }

  _startHand() {
    const r = this.room;
    r.players.forEach((p) => { p.out = p.chips <= 0; });
    const active = this._activePlayers();
    if (active.length < 2) return { ok: false, message: "至少需要 2 名有筹码的玩家才能发牌" };

    r.inGame = true;
    r.handNumber++;
    if (r.config.blindIncreaseEvery > 0 && r.handNumber > 1 && (r.handNumber - 1) % r.config.blindIncreaseEvery === 0) {
      r.smallBlind *= 2;
      r.bigBlind *= 2;
      this._addLog(`盲注升级：${r.smallBlind} / ${r.bigBlind}`, "system");
    }

    r.deck = createShuffledDeck();
    r.communityCards = [];
    r.stage = "preflop";
    r.pot = 0;
    r.pots = [];
    r.currentBet = 0;
    r.minRaise = r.bigBlind;
    r.raisesThisRound = 0;
    r.winners = [];
    r.winningCardIds = [];
    r.runoutMode = false;

    for (const p of r.players) {
      p.cards = [];
      p.roundBet = 0;
      p.totalContribution = 0;
      p.folded = p.out;
      p.allIn = false;
      p.hasActed = false;
      p.lastAction = "";
      p.lastActionType = "";
      p.handEval = null;
      p.wonAmount = 0;
    }

    if (r.dealerIndex < 0 || r.dealerIndex >= r.players.length) {
      r.dealerIndex = Math.floor(Math.random() * r.players.length);
      if (r.players[r.dealerIndex].out) r.dealerIndex = this._nextSeat(r.dealerIndex, (pl) => !pl.out);
    } else {
      r.dealerIndex = this._nextSeat(r.dealerIndex, (pl) => !pl.out);
    }

    const isHU = active.length === 2;
    if (isHU) {
      r.sbIndex = r.dealerIndex;
      r.bbIndex = this._nextSeat(r.dealerIndex, (pl) => !pl.out);
    } else {
      r.sbIndex = this._nextSeat(r.dealerIndex, (pl) => !pl.out);
      r.bbIndex = this._nextSeat(r.sbIndex, (pl) => !pl.out);
    }

    this._addLog(`—— 第 ${r.handNumber} 局开始 (盲注 ${r.smallBlind}/${r.bigBlind}) ——`, "header");
    for (let round = 0; round < 2; round++) {
      for (let off = 1; off <= r.players.length; off++) {
        const idx = (r.dealerIndex + off) % r.players.length;
        if (!r.players[idx].out) r.players[idx].cards.push(r.deck.pop());
      }
    }

    this._postBlind(r.sbIndex, r.smallBlind, "小盲");
    this._postBlind(r.bbIndex, r.bigBlind, "大盲");
    r.currentBet = Math.max(r.players[r.sbIndex].roundBet, r.players[r.bbIndex].roundBet);
    r.minRaise = r.bigBlind;

    if (this._shouldAutoRunout()) {
      r.activeIndex = -1;
      r.runoutMode = true;
      return { ok: true };
    }

    const first = isHU
      ? r.sbIndex
      : this._nextSeat(r.bbIndex, (pl) => !pl.out && !pl.folded && !pl.allIn);
    r.activeIndex =
      first >= 0 && !r.players[first].allIn
        ? first
        : this._nextSeat(first, (pl) => !pl.out && !pl.folded && !pl.allIn);
    return { ok: true };
  }

  _getAvailableActions(idx) {
    const r = this.room;
    if (idx < 0 || idx >= r.players.length || r.stage === "idle" || r.stage === "showdown") return null;
    const p = r.players[idx];
    if (p.out || p.folded || p.allIn) return null;
    const toCall = Math.max(0, r.currentBet - p.roundBet);
    const maxTotal = p.roundBet + p.chips;
    const minDelta = Math.max(r.minRaise, r.bigBlind);
    const minRaiseTotal = r.currentBet === 0 ? r.bigBlind : r.currentBet + minDelta;
    return {
      canFold: true,
      canCheck: toCall === 0,
      canCall: toCall > 0,
      callAmount: Math.min(toCall, p.chips),
      isCallAllIn: toCall >= p.chips && p.chips > 0,
      canRaise: p.chips > toCall && maxTotal > r.currentBet,
      minRaiseTotal: Math.min(minRaiseTotal, maxTotal),
      maxRaiseTotal: maxTotal,
      currentBet: r.currentBet,
      playerRoundBet: p.roundBet,
    };
  }

  _applyAction(idx, action) {
    const r = this.room;
    if (idx !== r.activeIndex || r.stage === "idle" || r.stage === "showdown") {
      return { ok: false, message: "当前不是你的回合" };
    }
    const p = r.players[idx];
    const toCall = Math.max(0, r.currentBet - p.roundBet);
    const actType = action && action.type;

    if (actType === "fold") {
      p.folded = true; p.hasActed = true; p.lastAction = "弃牌"; p.lastActionType = "fold";
      this._addLog(`${p.name} 弃牌`, "fold");
    } else if (actType === "check") {
      if (toCall > 0) return { ok: false, message: "当前需跟注，无法过牌" };
      p.hasActed = true; p.lastAction = "过牌"; p.lastActionType = "check";
      this._addLog(`${p.name} 过牌`, "check");
    } else if (actType === "call") {
      const pay = Math.min(toCall, p.chips);
      p.chips -= pay; p.roundBet += pay; p.totalContribution += pay; r.pot += pay; p.hasActed = true;
      if (p.chips === 0) {
        p.allIn = true; p.lastAction = `全下 ${p.roundBet}`; p.lastActionType = "allin";
        this._addLog(`${p.name} 跟注并全下 (${pay})`, "allin");
      } else {
        p.lastAction = `跟注 ${pay}`; p.lastActionType = "call";
        this._addLog(`${p.name} 跟注 ${pay}`, "call");
      }
    } else if (actType === "raise" || actType === "allin") {
      const maxTotal = p.roundBet + p.chips;
      let target = actType === "allin" ? maxTotal : Math.floor(Number(action.amount) || maxTotal);
      target = Math.min(target, maxTotal);
      const minDelta = Math.max(r.minRaise, r.bigBlind);
      const minLegal = r.currentBet === 0 ? r.bigBlind : r.currentBet + minDelta;
      if (target < minLegal && target < maxTotal) target = Math.min(minLegal, maxTotal);

      const pay = Math.max(0, target - p.roundBet);
      if (pay <= 0) return this._applyAction(idx, { type: toCall > 0 ? "call" : "check" });

      const prevBet = r.currentBet;
      p.chips -= pay; p.roundBet += pay; p.totalContribution += pay; r.pot += pay; p.hasActed = true;
      const isAllIn = p.chips === 0;
      if (isAllIn) p.allIn = true;

      if (p.roundBet > prevBet) {
        const delta = p.roundBet - prevBet;
        const isFull = prevBet === 0 || delta >= r.minRaise;
        r.currentBet = p.roundBet;
        r.raisesThisRound++;
        if (isFull) {
          r.minRaise = Math.max(r.bigBlind, delta);
          r.players.forEach((o, i) => {
            if (i !== idx && !o.out && !o.folded && !o.allIn) o.hasActed = false;
          });
        } else {
          r.players.forEach((o, i) => {
            if (i !== idx && !o.out && !o.folded && !o.allIn && o.roundBet < r.currentBet) o.hasActed = false;
          });
        }
      }

      if (isAllIn) {
        p.lastAction = `全下 ${p.roundBet}`; p.lastActionType = "allin";
        this._addLog(`${p.name} 全下至 ${p.roundBet}！`, "allin");
      } else if (prevBet === 0) {
        p.lastAction = `下注 ${p.roundBet}`; p.lastActionType = "raise";
        this._addLog(`${p.name} 下注 ${p.roundBet}`, "raise");
      } else {
        p.lastAction = `加注至 ${p.roundBet}`; p.lastActionType = "raise";
        this._addLog(`${p.name} 加注至 ${p.roundBet}`, "raise");
      }
    } else {
      return { ok: false, message: "未知操作" };
    }

    const fxAct = p.lastActionType;
    const inHand = this._inHandPlayers();
    if (inHand.length === 1) {
      this._resolveFoldWin(inHand[0]);
      return { ok: true, handEnded: true, stageChanged: true, actionType: fxAct };
    }

    if (this._isRoundComplete()) {
      if (r.stage === "river") {
        this._resolveShowdown();
        return { ok: true, handEnded: true, stageChanged: true, actionType: fxAct };
      }
      if (this._shouldAutoRunout()) {
        r.activeIndex = -1;
        r.runoutMode = true;
        return { ok: true, handEnded: false, stageChanged: false, actionType: fxAct };
      }
      this._advanceStage();
      return { ok: true, handEnded: false, stageChanged: true, actionType: fxAct };
    }

    r.activeIndex = this._nextSeat(idx, (pl) => !pl.out && !pl.folded && !pl.allIn);
    return { ok: true, handEnded: false, stageChanged: false, actionType: fxAct };
  }

  _advanceStage() {
    const r = this.room;
    for (const p of r.players) {
      p.roundBet = 0;
      p.hasActed = false;
      if (!p.folded && !p.allIn && !p.out) { p.lastAction = ""; p.lastActionType = ""; }
    }
    r.currentBet = 0;
    r.minRaise = r.bigBlind;
    r.raisesThisRound = 0;

    if (r.stage === "preflop") {
      r.stage = "flop"; r.deck.pop();
      r.communityCards.push(r.deck.pop(), r.deck.pop(), r.deck.pop());
      this._addLog(`翻牌：${r.communityCards.map((c) => c.symbol + c.label).join(" ")}`, "street");
    } else if (r.stage === "flop") {
      r.stage = "turn"; r.deck.pop();
      const c = r.deck.pop(); r.communityCards.push(c);
      this._addLog(`转牌：${c.symbol}${c.label}`, "street");
    } else if (r.stage === "turn") {
      r.stage = "river"; r.deck.pop();
      const c = r.deck.pop(); r.communityCards.push(c);
      this._addLog(`河牌：${c.symbol}${c.label}`, "street");
    } else if (r.stage === "river") {
      this._resolveShowdown();
      return { showdown: true };
    }

    if (r.runoutMode || this._shouldAutoRunout()) {
      r.runoutMode = true;
      r.activeIndex = -1;
      return { showdown: false, runout: true };
    }

    r.activeIndex = this._nextSeat(r.dealerIndex, (pl) => !pl.out && !pl.folded && !pl.allIn);
    return { showdown: false, runout: false };
  }

  _calculatePots() {
    const r = this.room;
    const levels = Array.from(new Set(r.players.filter((p) => p.totalContribution > 0).map((p) => p.totalContribution))).sort((a, b) => a - b);
    const raw = [];
    let prev = 0;
    for (const lvl of levels) {
      let amount = 0;
      const eligibleIds = [];
      for (const p of r.players) {
        amount += Math.max(0, Math.min(p.totalContribution, lvl) - prev);
        if (!p.folded && !p.out && p.totalContribution >= lvl) eligibleIds.push(p.id);
      }
      if (amount > 0 && eligibleIds.length > 0) {
        const key = eligibleIds.join(",");
        if (raw.length && raw[raw.length - 1].key === key) raw[raw.length - 1].amount += amount;
        else raw.push({ key, amount, eligibleIds });
      }
      prev = lvl;
    }
    return raw.map((x, i) => ({
      name: i === 0 ? "主池" : `边池 ${i}`,
      amount: x.amount,
      eligibleIds: x.eligibleIds,
      isUncalled: x.eligibleIds.length === 1,
    }));
  }

  _resolveFoldWin(winner) {
    const r = this.room;
    r.stage = "showdown";
    r.activeIndex = -1;
    r.runoutMode = false;
    winner.chips += r.pot;
    winner.wonAmount = r.pot;
    r.pots = [{ name: "主池", amount: r.pot, eligibleIds: [winner.id], isUncalled: false }];
    r.winners = [{ playerId: winner.id, name: winner.name, amount: r.pot, handDetail: "其余玩家弃牌", potName: "底池" }];
    this._addLog(`${winner.name} 赢得底池 ${r.pot}（对手全部弃牌）`, "win");
  }

  _resolveShowdown() {
    const r = this.room;
    r.stage = "showdown";
    r.activeIndex = -1;
    r.runoutMode = false;

    for (const p of this._inHandPlayers()) {
      p.handEval = evaluateBest(p.cards.concat(r.communityCards));
    }

    const pots = this._calculatePots();
    r.pots = pots;
    const summary = Object.create(null);
    const winCardSet = new Set();
    const seatOrder = [];
    for (let off = 1; off <= r.players.length; off++) seatOrder.push((r.dealerIndex + off) % r.players.length);

    pots.forEach((pot, pi) => {
      if (pot.eligibleIds.length === 1) {
        const sole = r.players[pot.eligibleIds[0]];
        sole.chips += pot.amount;
        sole.wonAmount += pot.amount;
        if (!summary[sole.id]) summary[sole.id] = { playerId: sole.id, name: sole.name, amount: 0, handDetail: sole.handEval ? sole.handEval.detail : "", potNames: [] };
        summary[sole.id].amount += pot.amount;
        summary[sole.id].potNames.push("退回未跟注");
        return;
      }

      let bestScore = -1;
      let potWinners = [];
      for (const eid of pot.eligibleIds) {
        const p = r.players[eid];
        if (p.handEval.score > bestScore) { bestScore = p.handEval.score; potWinners = [p]; }
        else if (p.handEval.score === bestScore) potWinners.push(p);
      }

      potWinners.sort((a, b) => seatOrder.indexOf(a.id) - seatOrder.indexOf(b.id));
      const base = Math.floor(pot.amount / potWinners.length);
      let rem = pot.amount % potWinners.length;

      for (const w of potWinners) {
        const share = base + (rem > 0 ? 1 : 0);
        if (rem > 0) rem--;
        w.chips += share;
        w.wonAmount += share;
        if (pi === 0 && w.handEval) w.handEval.bestCards.forEach((c) => winCardSet.add(c.id));
        if (!summary[w.id]) summary[w.id] = { playerId: w.id, name: w.name, amount: 0, handDetail: w.handEval.detail, potNames: [] };
        summary[w.id].amount += share;
        summary[w.id].potNames.push(pot.name);
      }
    });

    r.winningCardIds = Array.from(winCardSet);
    r.winners = Object.values(summary).map((e) => ({
      playerId: e.playerId,
      name: e.name,
      amount: e.amount,
      handDetail: e.handDetail,
      potName: e.potNames.join(" + "),
    }));
    r.winners.forEach((w) => this._addLog(`${w.name} 凭【${w.handDetail}】赢得 ${w.amount} (${w.potName})`, "win"));
  }

  _decideAI(idx) {
    const r = this.room;
    const p = r.players[idx];
    const prof = p.profile || AI_PROFILES[0];
    const avail = this._getAvailableActions(idx);
    if (!avail) return { type: "fold" };
    const toCall = avail.callAmount;
    const pot = Math.max(r.pot, r.bigBlind);

    let strength;
    if (r.stage === "preflop") strength = preflopStrength(p.cards[0], p.cards[1]);
    else {
      const ev = evaluateBest(p.cards.concat(r.communityCards));
      const map = { 9: 1, 8: 0.99, 7: 0.97, 6: 0.93, 5: 0.87, 4: 0.81, 3: 0.74, 2: 0.63, 1: 0.48, 0: 0.22 };
      strength = map[ev ? ev.category : 0] || 0.22;
    }

    const eff = Math.max(0.05, Math.min(1, strength + (Math.random() - 0.5) * 0.12));
    const potOdds = toCall > 0 ? toCall / (pot + toCall) : 0;

    if (avail.canCheck) {
      if (avail.canRaise && (eff >= 0.54 + prof.tightness * 0.12 - prof.aggression * 0.12 || Math.random() < prof.bluff * 0.7)) {
        const amt = Math.max(avail.minRaiseTotal, Math.min(avail.maxRaiseTotal, Math.round(r.currentBet + pot * (0.55 + Math.random() * 0.25))));
        return { type: "raise", amount: amt };
      }
      return { type: "check" };
    }

    if (avail.canRaise && eff >= 0.72 && r.raisesThisRound < 3 && Math.random() < 0.7) {
      const amt = Math.max(avail.minRaiseTotal, Math.min(avail.maxRaiseTotal, Math.round(r.currentBet + (pot + toCall) * 0.65)));
      return { type: "raise", amount: amt };
    }

    const callTh = potOdds * 0.9 + prof.tightness * 0.22 - prof.callStation * 0.16;
    if (eff >= callTh || (r.stage === "preflop" && toCall <= r.bigBlind && eff >= 0.26)) return { type: "call" };
    return { type: "fold" };
  }

  _buildViewFor(viewerUid) {
    const r = this.room;
    const myIdx = this._findIdx(viewerUid);
    const isShowdown = r.stage === "showdown";
    const inHandCount = this._inHandPlayers().length;

    const players = r.players.map((p, idx) => {
      const canSee = idx === myIdx || (isShowdown && !p.folded && !p.out && inHandCount > 1);
      return {
        id: p.id,
        uid: p.uid,
        name: p.name,
        title: p.title,
        avatar: p.avatar,
        isHuman: p.isHuman,
        isAI: !!p.isAI,
        connected: p.connected !== false,
        chips: p.chips,
        cards: canSee ? p.cards : p.cards.map(() => null),
        roundBet: p.roundBet,
        totalContribution: p.totalContribution,
        folded: p.folded,
        allIn: p.allIn,
        out: p.out,
        lastAction: p.lastAction,
        lastActionType: p.lastActionType,
        handEval: canSee ? p.handEval : null,
        wonAmount: p.wonAmount,
      };
    });

    const myAvail = myIdx === r.activeIndex ? this._getAvailableActions(myIdx) : null;
    const myEval = myIdx >= 0 && r.players[myIdx].cards.length
      ? evaluateBest(r.players[myIdx].cards.concat(r.communityCards))
      : null;

    return {
      roomCode: r.roomCode,
      hostId: r.hostId,
      isHost: viewerUid === r.hostId,
      myUid: viewerUid,
      mySeatIndex: myIdx,
      inGame: r.inGame,
      config: r.config,
      smallBlind: r.smallBlind,
      bigBlind: r.bigBlind,
      handNumber: r.handNumber,
      stage: r.stage,
      stageLabel: STAGE_NAMES[r.stage] || "",
      pot: r.pot,
      pots: isShowdown ? r.pots : this._calculatePots(),
      currentBet: r.currentBet,
      minRaise: r.minRaise,
      raisesThisRound: r.raisesThisRound,
      dealerIndex: r.dealerIndex,
      sbIndex: r.sbIndex,
      bbIndex: r.bbIndex,
      activeIndex: r.activeIndex,
      runoutMode: r.runoutMode,
      communityCards: r.communityCards,
      winners: r.winners,
      winningCardIds: r.winningCardIds,
      logs: r.logs.slice(0, 40),
      players,
      availableActions: myAvail,
      myHandEval: myEval,
    };
  }

  async _scheduleAlarmIfNeeded() {
    const r = this.room;
    if (!r || r.stage === "idle" || r.stage === "showdown") return;
    if (r.runoutMode) {
      await this.ctx.storage.setAlarm(Date.now() + 900);
      return;
    }
    const active = r.players[r.activeIndex];
    if (active && active.isAI) {
      await this.ctx.storage.setAlarm(Date.now() + 750);
    }
  }

  async alarm() {
    const r = this.room;
    if (!r || r.stage === "idle" || r.stage === "showdown") return;

    if (r.runoutMode) {
      const res = this._advanceStage();
      this._persist();
      this._broadcastRoom({ event: res.showdown ? "win" : "street" });
      if (!res.showdown) await this._scheduleAlarmIfNeeded();
      return;
    }

    const idx = r.activeIndex;
    const active = r.players[idx];
    if (active && active.isAI) {
      const dec = this._decideAI(idx);
      const res = this._applyAction(idx, dec);
      if (res.ok) {
        this._persist();
        this._broadcastRoom({
          event: res.handEnded ? "win" : "action",
          seatIndex: idx,
          actionType: res.actionType,
          stageChanged: !!res.stageChanged,
        });
        if (!res.handEnded) await this._scheduleAlarmIfNeeded();
      }
    }
  }

  async webSocketMessage(ws, rawMessage) {
    let msg;
    try {
      msg = JSON.parse(typeof rawMessage === "string" ? rawMessage : new TextDecoder().decode(rawMessage));
    } catch {
      return;
    }
    const type = msg && msg.type;
    if (type === "ping") {
      this._send(ws, { type: "pong" });
      return;
    }

    if (type === "create_room") {
      const uid = String(msg.uid || `u-${Math.random().toString(36).slice(2, 10)}`);
      const code = String(msg.roomCode || "ROOM01").trim().toUpperCase().slice(0, 6);
      ws.serializeAttachment({ uid });
      this._createRoom(code, uid, msg.name, msg.avatar, msg.config);
      this._persist();
      this._broadcastRoom();
      return;
    }

    if (type === "join_room") {
      if (!this.room) {
        this._send(ws, { type: "error", message: `未找到房间 ${msg.roomCode || ""}，请确认房主已创建房间` });
        return;
      }
      const uid = String(msg.uid || `u-${Math.random().toString(36).slice(2, 10)}`);
      const res = this._addHuman(uid, msg.name, msg.avatar);
      if (!res.ok) {
        this._send(ws, { type: "error", message: res.message });
        return;
      }
      ws.serializeAttachment({ uid });
      this._persist();
      this._broadcastRoom();
      return;
    }

    const att = ws.deserializeAttachment() || {};
    const uid = att.uid;
    if (!this.room || !uid) {
      this._send(ws, { type: "error", message: "尚未加入房间" });
      return;
    }

    if (type === "leave_room") {
      this._handleDisconnect(uid);
      ws.serializeAttachment({ uid: null });
      this._send(ws, { type: "left_room" });
      return;
    }

    if (type === "add_ai") {
      if (uid !== this.room.hostId) { this._send(ws, { type: "error", message: "只有房主可以添加机器人" }); return; }
      const res = this._addAI();
      if (!res.ok) { this._send(ws, { type: "error", message: res.message }); return; }
      this._persist();
      this._broadcastRoom();
      return;
    }

    if (type === "remove_ai") {
      if (uid !== this.room.hostId) { this._send(ws, { type: "error", message: "只有房主可以移除机器人" }); return; }
      const res = this._removeAI(msg.uid);
      if (!res.ok) { this._send(ws, { type: "error", message: res.message }); return; }
      this._persist();
      this._broadcastRoom();
      return;
    }

    if (type === "start_game" || type === "next_hand") {
      if (type === "start_game" && uid !== this.room.hostId) {
        this._send(ws, { type: "error", message: "等待房主开始牌局" });
        return;
      }
      if (this.room.stage !== "idle" && this.room.stage !== "showdown") return;
      const res = this._startHand();
      if (!res.ok) { this._send(ws, { type: "error", message: res.message }); return; }
      this._persist();
      this._broadcastRoom({ event: "deal" });
      await this._scheduleAlarmIfNeeded();
      return;
    }

    if (type === "rebuy") {
      const idx = this._findIdx(uid);
      if (idx < 0) return;
      const p = this.room.players[idx];
      if (p.chips > 0) { this._send(ws, { type: "error", message: "当前仍有筹码，无需重买" }); return; }
      p.chips = this.room.config.startingChips;
      p.out = false;
      this._addLog(`${p.name} 补充了 ${p.chips} 筹码重返牌桌`, "system");
      this._persist();
      this._broadcastRoom();
      return;
    }

    if (type === "action") {
      const idx = this._findIdx(uid);
      const res = this._applyAction(idx, msg.action);
      if (!res.ok) { this._send(ws, { type: "error", message: res.message }); return; }
      this._persist();
      this._broadcastRoom({
        event: res.handEnded ? "win" : "action",
        seatIndex: idx,
        actionType: res.actionType,
        stageChanged: !!res.stageChanged,
      });
      if (!res.handEnded) await this._scheduleAlarmIfNeeded();
      return;
    }

    if (type === "chat") {
      const text = String(msg.text || "").trim().slice(0, 80);
      if (!text) return;
      const idx = this._findIdx(uid);
      if (idx < 0) return;
      const p = this.room.players[idx];
      this._broadcastChat({
        type: "chat",
        seatIndex: idx,
        sender: p.name,
        avatar: p.avatar,
        text,
        ts: Date.now(),
      });
    }
  }

  _handleDisconnect(uid) {
    if (!this.room || !uid) return;
    const idx = this._findIdx(uid);
    if (idx < 0) return;
    this.room.players[idx].connected = false;
    this._addLog(`${this.room.players[idx].name} 暂时离线`, "system");
    if (uid === this.room.hostId) {
      const nextHost = this.room.players.find((p) => p.isHuman && p.connected && p.uid !== uid);
      if (nextHost) {
        this.room.hostId = nextHost.uid;
        nextHost.title = "房主";
        this._addLog(`${nextHost.name} 成为新房主`, "system");
      }
    }
    this._persist();
    this._broadcastRoom();
  }

  async webSocketClose(ws) {
    const att = ws.deserializeAttachment() || {};
    if (att.uid) this._handleDisconnect(att.uid);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({ ok: true, runtime: "cloudflare-workers" });
    }

    if (url.pathname === "/ws") {
      const roomCode = (url.searchParams.get("room") || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
      if (!roomCode) {
        return new Response("Missing room query parameter", { status: 400 });
      }
      const stub = env.POKER_ROOMS.getByName(roomCode);
      return stub.fetch(request);
    }

    return env.ASSETS.fetch(request);
  },
};
