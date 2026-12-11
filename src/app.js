!(function () {
  "use strict";
  const t = {
    pk: "../assets/images/pk.webp",
    pks: "../assets/images/pks.webp",
    mjh: "../assets/images/mjh.webp",
    mjr: "../assets/images/mjr.webp",
    ava: "../assets/images/ava.webp",
    bg: "../assets/images/bg.webp",
    badge: "../assets/images/badge.webp",
    icons: "../assets/images/icons.png",
    home_ddz: "../assets/images/home_ddz.webp",
    home_mj: "../assets/images/home_mj.webp",
    home_dle: "../assets/images/home_dle.webp",
    home_sss: "../assets/images/home_sss.webp",
    wallet: "../assets/images/wallet.webp",
    empty: "../assets/images/empty.webp",
  };
  (Object.assign(t, {
    fx_bomb: "../assets/images/fx_bomb.webp",
    fx_rocket: "../assets/images/fx_rocket.webp",
    fx_jet: "../assets/images/fx_jet.webp",
    fx_blossom: "../assets/images/fx_blossom.webp",
    crown: "../assets/images/crown.webp",
  }),
    Object.assign(t, {
      hm_ddz: "../assets/images/hm_ddz.webp",
      hm_mj: "../assets/images/hm_mj.webp",
      hm_dle: "../assets/images/hm_dle.webp",
      hm_sss: "../assets/images/hm_sss.webp",
    }),
    Object.assign(t, {
      jkh: "../assets/images/jkh.webp",
      jks: "../assets/images/jks.webp",
    }));
  const s = "undefined" != typeof document,
    e = (t) => Math.floor(Math.random() * t),
    a = (t) => {
      for (let s = t.length - 1; s > 0; s--) {
        const a = e(s + 1);
        [t[s], t[a]] = [t[a], t[s]];
      }
      return t;
    },
    n = (t) => Math.abs(t).toLocaleString("en-US"),
    l = (t) => (t > 0 ? "+" + n(t) : t < 0 ? "−" + n(t) : "0"),
    o = (t) => (t > 0 ? "win" : t < 0 ? "lose" : "zero");
  let r = [],
    i = [];
  function d(t, s) {
    f.room && f.room.leaving && (s = Math.min(s, 40));
    const e = setTimeout(() => {
      ((r = r.filter((t) => t !== e)), t());
    }, s);
    r.push(e);
  }
  function c() {
    (r.forEach(clearTimeout), (r = []), (i = []), (A = null));
  }
  const p = [
      ["阿豪", 0],
      ["小满", 1],
      ["柚子", 2],
      ["小琳", 3],
      ["阿杰", 4],
      ["老周", 5],
      ["阿凯", 6],
      ["大鹏", 7],
    ],
    f = {
      dia: 1280,
      name: "阿豪",
      ava: 0,
      sex: "m",
      uid: "1024 386",
      ledger: [],
      recs: [],
      room: null,
      voiceOk: !1,
      sound: !0,
      vib: !0,
      toast: null,
    };
  let u = { n: "home" },
    h = null,
    A = null;
  const v = { 4: 100, 8: 150, 16: 200 },
    m = { ddz: "斗地主", mj: "麻将", dle: "大老二", sss: "十三支" },
    b = () => {
      const t = new Date(),
        s = (t) => String(t).padStart(2, "0");
      return `${s(t.getMonth() + 1)}-${s(t.getDate())} ${s(t.getHours())}:${s(t.getMinutes())}`;
    };
  function g(t, s, e) {
    ((f.dia += e),
      f.ledger.unshift({ type: t, desc: s, amt: e, bal: f.dia, t: b() }));
  }
  const y = (t, s, e = 1) => {
      ((t.stat = t.stat || {}), (t.stat[s] = (t.stat[s] || 0) + e));
    },
    w = (t, s, e) => {
      ((t.stat = t.stat || {}), (t.stat[s] = Math.max(t.stat[s] || 0, e)));
    },
    x = {};
  function k(t, s, n, l) {
    const o = n.players,
      r = a(p.slice(1).filter((t) => t[0] !== f.name)).slice(0, o - 1),
      i = [{ name: f.name, ava: f.ava, me: !0, ready: l, in: !0, score: 0 }];
    return (
      r.forEach((t) =>
        i.push({ name: t[0], ava: t[1], ready: !l, in: !l, score: 0 }),
      ),
      i.forEach((t, s) => (t.pid = s)),
      {
        code: String(e(1e6)).padStart(6, "0"),
        game: t,
        tpl: s,
        rules: n,
        seats: i,
        host: l ? 0 : 1,
        fee: v[n.rounds],
        round: 0,
        hist: [],
        started: !1,
        t: b(),
        auto: !1,
        g: null,
        res: null,
        dealer: 0,
        streak: 0,
        people: i.slice(),
        pidN: o,
        histWho: [],
      }
    );
  }
  function z(t) {
    return "ddz" === t.game
      ? "laizi" === t.tpl
        ? "斗地主 · 癞子"
        : "斗地主 · 经典"
      : "mj" === t.game
        ? "sc" === t.tpl
          ? "麻将 · 四川血战"
          : "麻将 · 广东晃晃"
        : m[t.game];
  }
  function P() {
    const t = f.room;
    if (t && !t.started) {
      if (0 === t.host) {
        if (f.dia < t.fee) return void Tt("nodia", { fee: t.fee });
        (g("房费", `${z(t).replace(" · ", " ")} · 房号 ${t.code}`, -t.fee),
          Ut(`已扣除房费 ${t.fee} 钻石`));
      }
      ((t.started = !0), (t.t0 = t.t0 || Date.now()), I());
    }
  }
  function I() {
    const t = f.room;
    (t.round++,
      (t.res = null),
      (t.g = null),
      x[t.game].start(t),
      "wait" === u.n || "table" === u.n ? Mt("table") : Dt());
  }
  function B(t) {
    const e = f.room;
    if (
      ((e.res = t),
      e.hist.push(t.delta.slice()),
      (e.histWho = e.histWho || []).push(e.seats.map((t) => t.pid)),
      (t.who = e.seats.slice()),
      t.delta.forEach((t, s) => (e.seats[s].score += t)),
      0 !== t.delta.reduce((t, s) => t + s, 0) &&
        console.warn("净分不为 0", t.delta),
      e.leaving)
    )
      return Me(e);
    if (
      ((A = null),
      (e.meReady = !1),
      "table" === u.n && (h = { n: "round", fresh: !0 }),
      Dt(),
      e.spec)
    ) {
      const s = () => {
        if (f.room === e && e.res === t && e.spec) {
          if (e.round < e.rules.rounds && e.seats.some((t) => t.vac))
            return d(s, 600);
          ((h = null), e.round >= e.rules.rounds ? j("") : I());
        }
      };
      return (d(s, 4500), void je(e));
    }
    ((e.readyEnd = Date.now() + 18e4),
      d(() => {
        f.room === e &&
          e.res === t &&
          ((h = null),
          e.round >= e.rules.rounds
            ? j("")
            : s
              ? ((h = { n: "early", fresh: !0 }), Dt())
              : j("提前结束"));
      }, 18e4),
      je(e));
  }
  function j(t) {
    const s = f.room;
    c();
    const e = ze(s);
    if ((Pe(e.seats), s.spec))
      return (
        (s.over = !0),
        (f.room = null),
        Mt("home"),
        void Ut("本场牌局已结束")
      );
    (f.recs.unshift({
      ts: Date.now(),
      game: s.game,
      name: z(s),
      code: s.code,
      t: s.t,
      done: s.hist.length,
      total: s.rules.rounds,
      n: s.rules.players,
      host: 0 === s.host,
      hn: (s.seats[s.host] || {}).name,
      fee: s.fee,
      reason: t || "",
      seats: e.seats.map(Ie),
      hist: e.hist,
      rules: s.rules,
      tpl: s.tpl,
      stat: s.stat || {},
      dur: Math.max(1, Math.round((Date.now() - (s.t0 || Date.now())) / 6e4)),
    }),
      (s.over = !0),
      "table" === u.n || "wait" === u.n
        ? Mt("final")
        : (Ut("牌局已结束，可在战绩中查看"), Dt()));
  }
  function Q() {
    const t = f.room;
    if (t) {
      if ((c(), !t.started))
        return ((f.room = null), Mt("home"), void Ut("房间已解散"));
      if (0 === t.hist.length) {
        const s = 0 === t.host;
        return (
          s && g("房费退还", `房号 ${t.code}`, t.fee),
          f.recs.unshift({
            game: t.game,
            name: z(t),
            code: t.code,
            t: t.t,
            done: 0,
            total: t.rules.rounds,
            n: t.rules.players,
            host: s,
            hn: (t.seats[t.host] || {}).name,
            fee: t.fee,
            refund: !0,
            reason: "首局未完成",
            seats: t.seats.map((t) => ({
              name: t.name,
              ava: t.ava,
              me: !!t.me,
              score: 0,
              rank: 0,
            })),
            hist: [],
            rules: t.rules,
            tpl: t.tpl,
          }),
          (f.room = null),
          Mt("home"),
          void (s ? Tt("refund", { fee: t.fee }) : Ut("首局未完成，本场已结束"))
        );
      }
      j("提前结束");
    }
  }
  const X = ["3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A", "2"],
    D = (t) => t % 54,
    S = (t) => {
      const s = t % 54;
      return s >= 52 ? s - 39 : s >> 2;
    },
    M = (t, s) => S(s) - S(t) || (3 & D(s)) - (3 & D(t)) || s - t,
    T = (t, s) => s - t;
  function Y(t, s = S) {
    const e = {};
    return (t.forEach((t) => (e[s(t)] = e[s(t)] || []).push(t)), e);
  }
  function V(t, s) {
    const e = [],
      a = (n, l) => {
        if (l.length !== s)
          for (let e = n; e <= t.length - (s - l.length); e++)
            (l.push(t[e]), a(e + 1, l), l.pop());
        else e.push(l.slice());
      };
    return (a(0, []), e);
  }
  function U(t, s = "suit") {
    const e = t.length,
      a = t.slice().sort((t, s) => t - s),
      n = a.map((t) => t >> 2);
    if (1 === e) return { n: e, cat: 0, key: [a[0]] };
    if (2 === e) return n[0] === n[1] ? { n: e, cat: 0, key: [a[1]] } : null;
    if (3 === e) return n[0] === n[2] ? { n: e, cat: 0, key: [n[0]] } : null;
    if (5 !== e) return null;
    const l = a.every((t) => (3 & t) == (3 & a[0])),
      o = (function (t) {
        const s = t.join(",");
        return "3,4,5,14,15" === s
          ? { o: 0, top: 5 }
          : "3,4,5,6,15" === s
            ? { o: 1, top: 6 }
            : t.every((s, e) => 0 === e || s === t[e - 1] + 1) && t[4] <= 14
              ? { o: t[0] - 1, top: t[4] }
              : null;
      })(n.map((t) => t + 3)),
      r = Y(a, (t) => t >> 2),
      i = Object.values(r)
        .map((t) => t.length)
        .sort(T),
      d = o ? 3 & a.find((t) => 3 + (t >> 2) === o.top) : 0;
    if (o && l) return { n: e, cat: 5, key: [o.o, d] };
    if (4 === i[0])
      return {
        n: e,
        cat: 4,
        key: [+Object.keys(r).find((t) => 4 === r[t].length)],
      };
    if (3 === i[0] && 2 === i[1])
      return {
        n: e,
        cat: 3,
        key: [+Object.keys(r).find((t) => 3 === r[t].length)],
      };
    if (l) {
      const t = n.slice().reverse();
      return {
        n: e,
        cat: 2,
        key: "suit" === s ? [3 & a[0], ...t] : [...t, 3 & a[0]],
      };
    }
    return o ? { n: e, cat: 1, key: [o.o, d] } : null;
  }
  const H = ["", "顺子", "同花", "葫芦", "四条带一", "同花顺"];
  function R(t, s) {
    for (let e = 0; e < Math.max(t.length, s.length); e++) {
      const a = (t[e] || 0) - (s[e] || 0);
      if (a) return a;
    }
    return 0;
  }
  function E(t, s) {
    return (
      !s ||
      (t.n === s.n && (t.cat !== s.cat ? t.cat > s.cat : R(t.key, s.key) > 0))
    );
  }
  function C(t, s, e) {
    let a = [];
    return (
      1 === s.n
        ? (a = t.map((t) => [t]))
        : 2 === s.n || 3 === s.n
          ? Object.values(Y(t, (t) => t >> 2))
              .filter((t) => t.length >= s.n)
              .forEach((t) => a.push(...V(t, s.n)))
          : (a = V(t, 5)),
      a
        .map((t) => ({ s: t, t: U(t, e) }))
        .filter((t) => t.t && E(t.t, s))
        .sort((t, s) => t.t.cat - s.t.cat || R(t.t.key, s.t.key))
        .map((t) => t.s)
    );
  }
  x.dle = {
    start(t) {
      const s = t.rules.players,
        e = a([...Array(52).keys()]),
        n = [];
      for (let t = 0; t < s; t++) n.push(e.splice(0, 13).sort(T));
      const l = Math.min(...n.flat()),
        o = n.findIndex((t) => t.includes(l));
      ((t.g = {
        ph: "play",
        hands: n,
        must: l,
        turn: o,
        last: null,
        lastSeat: -1,
        plays: Array(s).fill(null),
        sel: [],
        hint: 0,
        first: !0,
      }),
        this.step(t));
    },
    step(t) {
      const s = t.g,
        a = t.seats[s.turn].me && !t.auto;
      (Dt(),
        a
          ? Ht(20, () => this.autoPlay(t, s.turn))
          : d(
              () => this.autoPlay(t, s.turn),
              t.seats[s.turn].me ? 700 : 900 + e(500),
            ));
    },
    nextOne(t, s) {
      const e = t.g;
      return t.rules.lastMax && 1 === e.hands[(s + 1) % e.hands.length].length;
    },
    legal(t, s, e) {
      const a = t.g,
        n = t.rules.flush,
        l = U(e, n),
        o = a.hands[s];
      if (!l) return "牌型不合法";
      if (a.first && !e.includes(a.must)) return `首出须包含${J(a.must)}`;
      if (a.last && !E(l, a.last))
        return a.last.n !== l.n ? "张数须与上家一致" : "无法压过上家";
      if (1 === l.n && this.nextOne(t, s) && e[0] !== Math.max(...o)) {
        const t = Math.max(...o);
        if (!a.last || E(U([t], n), a.last))
          return "下家仅剩 1 张，单张须出最大牌";
      }
      return null;
    },
    autoPlay(t, s) {
      const e = t.g;
      if ("play" !== e.ph || e.turn !== s) return;
      const a = e.hands[s],
        n = t.rules.flush,
        l = Math.max(...a);
      if (!e.last) {
        if (U(a, n) && (!e.first || a.includes(e.must)))
          return this.play(t, s, a.slice());
        const o = e.first ? e.must : Math.min(...a),
          r = a.filter((t) => t >> 2 == o >> 2),
          i =
            a.length >= 5
              ? V(a, 5)
                  .map((t) => ({ x: t, t: U(t, n) }))
                  .filter((t) => t.t && t.x.includes(o))
                  .sort((t, s) => t.t.cat - s.t.cat || R(t.t.key, s.t.key))[0]
              : null;
        let d =
          i && i.t.cat <= 3
            ? i.x
            : r.length >= 2
              ? [o].concat(
                  r.filter((t) => t !== o).slice(0, r.length >= 3 ? 2 : 1),
                )
              : [this.nextOne(t, s) && !e.first ? l : o];
        return (
          this.legal(t, s, d) &&
            (d = [e.first ? e.must : this.nextOne(t, s) ? l : o]),
          this.play(t, s, d)
        );
      }
      let o = C(a, e.last, n);
      if (
        (1 === e.last.n &&
          this.nextOne(t, s) &&
          (o = o.filter((t) => t[0] === l)),
        !o.length)
      )
        return this.play(t, s, null);
      this.play(t, s, o[0]);
    },
    play(t, s, e) {
      const a = t.g,
        n = a.hands.length;
      if ("play" !== a.ph || a.turn !== s) return !1;
      if (e) {
        if (this.legal(t, s, e)) return !1;
        if (
          ((A = null),
          (a.hands[s] = a.hands[s].filter((t) => !e.includes(t))),
          (a.plays[s] = e.slice().sort(T)),
          (a.last = U(e, t.rules.flush)),
          (a.lastSeat = s),
          (a.first = !1),
          !a.hands[s].length)
        )
          return ((a.sel = []), this.finish(t, s), !0);
      } else {
        if (!a.last) return !1;
        if (
          1 === a.last.n &&
          this.nextOne(t, s) &&
          C(a.hands[s], a.last, t.rules.flush).length &&
          0 === s &&
          !t.auto
        )
          return !1;
        ((A = null), (a.plays[s] = "pass"));
      }
      return (
        (a.sel = []),
        (a.hint = 0),
        (a.turn = (s + 1) % n),
        a.turn === a.lastSeat
          ? ((a.last = null),
            (a.plays = a.plays.map((t, s) => (s === a.lastSeat ? t : null))),
            d(() => {
              t.g !== a ||
                a.last ||
                "play" !== a.ph ||
                ((a.plays[a.lastSeat] = null), Dt());
            }, 600))
          : (a.plays[a.turn] = null),
        this.step(t),
        !0
      );
    },
    finish(t, s) {
      const e = t.g,
        a = e.hands.length,
        n = t.rules,
        l = Array(a).fill(0),
        o = [];
      e.ph = "over";
      for (let t = 0; t < a; t++) {
        if (t === s) continue;
        const a = e.hands[t].length,
          r = "ladder" === n.scoring ? (a >= 13 ? 3 : a >= 10 ? 2 : 1) : 1,
          i = a * r * n.base;
        ((l[t] = -i),
          (l[s] += i),
          (o[t] =
            "ladder" === n.scoring
              ? {
                  desc: `剩 ${a} 张 × ${r}`,
                  calc: `剩 ${a} 张 × ${r} × 底分 ${n.base}`,
                }
              : { desc: `剩 ${a} 张`, calc: `剩 ${a} 张 × 底分 ${n.base}` }));
      }
      ((o[s] = { desc: "先出完", calc: "先出完" }),
        0 === s ? y(t, "first") : 13 === e.hands[0].length && y(t, "shut"),
        w(t, "best", l[0]),
        d(
          () =>
            B({
              title: t.seats[s].name + "先出完",
              win: 0 === s,
              delta: l,
              rows: o,
              left: e.hands,
              detail: [
                ["底分", n.base],
                ["计分方式", "ladder" === n.scoring ? "阶梯计分" : "按张计分"],
                ...("ladder" === n.scoring
                  ? [["阶梯倍率", "1–9 张 ×1 · 10–12 张 ×2 · 13 张 ×3"]]
                  : []),
              ],
            }),
          900,
        ),
        Dt());
    },
  };
  const J = (t) =>
      53 === t
        ? "大王"
        : 52 === t
          ? "小王"
          : ["方块", "梅花", "红心", "黑桃"][3 & t] + " " + X[t >> 2],
    O = (t) => {
      const s = 3 + (t >> 2);
      return 15 === s ? 2 : s;
    };
  function Z(t) {
    const s = t.map(O).sort(T),
      e = t.every((s) => (3 & s) == (3 & t[0])),
      a = {};
    s.forEach((t) => (a[t] = (a[t] || 0) + 1));
    const n = Object.keys(a)
        .map(Number)
        .sort((t, s) => a[s] - a[t] || s - t),
      l = n.map((t) => a[t]);
    let o = 0;
    return (
      5 === n.length &&
        (s[0] - s[4] === 4 ? (o = s[0]) : "14,5,4,3,2" === s.join() && (o = 5)),
      o && e
        ? [8, o]
        : 4 === l[0]
          ? [7, ...n]
          : 3 === l[0] && 2 === l[1]
            ? [6, ...n]
            : e
              ? [5, ...s]
              : o
                ? [4, o]
                : 3 === l[0]
                  ? [3, ...n]
                  : 2 === l[0] && 2 === l[1]
                    ? [2, ...n]
                    : 2 === l[0]
                      ? [1, ...n]
                      : [0, ...s]
    );
  }
  function K(t) {
    const s = t.map(O).sort(T);
    return s[0] === s[2]
      ? [3, s[0]]
      : s[0] === s[1]
        ? [1, s[0], s[2]]
        : s[1] === s[2]
          ? [1, s[1], s[0]]
          : [0, ...s];
  }
  const q = [
    "散牌",
    "一对",
    "两对",
    "三条",
    "顺子",
    "同花",
    "葫芦",
    "四条",
    "同花顺",
  ];
  function N(t) {
    return (
      3 === t.head.length &&
      5 === t.mid.length &&
      5 === t.tail.length &&
      R(Z(t.tail), Z(t.mid)) >= 0 &&
      R(Z(t.mid), K(t.head)) >= 0
    );
  }
  function G(t, s) {
    const e = [...Array(13).keys()],
      a = [0, 2, 5, 8, 11, 13, 17, 26, 32],
      n = [0, 4, 0, 16];
    let l = null,
      o = -1;
    const r = (t, s) => s[t[0]] + (t[1] || 0) / 15 + (t[2] || 0) / 300;
    return (
      V(e, 5).forEach((i) => {
        const d = i.map((s) => t[s]),
          c = Z(d),
          p = e.filter((t) => !i.includes(t));
        V(p, 5).forEach((e) => {
          const i = e.map((s) => t[s]),
            f = Z(i);
          if (R(c, f) < 0) return;
          const u = p.filter((t) => !e.includes(t)).map((s) => t[s]),
            h = K(u);
          if (R(f, h) < 0) return;
          const A = c[0] + "-" + f[0] + "-" + h[0];
          if (A === s) return;
          const v = r(c, a) + 1.1 * r(f, a) + 1.2 * r(h, n);
          v > o && ((o = v), (l = { head: u, mid: i, tail: d, key: A }));
        });
      }),
      l && ["head", "mid", "tail"].forEach((t) => l[t].sort(T)),
      l
    );
  }
  const W = (t) => {
      const s = t.slice().sort((t, s) => t - s);
      return (
        (s[1] === s[0] + 1 && s[2] === s[1] + 1) ||
        (2 === s[0] && 3 === s[1] && 14 === s[2])
      );
    },
    F = (t) => {
      const s = t.slice().sort((t, s) => t - s);
      return (
        s.every((t, e) => 0 === e || t === s[e - 1] + 1) ||
        "2,3,4,5,14" === s.join()
      );
    };
  x.sss = {
    start(t) {
      const s = t.rules.players,
        n = a([...Array(52).keys()]),
        l = [];
      for (let t = 0; t < s; t++)
        l.push(n.splice(0, 13).sort((t, s) => O(s) - O(t) || s - t));
      const o = (t.g = {
        ph: "arrange",
        hands: l,
        arr: { head: [], mid: [], tail: [] },
        pick: null,
        done: Array(s).fill(!1),
        arrs: Array(s).fill(null),
        recs: null,
        score: null,
        sp: l.map((s) =>
          t.rules.special
            ? (function (t) {
                if (!t || 13 !== t.length) return null;
                const s = t.map(O),
                  e = {},
                  a = [0, 0, 0, 0];
                (s.forEach((t) => (e[t] = (e[t] || 0) + 1)),
                  t.forEach((t) => a[3 & t]++));
                const n = Object.keys(e).length;
                if (13 === n && a.some((t) => 13 === t))
                  return { name: "至尊青龙", pts: 26 };
                if (13 === n) return { name: "一条龙", pts: 13 };
                if (6 === Object.values(e).reduce((t, s) => t + (s >> 1), 0))
                  return { name: "六对半", pts: 3 };
                const l = [...Array(13).keys()];
                for (const t of V(l, 3)) {
                  if (!W(t.map((t) => s[t]))) continue;
                  const e = l.filter((s) => !t.includes(s));
                  for (const t of V(e.slice(1), 4)) {
                    const a = [e[0]].concat(t);
                    if (
                      F(a.map((t) => s[t])) &&
                      F(e.filter((t) => !a.includes(t)).map((t) => s[t]))
                    )
                      return { name: "三顺子", pts: 3 };
                  }
                }
                return ["13", "10,3", "8,5", "5,5,3"].includes(
                  a
                    .filter(Boolean)
                    .sort((t, s) => s - t)
                    .join(),
                )
                  ? { name: "三同花", pts: 3 }
                  : null;
              })(s)
            : null,
        ),
      });
      (Dt(),
        d(() => {
          if (t.g !== o) return;
          const s = G(l[0]),
            e = G(l[0], s.key);
          ((o.recs = e ? [s, e] : [s]), Dt(), t.auto && this.submit(t, 0, s));
        }, 60));
      for (let a = 1; a < s; a++)
        d(
          () => {
            t.g === o && this.submit(t, a, G(l[a]));
          },
          1800 + e(4e3),
        );
      t.auto ||
        Ht(t.rules.secs || 60, () => {
          const s = N(o.arr) ? o.arr : o.recs ? o.recs[0] : G(l[0]),
            e = N(o.arr);
          (this.submit(t, 0, s),
            Ut(
              o.sp[0]
                ? `时间到，已按${o.sp[0].name}提交`
                : e
                  ? "已超时，按当前摆法提交"
                  : "已超时，系统已自动摆牌",
            ));
        });
    },
    submit(t, s, e) {
      const a = t.g;
      return !(
        "arrange" !== a.ph ||
        a.done[s] ||
        (!a.sp[s] ||
          (e && N(e)) ||
          (e = (0 === s && a.recs && a.recs[0]) || G(a.hands[s])),
        !e ||
          !N(e) ||
          ((a.done[s] = !0),
          (a.arrs[s] = {
            head: e.head.slice(),
            mid: e.mid.slice(),
            tail: e.tail.slice(),
          }),
          0 === s && ((A = null), (a.arr = a.arrs[0])),
          a.done.every(Boolean)
            ? ((a.score = (function (t, s, e) {
                const a = t.length,
                  n = Array(a).fill(0),
                  l = t.map(() => [0, 0, 0]),
                  o = t.map(() => []),
                  r = t.map((t) => [K(t.head), Z(t.mid), Z(t.tail)]),
                  i = (t, e) =>
                    s.bonus
                      ? 0 === t
                        ? 3 === e
                          ? 3
                          : 1
                        : 1 === t
                          ? { 6: 2, 7: 8, 8: 10 }[e] || 1
                          : { 7: 4, 8: 5 }[e] || 1
                      : 1,
                  d = [];
                e = e || t.map(() => null);
                for (let t = 0; t < a; t++)
                  for (let n = t + 1; n < a; n++) {
                    if (e[t] || e[n]) {
                      const s = e[t] ? e[t].pts : 0,
                        a = e[n] ? e[n].pts : 0;
                      d.push({
                        i: t,
                        j: n,
                        p: [0, 0, 0],
                        mul: 1,
                        sp: s > a ? s : s < a ? -a : 0,
                        spec: !0,
                      });
                      continue;
                    }
                    const a = [0, 0, 0];
                    let l = 0,
                      c = 0;
                    for (let s = 0; s < 3; s++) {
                      const e = R(r[t][s], r[n][s]);
                      e > 0
                        ? ((a[s] = i(s, r[t][s][0])), l++)
                        : e < 0 && ((a[s] = -i(s, r[n][s][0])), c++);
                    }
                    let p = 1;
                    (s.shoot && 3 === l && ((p = 2), o[t].push(n)),
                      s.shoot && 3 === c && ((p = 2), o[n].push(t)),
                      d.push({ i: t, j: n, p: a, mul: p }));
                  }
                return (
                  d.forEach((t) => {
                    let e = t.mul;
                    if (
                      ((t.sweep = !1),
                      !s.sweep ||
                        4 !== a ||
                        (3 !== o[t.i].length && 3 !== o[t.j].length) ||
                        ((e *= 2), (t.sweep = !0)),
                      (t.m = e),
                      t.spec)
                    ) {
                      const e = t.sp * s.base;
                      return ((n[t.i] += e), void (n[t.j] -= e));
                    }
                    t.p.forEach((a, o) => {
                      const r = a * e * s.base;
                      ((l[t.i][o] += r),
                        (l[t.j][o] -= r),
                        (n[t.i] += r),
                        (n[t.j] -= r));
                    });
                  }),
                  { delta: n, lane: l, shots: o, ev: r, pairs: d, sp: e }
                );
              })(a.arrs, t.rules, a.sp)),
              (a.ph = "show"),
              Dt(),
              t.auto && d(() => this.finish(t), 2500))
            : Dt(),
          0))
      );
    },
    finish(t) {
      const s = t.g;
      if ("show" !== s.ph) return;
      s.ph = "over";
      const e = s.score,
        a = s.hands.length,
        n = e.delta.map((t, s) =>
          e.sp[s]
            ? {
                desc: `特殊牌型 · ${e.sp[s].name}`,
                calc: `${e.sp[s].name} ${e.sp[s].pts} 分`,
              }
            : {
                desc:
                  e.lane[s].map(l).join(" / ") +
                  (e.shots[s].length ? ` · 打枪 ${e.shots[s].length} 人` : ""),
                calc: `头道 ${l(e.lane[s][0])}，中道 ${l(e.lane[s][1])}，尾道 ${l(e.lane[s][2])}`,
              },
        );
      (y(t, "shoot", e.shots[0].length),
        y(t, "shot", e.shots.filter((t, s) => s && t.includes(0)).length),
        4 === a && 3 === e.shots[0].length && y(t, "sweep"),
        e.sp[0] && y(t, "special"),
        B({
          title: e.delta[0] > 0 ? "胜利" : e.delta[0] < 0 ? "失败" : "平局",
          win: e.delta[0] > 0,
          delta: e.delta,
          rows: n,
          detail: [
            ["底分", t.rules.base],
            ["牌型加分", t.rules.bonus ? "开" : "关"],
            ["打枪", t.rules.shoot ? "开" : "关"],
            ...(4 === a ? [["全垒打", t.rules.sweep ? "开" : "关"]] : []),
            [
              "特殊牌型",
              t.rules.special
                ? e.sp.some(Boolean)
                  ? e.sp
                      .map((s, e) => (s ? `${t.seats[e].name} ${s.name}` : ""))
                      .filter(Boolean)
                      .join("、")
                  : "开，本局无人命中"
                : "关",
            ],
          ],
        }));
    },
  };
  const L = { pure: 3, hard: 2, soft: 1 };
  function $(t, s = -1) {
    return t.slice().sort((t, e) => (S(e) === s) - (S(t) === s) || M(t, e));
  }
  function _(t, s = {}) {
    const e = void 0 === s.lz || null === s.lz ? -1 : s.lz,
      a = s.dk || 1,
      n = t.length,
      l = [];
    if (!n) return l;
    const o = Array(15).fill(0);
    let r = 0;
    t.forEach((t) => {
      const s = S(t);
      s === e ? r++ : o[s]++;
    });
    const i = [];
    for (let t = 0; t < 15; t++) o[t] && i.push(t);
    const d = (t, s, e) => {
        ((e = e || {}),
          l.some(
            (a) => a.t === t && a.r === s && (a.cls || "") === (e.cls || ""),
          ) || l.push(Object.assign({ t: t, r: s, n: n }, e)));
      },
      c = (t, s, e) => {
        1 === n
          ? d("single", t, { as: e })
          : 2 === n
            ? d("pair", t, { as: e })
            : 3 === n
              ? d("triple", t, { as: e })
              : (1 === a ? 4 === n : n >= 4) && d("bomb", t, { cls: s, as: e });
      };
    if (i.length) {
      if (1 === i.length) {
        const t = i[0];
        t >= 13
          ? r || (1 !== n && (2 !== n || 2 !== a)) || c(t, "hard", [])
          : c(t, r ? "soft" : "hard", Array(r).fill(t));
      }
    } else c(e, "pure", Array(r).fill(e));
    (r || 1 !== a || 2 !== n || 1 !== o[13] || 1 !== o[14] || d("rocket", 99),
      r || 2 !== a || 4 !== n || 2 !== o[13] || 2 !== o[14] || d("rocket", 99));
    const p = o[13] + o[14];
    if (i.length && !p && !o[12]) {
      const t = i[0],
        s = i[i.length - 1],
        e = (e, a, l) => {
          if (n % e || n / e < a || i.some((t) => o[t] > e)) return;
          const r = n / e;
          for (let a = 11; a >= r - 1; a--) {
            const n = a - r + 1;
            if (t < n || s > a) continue;
            const i = [];
            for (let t = a; t >= n; t--)
              for (let s = o[t]; s < e; s++) i.push(t);
            d(l, a, { as: i });
          }
        };
      (e(1, 5, "st"), e(2, 3, "ps"));
    }
    const f = (t, s, a) => {
      const n = {};
      t.forEach((t) => (n[t] = (n[t] || 0) + 1));
      const l = [];
      for (const t in n)
        if (n[t] % 2) {
          if (+t >= 13) return !1;
          l.push(+t);
        }
      if (l.length > s || (s - l.length) % 2) return !1;
      l.sort(T).forEach((t) => a.push(t));
      for (let t = l.length; t < s; t++) a.push(e);
      return !0;
    };
    if (i.length)
      for (let t = Math.floor(n / 3); t >= 1; t--) {
        const s = n === 3 * t ? 0 : n === 4 * t ? 1 : n === 5 * t ? 2 : -1;
        if (!(s < 0 || (1 === t && 0 === s)))
          for (let a = 1 === t ? 12 : 11; a >= t - 1; a--) {
            const l = a - t + 1,
              i = [];
            let c = 0,
              p = !0,
              u = !1;
            for (let t = a; t >= l; t--) {
              (o[t] > 3 && (p = !1), o[t] && (u = !0));
              for (let s = o[t]; s < 3; s++) (c++, i.push(t));
            }
            if (!p || c > r || (!u && (1 !== t || a !== e))) continue;
            const h = r - c,
              A = [];
            for (let t = 0; t < 15; t++)
              if (t < l || t > a) for (let s = 0; s < o[t]; s++) A.push(t);
            if (A.length + h === n - 3 * t)
              if (0 === s) d("pl0", a, { m: t, as: i });
              else if (1 === s) {
                for (let t = 0; t < h; t++) i.push(e);
                d(1 === t ? "t1" : "pl1", a, { m: t, as: i });
              } else
                f(A, h, i) && d(1 === t ? "t2" : "pl2", a, { m: t, as: i });
          }
      }
    if (i.length && (6 === n || 8 === n))
      for (let t = 12; t >= 0; t--) {
        if (o[t] > 4 || (!o[t] && t !== e)) continue;
        const s = 4 - o[t];
        if (s > r) continue;
        const a = Array(s).fill(t),
          l = r - s,
          i = [];
        for (let s = 0; s < 15; s++)
          if (s !== t) for (let t = 0; t < o[s]; t++) i.push(s);
        if (i.length + l === n - 4)
          if (6 === n) {
            for (let t = 0; t < l; t++) a.push(e);
            d("f2", t, { as: a });
          } else f(i, l, a) && d("f4", t, { as: a });
      }
    return l;
  }
  function tt(t, s, e = 1) {
    if (!s) return !0;
    if ("rocket" === t.t) return "rocket" !== s.t;
    if ("rocket" === s.t) return !1;
    if ("bomb" === t.t) {
      if ("bomb" !== s.t) return !0;
      if (2 === e && t.n !== s.n) return t.n > s.n;
      const a = L[t.cls || "hard"],
        n = L[s.cls || "hard"];
      return a !== n ? a > n : t.r > s.r;
    }
    return t.t === s.t && t.n === s.n && t.r > s.r;
  }
  function st(t, s, e = {}) {
    const a = e.dk || 1,
      n = { lz: void 0 === e.lz ? -1 : e.lz, dk: a },
      l = e.wild ? n.lz : -1,
      o = {},
      r = [];
    t.forEach((t) => {
      const s = S(t);
      s === l ? r.push(t) : (o[s] = o[s] || []).push(t);
    });
    const i = (t) => (o[t] ? o[t].length : 0),
      d = r.length,
      c = [],
      p = [],
      f = [],
      u = [],
      h = {},
      A = Object.keys(o)
        .map(Number)
        .sort((t, s) => t - s),
      v = (t, e) => {
        if (!t) return;
        const l = t
          .slice()
          .sort((t, s) => t - s)
          .join();
        if (h[l]) return;
        const o = _(t, n).find((t) => tt(t, s, a));
        o &&
          ((h[l] = 1),
          (t.t = o),
          ("rocket" === o.t ? u : "bomb" === o.t ? f : e ? p : c).push(t));
      },
      m = (t) => {
        let s = 0;
        const e = [];
        for (const [a, n] of t) {
          const t = Math.min(n, i(a));
          if (t < n && (a >= 13 || a > 12)) return null;
          t && e.push(...o[a].slice(0, t));
          for (let a = t; a < n; a++) {
            if (s >= d) return null;
            e.push(r[s++]);
          }
        }
        return { cards: e, wi: s };
      },
      b = (t) =>
        A.filter((s) => !t.includes(s)).sort(
          (t, s) => (i(t) >= 4) - (i(s) >= 4) || i(t) - i(s) || t - s,
        ),
      g = (t, s, e) => {
        const a = [];
        for (const e of b(t)) for (const t of o[e]) a.length < s && a.push(t);
        for (; a.length < s && e < d;) a.push(r[e++]);
        return a.length === s ? a : null;
      },
      y = (t, s, e) => {
        const a = [],
          n = [];
        for (const e of b(t)) {
          if (a.length >= 2 * s) break;
          i(e) >= 2 ? a.push(o[e][0], o[e][1]) : e <= 12 && n.push(e);
        }
        for (const t of n) {
          if (a.length >= 2 * s || e >= d) break;
          a.push(o[t][0], r[e++]);
        }
        for (; a.length < 2 * s && e + 1 < d;) a.push(r[e++], r[e++]);
        return a.length === 2 * s ? a : null;
      };
    if (s && "bomb" !== s.t && "rocket" !== s.t) {
      const t = s;
      if (
        ("single" === t.t &&
          (b([])
            .filter((s) => s > t.r)
            .sort((t, s) => (i(t) >= 4) - (i(s) >= 4) || i(t) - i(s) || t - s)
            .forEach((t) => v([o[t][0]], 0)),
          d && l > t.r && v([r[0]], 0)),
        "pair" === t.t)
      ) {
        for (let s = t.r + 1; s <= 14; s++)
          i(s) >= 2
            ? v(o[s].slice(0, 2), 0)
            : 1 === i(s) && d && s <= 12 && v([o[s][0], r[0]], 1);
        d >= 2 && l > t.r && v(r.slice(0, 2), 0);
      }
      if (
        "triple" === t.t ||
        "t1" === t.t ||
        "t2" === t.t ||
        "f2" === t.t ||
        "f4" === t.t
      ) {
        const s = "f" === t.t[0] ? 4 : 3;
        for (let e = t.r + 1; e <= 12; e++) {
          if (!i(e) && e !== l) continue;
          const a = m([[e, s]]);
          if (!a) continue;
          const n =
            "triple" === t.t
              ? []
              : "t1" === t.t
                ? g([e], 1, a.wi)
                : "t2" === t.t
                  ? y([e], 1, a.wi)
                  : "f2" === t.t
                    ? g([e], 2, a.wi)
                    : y([e], 2, a.wi);
          n &&
            v(
              a.cards.concat(n),
              a.cards.concat(n).filter((t) => r.includes(t)).length,
            );
        }
      }
      if ("st" === t.t || "ps" === t.t || t.t.startsWith("pl")) {
        const s = "st" === t.t ? 1 : "ps" === t.t ? 2 : 3,
          e = "st" === t.t ? t.n : "ps" === t.t ? t.n / 2 : t.m;
        for (let a = t.r + 1; a <= 11; a++) {
          const n = [];
          for (let t = a - e + 1; t <= a; t++) n.push(t);
          if (n[0] < 0) continue;
          const l = m(n.map((t) => [t, s]));
          if (!l) continue;
          let o = l.cards;
          if ("pl1" === t.t) {
            const t = g(n, e, l.wi);
            if (!t) continue;
            o = o.concat(t);
          }
          if ("pl2" === t.t) {
            const t = y(n, e, l.wi);
            if (!t) continue;
            o = o.concat(t);
          }
          v(o, o.filter((t) => r.includes(t)).length);
        }
      }
    }
    if (!s || "rocket" !== s.t) {
      for (let t = 0; t <= 12; t++) {
        const s = i(t);
        if (1 === a)
          4 === s
            ? v(o[t].slice(), 0)
            : s >= 1 && s + d >= 4 && v(o[t].concat(r.slice(0, 4 - s)), 4 - s);
        else
          for (let e = 4; e <= s + d; e++)
            e <= s
              ? v(o[t].slice(0, e), 0)
              : s >= 1 && v(o[t].concat(r.slice(0, e - s)), e - s);
      }
      if (d >= 4)
        for (let t = 4; t <= (1 === a ? 4 : d); t++) v(r.slice(0, t), 0);
    }
    return (
      s &&
        (1 === a && i(13) && i(14) && v([o[13][0], o[14][0]], 0),
        2 === a && 2 === i(13) && 2 === i(14) && v(o[13].concat(o[14]), 0)),
      f.sort((t, s) => (tt(t.t, s.t, a) ? 1 : tt(s.t, t.t, a) ? -1 : 0)),
      c.concat(p, f, u)
    );
  }
  function et(t, s = {}) {
    if (_(t, { lz: -1, dk: s.dk || 1 }).length) return t.slice();
    const e = Y(t),
      a = Object.keys(e)
        .map(Number)
        .sort((t, s) => t - s),
      n = (t) => (e[t] ? e[t].length : 0),
      l = (t) => n(t) >= 4,
      o = a.find((t) => !l(t) && t < 13);
    if (void 0 === o) {
      const t = a.find(l);
      return void 0 !== t ? e[t].slice() : [e[a[0]][0]];
    }
    if (1 === n(o)) {
      let t = o;
      for (; t + 1 <= 11 && n(t + 1) >= 1 && !l(t + 1);) t++;
      if (t - o + 1 >= 5) {
        const s = [];
        for (let a = o; a <= t; a++) s.push(e[a][0]);
        return s;
      }
      return [e[o][0]];
    }
    if (2 === n(o)) {
      let t = o;
      for (; t + 1 <= 11 && 2 === n(t + 1);) t++;
      if (t - o + 1 >= 3) {
        const s = [];
        for (let a = o; a <= t; a++) s.push(...e[a]);
        return s;
      }
      return e[o].slice();
    }
    const r = a.filter((t) => t !== o && !l(t)),
      i = r.find((t) => 1 === n(t)),
      d = r.find((t) => 2 === n(t));
    return void 0 !== i && i < 11
      ? e[o].concat([e[i][0]])
      : void 0 !== d && d < 10
        ? e[o].concat(e[d])
        : e[o].slice();
  }
  const at = { pure: "纯癞子炸", hard: "硬炸", soft: "软炸" };
  function nt(t) {
    return "bomb" === t.t
      ? t.cls && "hard" !== t.cls
        ? at[t.cls]
        : t.n > 4
          ? t.n + " 张炸弹"
          : "炸弹"
      : {
          single: "单张",
          pair: "对子",
          triple: "三张",
          t1: "三带一",
          t2: "三带一对",
          st: "顺子",
          ps: "连对",
          pl0: "飞机",
          pl1: "飞机带单",
          pl2: "飞机带对",
          f2: "四带二",
          f4: "四带两对",
          rocket: "王炸",
        }[t.t];
  }
  x.ddz = {
    opt: (t) => ({ lz: void 0 === t.lz ? -1 : t.lz, dk: t.dk || 1 }),
    start(t) {
      const s = t.rules.players,
        n = 4 === s ? 2 : 1,
        l = 2 === n ? 25 : 17,
        o = 2 === n ? 8 : 3,
        r = [];
      let i,
        d = !1;
      if (
        t.rules.noShuffle &&
        3 === s &&
        t.prevDeck &&
        54 === t.prevDeck.length
      ) {
        const a = 1 + e(53);
        ((i = t.prevDeck.slice(a).concat(t.prevDeck.slice(0, a))), (d = !0));
        for (let t = 0; t < s; t++) r.push([]);
        let n = 0;
        ([6, 6, 5].forEach((t) => {
          for (let e = 0; e < s; e++)
            (r[e].push(...i.slice(n, n + t)), (n += t));
        }),
          (i = i.slice(n)));
      } else {
        i = a([...Array(54 * n).keys()]);
        for (let t = 0; t < s; t++) r.push(i.splice(0, l));
      }
      const c = t.g && t.g.redeal ? t.g : null;
      ((t.g = {
        ph: "bid",
        dk: n,
        lz: -1,
        kept: d,
        hands: r.map((t) => $(t)),
        bottom: $(i.slice(0, o)),
        bids: Array(s).fill(null),
        first: (t.round - 1) % s,
        turn: (t.round - 1) % s,
        best: 0,
        bestSeat: -1,
        mul: 1,
        lord: -1,
        last: null,
        lastSeat: -1,
        plays: Array(s).fill(null),
        cnt: Array(s).fill(0),
        dbl: Array(s).fill(1),
        dblDone: Array(s).fill(!1),
        sel: [],
        hint: 0,
        redeal: c ? c.redeal : 0,
        out: [],
        bombs: [],
        eff: {},
      }),
        this.step(t));
    },
    step(t) {
      const s = t.g,
        a = t.seats[s.turn].me && !t.auto;
      (Dt(),
        "bid" === s.ph
          ? a
            ? Ht(10, () => Jt.bid({ v: 0 }))
            : d(() => this.bid(t, s.turn, this.botBid(s, s.turn)), 800)
          : "play" === s.ph &&
            (a
              ? Ht(20, () => this.autoPlay(t, s.turn))
              : d(
                  () => this.autoPlay(t, s.turn),
                  t.seats[s.turn].me ? 700 : 900 + e(500),
                )));
    },
    botBid(t, s) {
      const e = t.hands[s];
      let a = 0;
      e.forEach((t) => {
        const s = S(t);
        a += 14 === s ? 4 : 13 === s ? 3 : 12 === s ? 2 : 11 === s ? 1 : 0;
      });
      const n = Y(e);
      a += 3 * Object.values(n).filter((t) => t.length >= 4).length;
      const l = 2 === t.dk ? 1.5 : 1,
        o = a >= 10 * l ? 3 : a >= 7 * l ? 2 : a >= 5 * l ? 1 : 0;
      return o > t.best ? o : 0;
    },
    bid(t, s, a) {
      const n = t.g,
        l = n.hands.length;
      if ("bid" !== n.ph || n.turn !== s) return;
      ((A = null),
        (n.bids[s] = a),
        a > n.best && ((n.best = a), (n.bestSeat = s)));
      const o = n.bids.every((t) => null !== t);
      if (3 === a || o) {
        if (n.bestSeat < 0) {
          if (!(n.redeal >= 2))
            return (
              n.redeal++,
              Ut("无人叫地主，重新发牌"),
              d(() => this.start(t), 900),
              void Dt()
            );
          ((n.best = 1), (n.bestSeat = n.first));
        }
        return (
          (n.lord = n.bestSeat),
          (n.hands[n.lord] = n.hands[n.lord].concat(n.bottom)),
          (n.redeal = 0),
          "laizi" === t.tpl && (n.lz = e(13)),
          (n.hands = n.hands.map((t) => $(t, n.lz))),
          t.rules.double
            ? ((n.ph = "double"),
              Dt(),
              t.seats.forEach((s, a) => {
                (s.me && !t.auto) ||
                  d(() => this.dbl(t, a, !s.me && 0 === e(4)), 600 + 200 * a);
              }),
              void (t.auto || Ht(10, () => Jt.dbl({ v: 0 }))))
            : ((n.ph = "play"), (n.turn = n.lord), void this.step(t))
        );
      }
      ((n.turn = (s + 1) % l), this.step(t));
    },
    dbl(t, s, e) {
      const a = t.g;
      "double" !== a.ph ||
        a.dblDone[s] ||
        ((a.dblDone[s] = !0),
        (a.dbl[s] = e ? 2 : 1),
        a.dblDone.every(Boolean)
          ? ((A = null), (a.ph = "play"), (a.turn = a.lord), this.step(t))
          : Dt());
    },
    team: (t, s, e) => (s === t.lord) == (e === t.lord),
    autoPlay(t, s) {
      const e = t.g;
      if ("play" !== e.ph || e.turn !== s) return;
      const a = e.hands[s],
        n = { lz: e.lz, dk: e.dk, wild: !1 };
      if (!e.last) {
        const l = et(a, n);
        return this.play(
          t,
          s,
          l,
          (function (t, s) {
            return _(t, s)[0] || null;
          })(l, { lz: -1, dk: e.dk }),
        );
      }
      const l = st(a, e.last, n);
      if (!l.length) return this.play(t, s, null);
      const o = l[0],
        r = o.t,
        i = "bomb" === r.t || "rocket" === r.t;
      if (this.team(e, s, e.lastSeat)) {
        if (
          (i || e.last.r >= 8 || e.hands[e.lastSeat].length <= 2) &&
          (a.length !== o.length || i)
        )
          return this.play(t, s, null);
      } else if (
        i &&
        !(e.hands[e.lastSeat].length <= 5 || a.length <= o.length + 3)
      )
        return this.play(t, s, null);
      this.play(
        t,
        s,
        o,
        _(o, { lz: -1, dk: e.dk }).find((t) => tt(t, e.last, e.dk)) || r,
      );
    },
    options(t, s) {
      const e = t.g;
      return _(s, this.opt(e)).filter((t) => tt(t, e.last, e.dk));
    },
    play(t, s, e, a) {
      const n = t.g,
        l = n.hands.length;
      if ("play" !== n.ph || n.turn !== s) return !1;
      if (((A = null), e)) {
        const l = this.options(t, e);
        if (!l.length) return !1;
        const o = (a && l.find((t) => t.t === a.t && t.r === a.r)) || l[0],
          r = n.lz >= 0;
        if (r && o.as) {
          const t = e.filter((t) => S(t) === n.lz);
          o.as.forEach((s, e) => {
            void 0 !== t[e] && s !== n.lz && (n.eff[t[e]] = s);
          });
        }
        const i = (t) => (void 0 !== n.eff[t] ? n.eff[t] : S(t));
        if (
          ((n.hands[s] = n.hands[s].filter((t) => !e.includes(t))),
          (n.plays[s] = e.slice().sort((t, s) => i(s) - i(t) || M(t, s))),
          (n.last = o),
          (n.lastSeat = s),
          n.cnt[s]++,
          n.out.push(...e),
          ("bomb" !== o.t && "rocket" !== o.t) ||
            ((n.mul *= !r || ("rocket" !== o.t && "soft" === o.cls) ? 2 : 4),
            n.bombs.push(
              "rocket" === o.t
                ? 2 === n.dk
                  ? "天王炸"
                  : "王炸"
                : r
                  ? at[o.cls || "hard"]
                  : "炸弹",
            ),
            0 === s && (n.myBombs = (n.myBombs || 0) + 1)),
          !n.hands[s].length)
        )
          return ((n.sel = []), this.finish(t, s), !0);
      } else {
        if (!n.last) return !1;
        n.plays[s] = "pass";
      }
      return (
        (n.sel = []),
        (n.hint = 0),
        (n.turn = (s + 1) % l),
        n.turn === n.lastSeat
          ? ((n.last = null),
            (n.plays = n.plays.map((t, s) => (s === n.lastSeat ? t : null))),
            d(() => {
              t.g !== n ||
                n.last ||
                "play" !== n.ph ||
                ((n.plays[n.lastSeat] = null), Dt());
            }, 600))
          : (n.plays[n.turn] = null),
        this.step(t),
        !0
      );
    },
    finish(t, s) {
      const e = t.g,
        a = e.hands.length,
        n = t.rules,
        l = s === e.lord;
      ((e.ph = "over"), (t.prevDeck = e.out.concat(...e.hands)));
      let o = "";
      n.spring &&
        (l && e.cnt.every((t, s) => s === e.lord || 0 === t) && (o = "春天"),
        l || 1 !== e.cnt[e.lord] || (o = "反春"));
      const r = e.mul * (o ? 2 : 1),
        i = Array(a).fill(0),
        c = [];
      for (let t = 0; t < a; t++) {
        if (t === e.lord) continue;
        let s = e.best * r * e.dbl[e.lord] * e.dbl[t];
        const a = n.cap && s > n.cap;
        a && (s = n.cap);
        const o = n.base * s;
        ((i[t] = l ? -o : o),
          (i[e.lord] += l ? o : -o),
          (c[t] = {
            calc: `${n.base} × ${e.best} × ${r}${e.dbl[e.lord] * e.dbl[t] > 1 ? " × " + e.dbl[e.lord] * e.dbl[t] + "（加倍）" : ""}${a ? "，封顶 " + n.cap + " 倍" : ""}`,
            desc: `结算 ×${s}${a ? "（封顶）" : ""}${e.dbl[t] > 1 ? " · 加倍" : ""}`,
          }));
      }
      c[e.lord] = {
        desc: `叫 ${e.best} 分 · 公共倍数 ×${r}${e.dbl[e.lord] > 1 ? " · 加倍" : ""}`,
        calc: "地主",
      };
      const p = {};
      e.bombs.forEach((t) => (p[t] = (p[t] || 0) + 1));
      const f = Object.keys(p)
        .map((t) => t + (p[t] > 1 ? " ×" + p[t] : ""))
        .join("、");
      (0 === e.lord
        ? (y(t, "lord"), l && y(t, "lordWin"))
        : (y(t, "farm"), l || y(t, "farmWin")),
        o && y(t, "spring"),
        y(t, "bombs", e.myBombs || 0),
        w(t, "maxMul", r),
        d(
          () =>
            B({
              title: l ? "地主胜" : "农民胜",
              win: i[0] > 0,
              delta: i,
              rows: c,
              left: e.hands,
              lz: e.lz,
              detail: [
                ["底分", n.base],
                ["叫分", e.best],
                [
                  `公共倍数${f ? "（" + f + "）" : ""}${o ? "（" + o + "）" : ""}`,
                  "×" + r,
                ],
                [
                  n.cap ? `封顶 ${n.cap} 倍` : "不封顶",
                  c.some((t) => t && /封顶/.test(t.calc)) ? "已触顶" : "未触顶",
                ],
              ],
            }),
          900,
        ),
        Dt());
    },
  };
  const lt = ["一", "二", "三", "四", "五", "六", "七", "八", "九"],
    ot = ["東", "南", "西", "北", "中", "發", "白"],
    rt = ["万", "筒", "条"],
    it = (t) => (t < 27 ? lt[t % 9] + rt[(t / 9) | 0] : ot[t - 27]),
    dt = (t) => (t < 27 ? (t / 9) | 0 : 3);
  function ct(t) {
    const s = Array(34).fill(0);
    return (t.forEach((t) => s[t]++), s);
  }
  const pt = [0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33];
  function ft(t, s, e) {
    const a = t.findIndex((t) => t > 0);
    if (a < 0) return e === 3 * s;
    if (0 === s) return !1;
    const n = Math.min(t[a], 3);
    if (3 - n <= e) {
      t[a] -= n;
      const l = ft(t, s - 1, e - (3 - n));
      if (((t[a] += n), l)) return !0;
    }
    if (a < 27)
      for (let n = a; n >= a - 2; n--) {
        if (n < 0 || ((n / 9) | 0) != ((a / 9) | 0) || n % 9 > 6) continue;
        const l = [];
        let o = 0;
        for (let s = n; s < n + 3; s++) t[s] > 0 ? l.push(s) : o++;
        if (o > e) continue;
        l.forEach((s) => t[s]--);
        const r = ft(t, s - 1, e - o);
        if ((l.forEach((s) => t[s]++), r)) return !0;
      }
    return !1;
  }
  function ut(t, s, e) {
    const a = void 0 === e.wild ? -1 : e.wild;
    if (e.sc && e.void >= 0 && t.some((t) => dt(t) === e.void)) return null;
    const n = 4 - s.length;
    if (t.length !== 3 * n + 2) return null;
    const l = t.filter((t) => t !== a),
      o = t.length - l.length,
      r = ct(l),
      i = l.concat(
        s.flatMap((t, s) => (e.kg && e.kg[s] ? [t, t, t, t] : [t, t, t])),
      ),
      d = new Set(i.map(dt)),
      c = 1 === d.size && !d.has(3),
      p = 1 === d.size && d.has(3);
    let f = null;
    if (!s.length && (e.sc || e.qidui)) {
      const t = r.filter((t) => t % 2).length;
      t <= o && (o - t) % 2 == 0 && (f = "七对");
    }
    if (!(f || e.sc || s.length || l.some((t) => !pt.includes(t)))) {
      const t = pt.filter((t) => !r[t]).length;
      pt.reduce((t, s) => t + Math.max(0, r[s] - 1), 0) <= 1 &&
        t <= o &&
        (f = "十三幺");
    }
    if (!f) {
      let t = !1,
        s = !1;
      const a = (t) => {
        let s = t < 0 ? 2 : 0;
        for (let e = 0; e < 34; e++) {
          const a = r[e];
          a &&
            (s += e === t ? (a <= 2 ? 2 - a : 5 - a) : a <= 3 ? 3 - a : 6 - a);
        }
        return s;
      };
      for (let s = -1; s < 34 && !t; s++) {
        if (s >= 0 && !r[s]) continue;
        const e = a(s);
        e <= o && (o - e) % 3 == 0 && (t = !0);
      }
      if (!t) {
        for (let t = 0; t < 34 && !s; t++)
          r[t] &&
            (r[t] >= 2 && ((r[t] -= 2), (s = ft(r, n, o)), (r[t] += 2)),
            !s && o >= 1 && (r[t]--, (s = ft(r, n, o - 1)), r[t]++));
        !s && o >= 2 && (s = ft(r, n, o - 2));
      }
      t ? (f = e.sc ? "对对胡" : "碰碰胡") : s && (f = "平胡");
    }
    return f
      ? { type: f, qing: c, zi: p, gen: ct(i).filter((t) => 4 === t).length }
      : null;
  }
  function ht(t, s, e = 0) {
    const a = t.filter((t) => dt(t) === s);
    if (a.length) return a[a.length - 1];
    const n = ct(t);
    let l = t[0],
      o = 1e9;
    return (
      [...new Set(t)].forEach((t) => {
        n[t]--;
        const s = (function (t, s) {
          const e = 4 - s;
          let a = 9;
          const n = (s, l, o, r) => {
            for (; s < 34 && 0 === t[s];) s++;
            if (s >= 34) {
              const t = 2 * (e - l) - Math.min(o, e - l) - (r ? 1 : 0);
              return void (t < a && (a = t));
            }
            (l < e &&
              (t[s] >= 3 && ((t[s] -= 3), n(s, l + 1, o, r), (t[s] += 3)),
              s < 27 &&
                s % 9 <= 6 &&
                t[s + 1] &&
                t[s + 2] &&
                (t[s]--,
                t[s + 1]--,
                t[s + 2]--,
                n(s, l + 1, o, r),
                t[s]++,
                t[s + 1]++,
                t[s + 2]++)),
              t[s] >= 2 &&
                ((t[s] -= 2),
                r || n(s, l, o, !0),
                l + o < e && n(s, l, o + 1, r),
                (t[s] += 2)),
              s < 27 &&
                l + o < e &&
                (s % 9 <= 7 &&
                  t[s + 1] &&
                  (t[s]--, t[s + 1]--, n(s, l, o + 1, r), t[s]++, t[s + 1]++),
                s % 9 <= 6 &&
                  t[s + 2] &&
                  (t[s]--, t[s + 2]--, n(s, l, o + 1, r), t[s]++, t[s + 2]++)));
            const i = t[s];
            ((t[s] = 0), n(s + 1, l, o, r), (t[s] = i));
          };
          return (n(0, 0, 0, !1), a);
        })(n, e);
        n[t]++;
        let a = 5 * (n[t] - 1);
        if (t < 27) {
          const s = t % 9;
          (s > 0 && (a += 2 * n[t - 1]),
            s < 8 && (a += 2 * n[t + 1]),
            s > 1 && (a += n[t - 2]),
            s < 7 && (a += n[t + 2]),
            (0 !== s && 8 !== s) || (a -= 0.5));
        } else a -= 0.6;
        ((a = 100 * s + a + 0.3 * Math.random()), a < o && ((o = a), (l = t)));
      }),
      l
    );
  }
  x.mj = {
    start(t) {
      const s = t.rules,
        e = s.players,
        n = "sc" === t.tpl,
        l = [];
      for (let t = 0; t < (n ? 27 : 34); t++) l.push(t, t, t, t);
      a(l);
      const o =
          n || "none" === s.horse ? 0 : "allin" === s.horse ? 1 : s.horseN,
        r = o ? l.splice(0, o) : [],
        i = [],
        d = !n && s.zhong ? 31 : -1;
      for (let t = 0; t < e; t++) i.push(l.splice(0, 13));
      const c = (t.g = {
        ph: "play",
        sc: n,
        wild: d,
        wall: l,
        horses: r,
        hands: i,
        melds: i.map(() => []),
        mk: i.map(() => []),
        river: i.map(() => []),
        dealer: t.dealer % e,
        turn: t.dealer % e,
        drawn: null,
        void: Array(e).fill(-1),
        won: Array(e).fill(!1),
        order: [],
        delta: Array(e).fill(0),
        notes: i.map(() => []),
        sel: null,
        ask: null,
        last: null,
        hit: null,
        need: -1,
        gangs: [],
        passHu: Array(e).fill(!1),
        passPong: Array(e).fill(-1),
        afterKong: !1,
        calc: [],
        swap: null,
        firstHu: null,
      });
      if ((i.forEach((t) => this.sort(c, t)), n && s.swap3)) {
        ((c.ph = "swap"),
          (c.swap = {
            pick: Array(e).fill(null),
            sel: [],
            dir: "",
            got: null,
          }));
        for (let t = 1; t < e; t++) c.swap.pick[t] = this.autoSwap(i[t]);
        return t.auto
          ? this.swapPick(t, 0, this.autoSwap(i[0]))
          : (Dt(), void Ht(15, () => this.swapPick(t, 0, this.autoSwap(i[0]))));
      }
      if (n) return this.toVoid(t);
      this.draw(t, c.turn);
    },
    sort(t, s) {
      const e = t.wild;
      return (s.sort((t, s) => (t === e ? -1 : t) - (s === e ? -1 : s)), s);
    },
    autoSwap(t) {
      const s = [0, 1, 2].map((s) =>
          t.filter((t) => dt(t) === s).sort((t, s) => t - s),
        ),
        e = [0, 1, 2]
          .filter((t) => s[t].length >= 3)
          .sort((t, e) => s[t].length - s[e].length || t - e);
      return s[e[0]].slice(0, 3);
    },
    swapPick(t, s, a) {
      const n = t.g,
        l = n.hands.length,
        o = n.swap;
      if ("swap" !== n.ph || o.pick[s]) return;
      if (
        ((o.pick[s] = a.slice()), 0 === s && (A = null), !o.pick.every(Boolean))
      )
        return Dt();
      const r =
          4 === l ? ["cw", "ccw", "opp"] : 3 === l ? ["cw", "ccw"] : ["opp"],
        i = r[e(r.length)],
        c = (t) =>
          "ccw" === i
            ? (t + 1) % l
            : "cw" === i
              ? (t + l - 1) % l
              : (t + (4 === l ? 2 : 1)) % l;
      ((o.dir = {
        cw: "顺时针",
        ccw: "逆时针",
        opp: 2 === l ? "两人互换" : "对家互换",
      }[i]),
        (o.got = Array(l).fill(null)));
      for (let t = 0; t < l; t++)
        o.pick[t].forEach((s) => n.hands[t].splice(n.hands[t].indexOf(s), 1));
      for (let t = 0; t < l; t++)
        ((o.got[c(t)] = o.pick[t].slice()), n.hands[c(t)].push(...o.pick[t]));
      (n.hands.forEach((t) => this.sort(n, t)),
        (n.ph = "swapped"),
        Ut(`换三张：${o.dir}`),
        Dt(),
        d(() => {
          t.g === n && this.toVoid(t);
        }, 1600));
    },
    toVoid(t) {
      const s = t.g,
        e = s.hands.length;
      s.ph = "void";
      for (let t = 1; t < e; t++) s.void[t] = this.leastSuit(s.hands[t]);
      if (t.auto)
        return (
          (s.void[0] = this.leastSuit(s.hands[0])),
          (s.ph = "play"),
          this.draw(t, s.turn)
        );
      (Dt(), Ht(15, () => Jt.void({ v: this.leastSuit(s.hands[0]) })));
    },
    leastSuit(t) {
      const s = [0, 0, 0];
      return (t.forEach((t) => s[dt(t)]++), s.indexOf(Math.min(...s)));
    },
    opt(t, s) {
      const e = t.g;
      return {
        sc: e.sc,
        void: e.void[s],
        qidui: t.rules.qidui,
        wild: void 0 === e.wild ? -1 : e.wild,
        kg: (e.mk || [])[s] ? e.mk[s].map((t) => "p" !== t) : null,
      };
    },
    alive(t, s) {
      const e = t.hands.length;
      for (let a = 1; a <= e; a++) {
        const n = (s + a) % e;
        if (!t.won[n]) return n;
      }
      return s;
    },
    live: (t, s) =>
      t.hands.map((t, s) => s).filter((e) => !(e === s || (t.sc && t.won[e]))),
    selfGangs(t, s) {
      const e = t.g,
        a = [];
      if (!e.wall.length) return a;
      const n = ct(e.hands[s]);
      for (let t = 0; t < 34; t++)
        t === e.wild ||
          (e.sc && dt(t) === e.void[s]) ||
          (4 === n[t]
            ? a.push({ k: t, type: "a" })
            : n[t] >= 1 &&
              e.melds[s].some((a, n) => a === t && "p" === e.mk[s][n]) &&
              a.push({ k: t, type: "b" }));
      return a;
    },
    draw(t, s, a) {
      const n = t.g;
      if ("play" !== n.ph) return;
      if (!n.wall.length) return this.finish(t, "流局");
      const l = a ? n.wall.shift() : n.wall.pop();
      (n.hands[s].push(l),
        (n.drawn = l),
        (n.turn = s),
        (n.need = s),
        (n.sel = null),
        (n.ask = null),
        (n.afterKong = !!a),
        (n.passHu[s] = !1),
        (n.passPong[s] = -1));
      const o = ut(n.hands[s], n.melds[s], this.opt(t, s)),
        r = this.selfGangs(t, s);
      0 !== s || t.auto
        ? (Dt(),
          d(
            () => {
              t.g === n &&
                n.turn === s &&
                "play" === n.ph &&
                (o
                  ? this.hu(t, [s], -1, null)
                  : r.length && e(10) < 8
                    ? this.kong(t, s, r[0].k, r[0].type)
                    : this.discard(t, s, this.pick(t, s)));
            },
            0 === s ? 450 : 420 + e(260),
          ))
        : ((o || r.length) && (n.ask = { hu: !!o, self: !0, gang: r }),
          Dt(),
          Ht(t.rules.secs || 15, () => {
            n.ask && n.ask.hu
              ? Jt.mjHu()
              : this.discard(t, 0, this.pick(t, 0, !0));
          }));
    },
    pick(t, s, e) {
      const a = t.g,
        n = a.hands[s],
        l = n.filter((t) => t !== a.wild);
      return l.length
        ? a.sc && n.some((t) => dt(t) === a.void[s])
          ? ht(l, a.void[s])
          : e && null !== a.drawn && a.drawn !== a.wild && 0 === s && !t.auto
            ? a.drawn
            : ht(l, a.void[s], a.melds[s].length)
        : n[0];
    },
    afterPong(t, s) {
      const e = t.g;
      ((e.turn = s),
        (e.need = s),
        (e.drawn = null),
        (e.sel = null),
        (e.ask = null));
      const a = 0 === s && !t.auto;
      (Dt(),
        a
          ? Ht(t.rules.secs || 15, () => this.discard(t, 0, this.pick(t, 0)))
          : d(() => {
              t.g === e && e.turn === s && this.discard(t, s, this.pick(t, s));
            }, 500));
    },
    gangPay(t, s, e, a, n) {
      const l = t.g,
        o = t.rules.base,
        r = { z: "直杠", b: "补杠", a: "暗杠" }[e],
        i =
          "z" === e
            ? [[a, o * (l.sc ? 2 : 3)]]
            : this.live(l, s).map((t) => [t, o * ("a" === e ? 2 : 1)]);
      let d = 0;
      (i.forEach(([t, a]) => {
        ((l.delta[t] -= a),
          (l.delta[s] += a),
          (d += a),
          l.notes[t].push("z" === e ? "点杠" : "被杠"));
      }),
        l.notes[s].push(r),
        l.gangs.push({ seat: s, type: e, k: n, pays: i }),
        0 === s && y(t, "gang"),
        l.calc.push([
          `${t.seats[s].name} ${r}${it(n)}`,
          "z" === e
            ? `${t.seats[a].name}付 ${i[0][1]}`
            : `${i.length} 家各付 ${i.length ? i[0][1] : 0}，共 +${d}`,
        ]));
    },
    kong(t, s, e, a) {
      const n = t.g,
        l = n.hands.length;
      if ("play" !== n.ph || n.turn !== s || n.need !== s || !n.wall.length)
        return !1;
      if (
        ((A = null), (n.ask = null), (n.sel = null), (n.need = -1), "a" === a)
      ) {
        if (n.hands[s].filter((t) => t === e).length < 4) return !1;
        for (let t = 0; t < 4; t++) n.hands[s].splice(n.hands[s].indexOf(e), 1);
        (n.melds[s].push(e), n.mk[s].push("a"));
      } else {
        const a = n.melds[s].findIndex((t, a) => t === e && "p" === n.mk[s][a]),
          o = n.hands[s].indexOf(e);
        if (a < 0 || o < 0) return !1;
        if ((n.hands[s].splice(o, 1), n.sc)) {
          const a = [];
          for (let o = 1; o < l; o++) {
            const r = (s + o) % l;
            n.won[r] ||
              n.passHu[r] ||
              !ut(n.hands[r].concat([e]), n.melds[r], this.opt(t, r)) ||
              a.push(r);
          }
          if (a.length) {
            const l = t.rules.multi ? a : a.slice(0, 1);
            return (
              (n.last = { seat: s, k: e, rob: !0 }),
              (n.drawn = null),
              this.sort(n, n.hands[s]),
              l.includes(0) && !t.auto
                ? ((n.ask = {
                    hu: !0,
                    pending: !0,
                    rons: a,
                    pongSeat: -1,
                    rob: !0,
                  }),
                  Dt(),
                  Ht(8, () => Jt.mjHu()),
                  !0)
                : (this.hu(t, l, s, e, { rob: !0 }), !0)
            );
          }
        }
        n.mk[s][a] = "b";
      }
      return (this.kongDone(t, s, e, a, -1), !0);
    },
    kongDone(t, s, e, a, n) {
      const l = t.g;
      (this.sort(l, l.hands[s]),
        (l.drawn = null),
        this.gangPay(t, s, a, n, e),
        (l.fx = { seat: s, t: "杠" }),
        Dt(),
        d(() => {
          t.g === l && "play" === l.ph && ((l.fx = null), this.draw(t, s, !0));
        }, 650));
    },
    discard(t, s, e) {
      const a = t.g,
        n = a.hands.length;
      if (
        "play" !== a.ph ||
        a.turn !== s ||
        a.need !== s ||
        (a.ask && a.ask.pending)
      )
        return !1;
      const l = a.hands[s].lastIndexOf(e);
      if (l < 0) return !1;
      if (
        a.sc &&
        dt(e) !== a.void[s] &&
        a.hands[s].some((t) => dt(t) === a.void[s])
      )
        return !1;
      ((A = null),
        (a.need = -1),
        a.hands[s].splice(l, 1),
        this.sort(a, a.hands[s]),
        a.river[s].push(e),
        (a.last = { seat: s, k: e }),
        (a.drawn = null),
        (a.sel = null),
        (a.ask = null),
        (a.afterKong = !1));
      const o = [];
      if (a.sc)
        for (let l = 1; l < n; l++) {
          const r = (s + l) % n;
          a.won[r] ||
            a.passHu[r] ||
            !ut(a.hands[r].concat([e]), a.melds[r], this.opt(t, r)) ||
            o.push(r);
        }
      const r = a.wall.length > 0 && e !== a.wild,
        i = (t) => a.hands[t].filter((t) => t === e).length,
        d = r
          ? [...Array(n).keys()].find(
              (t) =>
                t !== s &&
                !a.won[t] &&
                i(t) >= 2 &&
                dt(e) !== a.void[t] &&
                a.passPong[t] !== e,
            )
          : void 0,
        c = void 0 !== d && 3 === i(d),
        p = (t.rules.multi ? o : o.slice(0, 1)).includes(0) && !t.auto,
        f = 0 === d && !t.auto && !o.length;
      return p || f
        ? ((a.ask = {
            hu: p,
            pong: f,
            gang: f && c ? [{ k: e, type: "z" }] : [],
            pending: !0,
            rons: o,
            pongSeat: void 0 === d ? -1 : d,
          }),
          Dt(),
          Ht(8, () => (p ? Jt.mjHu() : Jt.mjPass())),
          !0)
        : (this.resolve(t, o, d, !0), !0);
    },
    resolve(t, s, a, n) {
      const l = t.g,
        o = l.last.seat,
        r = l.last.k;
      if (((l.ask = null), s.length)) {
        const e = t.rules.multi ? s : [s[0]];
        return (
          l.last.rob || l.river[o].pop(),
          this.hu(t, e, o, r, { rob: !!l.last.rob })
        );
      }
      if (l.last.rob) {
        const s = l.melds[o].findIndex((t, s) => t === r && "p" === l.mk[o][s]);
        return (
          (l.mk[o][s] = "b"),
          (l.turn = o),
          this.kongDone(t, o, r, "b", -1)
        );
      }
      if (void 0 !== a && a >= 0) {
        const s = l.hands[a].filter((t) => t === r).length,
          i = 0 === a,
          c =
            3 === s &&
            l.wall.length > 0 &&
            (i ? "kong" === n || (t.auto && e(10) < 7) : e(10) < 7),
          p = !c && (i ? "me" === n || (t.auto && e(10) < 6) : e(10) < 6);
        if (c || p) {
          l.river[o].pop();
          for (let t = 0; t < (c ? 3 : 2); t++)
            l.hands[a].splice(l.hands[a].indexOf(r), 1);
          return (
            l.melds[a].push(r),
            l.mk[a].push(c ? "z" : "p"),
            (l.passHu[a] = !1),
            (l.passPong[a] = -1),
            c
              ? ((l.turn = a), this.kongDone(t, a, r, "z", o))
              : ((l.fx = { seat: a, t: "碰" }),
                Dt(),
                d(() => {
                  t.g === l && ((l.fx = null), this.afterPong(t, a));
                }, 600))
          );
        }
        l.passPong[a] = r;
      }
      (Dt(),
        d(() => {
          t.g === l && this.draw(t, this.alive(l, o));
        }, 250));
    },
    fanOf(t, s, e, a) {
      const n = t.rules,
        l =
          { 平胡: 0, 对对胡: 1, 七对: 2 }[s.type] +
          (s.qing ? 2 : 0) +
          s.gen +
          (e && "fan" === n.zimo ? 1 : 0) +
          (a && a.flower ? 1 : 0) +
          (a && a.rob ? 1 : 0);
      return [l, Math.min(l, n.capFan)];
    },
    hu(t, s, e, a, n) {
      const l = t.g,
        o = l.hands.length,
        r = t.rules;
      A = null;
      let i = s[0];
      ((n = n || {}),
        (l.ask = null),
        (l.need = -1),
        l.firstHu || (l.firstHu = { ws: s.slice(), from: e }));
      for (const d of s) {
        const s = ut(
          e >= 0 ? l.hands[d].concat([a]) : l.hands[d],
          l.melds[d],
          this.opt(t, d),
        );
        if (!s) continue;
        const c = e < 0 && l.afterKong;
        if (
          (e >= 0 && l.hands[d].push(a),
          (l.won[d] = !0),
          l.order.push(d),
          (i = d),
          0 === d
            ? (y(t, "hu"), e < 0 && y(t, "zimo"))
            : 0 === e && y(t, "pao"),
          l.sc)
        ) {
          const [a, i] = this.fanOf(t, s, e < 0, { flower: c, rob: n.rob });
          0 === d && w(t, "maxFan", i);
          const p =
              r.base * Math.pow(2, i) +
              (e < 0 && "base" === r.zimo ? r.base : 0),
            f =
              e < 0
                ? [...Array(o).keys()].filter((t) => t !== d && !l.won[t])
                : [e];
          f.forEach((t) => {
            ((l.delta[t] -= p),
              (l.delta[d] += p),
              l.notes[t].push(e < 0 ? "被自摸" : n.rob ? "被抢杠" : "点炮"));
          });
          const u = e < 0 ? (c ? "杠上开花" : "自摸") : n.rob ? "抢杠胡" : "胡";
          (l.notes[d].push(
            `${u} ${s.qing ? "清一色 " : ""}${s.type} ${a} 番${a > i ? "（封顶 " + i + "）" : ""}`,
          ),
            (l.fx = { seat: d, t: (u.length, u) }),
            l.calc.push([
              `${t.seats[d].name} ${u}`,
              `${r.base} × 2${At(i)}${e < 0 && "base" === r.zimo ? " + " + r.base : ""} = ${p}，${e < 0 ? f.length + " 家付" : t.seats[e].name + "付"}`,
            ]));
        } else {
          const e =
            (["七对", "碰碰胡", "十三幺"].includes(s.type) || s.qing || s.zi) &&
            r.bigHu
              ? 2
              : 1;
          let a = 0,
            n = [];
          if (l.horses.length)
            if ("allin" === r.horse) {
              const t = l.horses[0];
              ((a = t < 27 ? (t % 9) + 1 : 10), (n = [!0]));
            } else {
              const t = (d - l.dealer + o) % o;
              ((n = l.horses.map(
                (s) =>
                  (s < 27 ? (s % 9) % 4 : [0, 1, 2, 3, 1, 2, 3][s - 27]) === t,
              )),
                (a = n.filter(Boolean).length));
            }
          0 === d && w(t, "maxHorse", a);
          const i = r.base * e * (1 + a);
          for (let t = 0; t < o; t++)
            t !== d &&
              ((l.delta[t] -= i), (l.delta[d] += i), l.notes[t].push("被自摸"));
          const p =
            (s.qing ? "清一色 " : s.zi ? "字一色 " : "") +
            ("平胡" === s.type ? (s.qing || s.zi ? "" : "普通胡") : s.type);
          (l.notes[d].push(
            `${c ? "杠上开花" : "自摸"} ${p.trim()}${l.horses.length ? " · 中 " + a + " 马" : ""}`,
          ),
            (l.hit = { marks: n, hit: a, amt: i, w: d }),
            (l.fx = { seat: d, t: "自摸" }),
            l.calc.push(
              ["牌型", `${p.trim()} ${e} 底`],
              ...(l.horses.length
                ? [["allin" === r.horse ? "一马全中" : "中马", a + " 马"]]
                : []),
              ["每家应付", `${r.base} × ${e} ×（1 + ${a}）= ${i}`],
            ));
        }
      }
      Dt();
      const c = l.won.filter((t) => !t).length;
      return l.sc
        ? c <= 1
          ? d(() => {
              t.g === l && this.finish(t, "血战结束");
            }, 1200)
          : void d(() => {
              t.g === l && ((l.fx = null), this.draw(t, this.alive(l, i)));
            }, 1100)
        : ((l.ph = "horse"),
          d(
            () => {
              t.g === l && this.finish(t, "自摸");
            },
            l.horses.length ? 1600 + 200 * l.horses.length : 1200,
          ));
    },
    drawCheck(t) {
      const s = t.g,
        e = t.rules,
        a = s.hands.length,
        n = [...Array(a).keys()].filter((t) => !s.won[t]),
        l = e.base * Math.pow(2, e.capFan),
        o = n.filter((t) => s.hands[t].some((e) => dt(e) === s.void[t])),
        r = n.filter((t) => !o.includes(t)),
        i = {};
      r.forEach((a) => {
        let n = 0;
        ((function (t, s, e) {
          const a = [];
          for (let n = 0; n < 27; n++) ut(t.concat([n]), s, e) && a.push(n);
          return a;
        })(s.hands[a], s.melds[a], this.opt(t, a)).forEach((l) => {
          const o = ut(s.hands[a].concat([l]), s.melds[a], this.opt(t, a)),
            r = this.fanOf(t, o, !1)[1];
          n = Math.max(n, e.base * Math.pow(2, r));
        }),
          (i[a] = n));
      });
      const d = r.filter((t) => i[t] > 0),
        c = r.filter((t) => !i[t]);
      if (
        (o.forEach((t) =>
          r.forEach((e) => {
            ((s.delta[t] -= l),
              (s.delta[e] += l),
              s.notes[t].push("花猪"),
              s.notes[e].push("查花猪"));
          }),
        ),
        o.length &&
          r.length &&
          s.calc.push([
            "查花猪",
            `${o.map((s) => t.seats[s].name).join("、")}向每位未胡且非花猪的玩家支付 ${l}`,
          ]),
        c.forEach((t) =>
          d.forEach((e) => {
            ((s.delta[t] -= i[e]),
              (s.delta[e] += i[e]),
              s.notes[t].push("没听牌"),
              s.notes[e].push("查大叫"));
          }),
        ),
        c.length &&
          d.length &&
          s.calc.push([
            "查大叫",
            d
              .map((s) => `${t.seats[s].name}收 ${i[s]} × ${c.length} 家`)
              .join("；"),
          ]),
        e.refundGang)
      ) {
        const e = o.concat(c);
        let a = 0;
        (s.gangs.forEach((t) => {
          e.includes(t.seat) &&
            (t.pays.forEach(([e, n]) => {
              ((s.delta[t.seat] -= n), (s.delta[e] += n), (a += n));
            }),
            s.notes[t.seat].push("退杠"));
        }),
          a &&
            s.calc.push([
              "未听退杠",
              `${e
                .filter((t) => s.gangs.some((s) => s.seat === t))
                .map((s) => t.seats[s].name)
                .join("、")}退还杠分共 ${a}`,
            ]));
      }
      n.forEach((t) => {
        d.includes(t) && !s.notes[t].length && s.notes[t].push("已听牌");
      });
    },
    finish(t, s) {
      const e = t.g;
      if ((e.hands.length, "over" === e.ph)) return;
      ((e.ph = "over"),
        (A = null),
        (e.fx = null),
        (e.ask = null),
        e.sc && "流局" === s && this.drawCheck(t));
      const a = e.order.length ? e.order[0] : -1;
      e.sc
        ? e.firstHu &&
          (t.dealer =
            e.firstHu.ws.length > 1 && e.firstHu.from >= 0 ? e.firstHu.from : a)
        : a < 0 || a === e.dealer
          ? t.streak++
          : ((t.dealer = a), (t.streak = 0));
      const n = e.delta.map((t, a) => ({
          desc: e.notes[a].length
            ? [...new Set(e.notes[a])].join(" · ")
            : "流局" === s
              ? "流局"
              : "未胡",
          calc: e.notes[a].join("；") || "—",
        })),
        l = "流局" === s && a < 0,
        o = e.delta.some((t) => t),
        r = l
          ? "流局"
          : e.delta[0] > 0
            ? "胜利"
            : e.delta[0] < 0
              ? "失败"
              : "流局" === s
                ? "流局"
                : "平局";
      ((e.flow = "流局" === s),
        d(
          () =>
            B({
              title: r,
              sub: l && o ? (e.sc ? "查花猪、查大叫" : "杠分照常结算") : "",
              flow: l,
              win: !l && e.delta[0] > 0,
              delta: e.delta,
              rows: n,
              detail: [
                ["底分", t.rules.base],
                ...(e.calc.length
                  ? e.calc
                  : [["结果", "无人胡牌，本局不计分"]]),
              ],
            }),
          "流局" === s ? 1500 : 300,
        ),
        Dt());
    },
  };
  const At = (t) =>
      String(t)
        .split("")
        .map((t) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[t])
        .join(""),
    vt = (t, s, e, a, n) =>
      `background-size:${a * s}px ${n * e}px;background-position:${(-t % a) * s}px ${-Math.floor(t / a) * e}px;width:${s}px;height:${e}px`;
  function mt(t, s = {}) {
    const e = t % 54,
      a = !!s.sm,
      n = s.w || (a ? 36 : 68),
      l = Math.round(n * (a ? 50 / 36 : 94 / 68) * 100) / 100;
    return `<div class="pk ${a ? "pks" : "pkh"} ${s.sel ? "sel" : ""} ${s.cls || ""}" ${s.a ? `data-a="${s.a}" data-c="${t}"` : ""}${s.pc ? ` data-pc="${t}"` : ""} style="${e >= 52 ? `background-image:var(--${a ? "jks" : "jkh"});background-size:${2 * n}px ${l}px;background-position:${-(e - 52) * n}px 0;width:${n}px;height:${l}px` : vt(e, n, l, 9, 7)};border-radius:${Math.round(n * (a ? 5 / 36 : 9 / 68))}px;${s.st || ""}">${s.tag ? `<u class="ptag ${a ? "s" : ""}">${s.tag}</u>` : ""}</div>`;
  }
  function bt(t, s = {}) {
    const e = !!s.r,
      a = s.w || (e ? 23 : 39),
      n = Math.round(a * (e ? 30 / 23 : 52 / 39) * 100) / 100;
    return s.back
      ? `<div class="mj mjb ${s.cls || ""}" style="width:${a}px;height:${n}px;${s.st || ""}"></div>`
      : `<div class="mj ${e ? "mjr" : "mjh"} ${s.cls || ""}" ${s.a ? `data-a="${s.a}" data-k="${t}" data-i="${s.i}"` : ""} style="${vt(t, a, n, 9, 4)};${s.st || ""}">${s.tag ? `<u class="mtag">${s.tag}</u>` : ""}</div>`;
  }
  const gt = (t, s = 40, e = "") =>
      "string" == typeof t
        ? `<i class="ava" style="width:${s}px;height:${s}px;background:url(${(f.custom || [])[+t.slice(2)] || ""}) center/cover #C5D2E8;${e}"></i>`
        : `<i class="ava" style="width:${s}px;height:${s}px;background-size:${8 * s}px ${s}px;background-position:${(-t % 8) * s}px 0;${e}"></i>`,
    yt = [
      "back",
      "menu",
      "chat",
      "auto",
      "tracker",
      "share",
      "copy",
      "arrow",
      "rule",
      "setting",
      "diamond",
      "home",
      "record",
      "me",
      "edit",
      "close",
      "plus",
      "check",
      "service",
      "card",
      "agreement",
      "version",
    ],
    wt = (t, s = 20, e = "") => {
      const a = yt.indexOf(t);
      return `<i class="ic ${e}" style="width:${s}px;height:${s}px;-webkit-mask-size:${11 * s}px ${2 * s}px;mask-size:${11 * s}px ${2 * s}px;-webkit-mask-position:${(-a % 11) * s}px ${-Math.floor(a / 11) * s}px;mask-position:${(-a % 11) * s}px ${-Math.floor(a / 11) * s}px"></i>`;
    },
    xt = (t = 16) => {
      const s = 1.6 * t,
        e = (s - t) / 2;
      return `<i class="dia" style="width:${t}px;height:${t}px;background-size:${11 * s}px ${2 * s}px;background-position:${-10 * s - e}px ${-e}px"></i>`;
    },
    kt = (t, s = 48) =>
      `<i class="bdg" style="width:${s}px;height:${s}px;background-size:${4 * s}px ${s}px;background-position:${-["ddz", "mj", "dle", "sss"].indexOf(t) * s}px 0"></i>`,
    zt = (t) =>
      ((t) =>
        `<div class="sb ${t ? "dk" : ""}"><b>9:41</b><svg width="68" height="12" viewBox="0 0 68 12"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="5" y="6" width="3" height="6" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" y="0" width="3" height="12" rx=".8"/><path d="M24.6 5.2a8 8 0 0 1 10.8 0M26.8 7.6a4.9 4.9 0 0 1 6.4 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="30" cy="10.3" r="1.4"/><rect x="42.5" y=".5" width="22" height="11" rx="3.3" fill="none" stroke="currentColor" opacity=".45"/><rect x="44.5" y="2.5" width="17" height="7" rx="1.8"/><rect x="65.5" y="4" width="1.5" height="4" rx=".7" opacity=".5"/></svg></div>`)(
        t,
      ) +
      `<div class="cap ${t ? "dk" : ""}"><i></i><i></i><i></i><s></s><b></b></div>`,
    Pt = "cubic-bezier(.2,.8,.2,1)",
    It = "cubic-bezier(.34,1.56,.64,1)",
    Bt = {},
    jt = (t, s = 0) => {
      Bt[t] = Date.now() + s;
    };
  function Qt(t, e, a, n = 0, l = Pt, o = 1) {
    const r = Bt[t];
    if (!r || !s) return "";
    const i = r + n - Date.now();
    return i < -a * o - 60
      ? ""
      : `animation:${e} ${a}ms ${l} ${Math.round(i)}ms ${o} both;`;
  }
  let Xt = !1;
  function Dt() {
    s && !Xt && ((Xt = !0), queueMicrotask(St));
  }
  function St() {
    Xt = !1;
    const t = document.getElementById("app"),
      s = t.querySelector(".scroll"),
      e = s ? s.scrollTop : 0,
      a = t.getBoundingClientRect().width / 390 || 1,
      n = {};
    (t.querySelectorAll(".pk[data-c]").forEach((t) => {
      n[t.dataset.c] = t.getBoundingClientRect();
    }),
      (t.innerHTML =
        (ts[u.n] || ts.home)() +
        (h ? gs[h.n]() : "") +
        ("function" == typeof we ? we() : "")),
      h && (h.fresh = !1),
      ce());
    const l = t.querySelector(".scroll");
    if (
      (l && u.keep && (l.scrollTop = e),
      (u.keep = !0),
      "table" !== u.n ||
        !t.animate ||
        (Bt.deal && Date.now() - Bt.deal < 1300) ||
        (t.querySelectorAll(".pk[data-c]").forEach((t) => {
          const s = n[t.dataset.c];
          if (!s) return;
          const e = t.getBoundingClientRect(),
            l = (s.left - e.left) / a,
            o = (s.top - e.top) / a;
          if (Math.abs(l) + Math.abs(o) < 1) return;
          const r = t.classList.contains("sel")
            ? t.parentNode.classList.contains("pool")
              ? -10
              : -16
            : 0;
          t.animate(
            [
              { transform: `translate(${l}px,${o + r}px)` },
              { transform: `translate(0,${r}px)` },
            ],
            { duration: Math.abs(l) > 2 ? 200 : 110, easing: Pt },
          );
        }),
        Bt.p0 &&
          Date.now() - Bt.p0 < 150 &&
          t.querySelectorAll(".pk[data-pc]").forEach((t) => {
            const s = n[t.dataset.pc];
            if (!s) return;
            const e = t.getBoundingClientRect(),
              l = (s.left - e.left) / a,
              o = (s.top - e.top) / a,
              r = s.width / e.width;
            ((t.style.transformOrigin = "0 0"),
              t.animate(
                [
                  { transform: `translate(${l}px,${o}px) scale(${r})` },
                  {
                    transform: "translate(-1px,-7px) scale(1.05)",
                    offset: 0.72,
                  },
                  { transform: "none" },
                ],
                { duration: 330, easing: Pt },
              ));
          })),
      "table" !== u.n)
    ) {
      const t = document.getElementById("fx");
      t && t.firstChild && (t.textContent = "");
    }
    Et();
  }
  function Mt(t, s = {}) {
    ((u = { n: t, ...s }), (h = null), Dt());
  }
  function Tt(t, s = {}) {
    ((h = { n: t, fresh: !0, ...s }), Dt());
  }
  function Yt() {
    ((h = null), Dt());
  }
  let Vt = null;
  function Ut(t, e) {
    if (!s || (!e && f.room && f.room.leaving)) return;
    const a = document.getElementById("toast");
    ((a.textContent = t),
      (a.className = "show"),
      clearTimeout(Vt),
      (Vt = setTimeout(() => (a.className = ""), 1900)));
  }
  function Ht(t, s) {
    ((A = { end: Date.now() + 1e3 * t, total: t, fn: s }), Et());
  }
  function Rt() {
    const t = f.room,
      s = Math.max(
        0,
        Math.ceil(
          ((t.readyEnd || (t.resAt || Date.now()) + 18e4) - Date.now()) / 1e3,
        ),
      );
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  function Et() {
    if (!s) return;
    const t = document.getElementById("rcd");
    t && f.room && (t.textContent = Rt());
    const e = document.getElementById("cd"),
      a = document.getElementById("cdr"),
      n = e && e.closest(".cdw,.compass");
    if (!A) {
      e && void 0 === e.dataset.keep && (e.textContent = "");
      const t = document.querySelector(".cdw");
      return (
        t && (t.style.display = "none"),
        void (n && n.classList.remove("urg"))
      );
    }
    const l = A.end - Date.now(),
      o = Math.ceil(l / 1e3);
    if (
      (e && (e.textContent = Math.max(0, o)),
      a &&
        (a.style.strokeDashoffset =
          138.2 * (1 - Math.max(0, l) / (1e3 * A.total))),
      n && n.classList.toggle("urg", o <= 5),
      o !== A.last &&
        ((A.last = o),
        o <= 5 &&
          o > 0 &&
          e &&
          !h &&
          (function (t) {
            (Bs.tick(), 3 === t && js(60));
          })(o)),
      o <= 0)
    ) {
      const t = A.fn;
      ((A = null), t());
    }
  }
  const Ct = (t = "") =>
      `<div class="cdw" style="${t}"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="2.5"/><circle id="cdr" cx="24" cy="24" r="22" fill="none" stroke="rgba(255,255,255,.95)" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="138.2"/></svg><i id="cd"></i></div>`,
    Jt = {},
    Ot = {
      ddz: {
        tabs: [
          ["classic", "经典"],
          ["laizi", "癞子"],
        ],
        rows: [
          [
            "players",
            "人数",
            [
              [2, "2 人"],
              [3, "3 人"],
              [4, "4 人"],
            ],
            3,
          ],
          [
            "rounds",
            "局数",
            [
              [4, "4 局"],
              [8, "8 局"],
              [16, "16 局"],
            ],
            8,
          ],
          [
            "base",
            "底分",
            [
              [1, "1 分"],
              [2, "2 分"],
              [5, "5 分"],
            ],
            1,
          ],
          [
            "cap",
            "封顶",
            [
              [8, "8 倍"],
              [16, "16 倍"],
              [32, "32 倍"],
              [0, "不封顶"],
            ],
            16,
          ],
          [
            "secs",
            "出牌",
            [
              [15, "15 秒"],
              [30, "30 秒"],
            ],
            15,
          ],
        ],
        sw: [
          ["double", "加倍", "拿到底牌后，每人可选择是否加倍", 0],
          ["spring", "春天", "春天、反春均 ×2，关闭后不翻倍", 1],
          ["noShuffle", "不洗牌", "沿用上一局的牌序发牌，炸弹更多", 0],
          ["spectate", "允许围观", "满员后，其他好友可进房观战", 0],
        ],
      },
      gd: {
        tabs: [
          ["gd", "广东晃晃"],
          ["sc", "四川血战"],
        ],
        note: "136 张含字牌，不可吃牌，可碰可杠，仅可自摸胡",
        rows: [
          [
            "players",
            "人数",
            [
              [2, "2 人"],
              [3, "3 人"],
              [4, "4 人"],
            ],
            4,
          ],
          [
            "rounds",
            "局数",
            [
              [4, "4 局"],
              [8, "8 局"],
              [16, "16 局"],
            ],
            8,
          ],
          [
            "base",
            "底分",
            [
              [1, "1 分"],
              [2, "2 分"],
              [5, "5 分"],
            ],
            1,
          ],
          [
            "horse",
            "马牌",
            [
              ["none", "无马"],
              ["dealer", "庄家买马"],
              ["allin", "一马全中"],
            ],
            "dealer",
          ],
          ["horseN", "马数", { min: 2, max: 10, step: 2, unit: " 马" }, 4],
          [
            "secs",
            "出牌",
            [
              [15, "15 秒"],
              [30, "30 秒"],
            ],
            15,
          ],
        ],
        sw: [
          ["qidui", "七对", "七个对子可胡牌", 1],
          ["bigHu", "大胡加分", "碰碰胡、清一色、十三幺等得分翻倍", 1],
          ["zhong", "红中当癞子", "红中可替代任意牌胡牌，不可碰杠", 0],
          ["spectate", "允许围观", "满员后，其他好友可进房观战", 0],
        ],
      },
      sc: {
        tabs: [
          ["gd", "广东晃晃"],
          ["sc", "四川血战"],
        ],
        note: "108 张万筒条，不可吃牌，开局须定缺",
        rows: [
          [
            "players",
            "人数",
            [
              [2, "2 人"],
              [3, "3 人"],
              [4, "4 人"],
            ],
            4,
          ],
          [
            "rounds",
            "局数",
            [
              [4, "4 局"],
              [8, "8 局"],
              [16, "16 局"],
            ],
            8,
          ],
          [
            "base",
            "底分",
            [
              [1, "1 分"],
              [2, "2 分"],
              [5, "5 分"],
            ],
            1,
          ],
          [
            "capFan",
            "封顶",
            [
              [3, "3 番"],
              [4, "4 番"],
              [5, "5 番"],
            ],
            4,
          ],
          [
            "zimo",
            "自摸",
            [
              ["fan", "加 1 番"],
              ["base", "加 1 底"],
            ],
            "fan",
          ],
          [
            "secs",
            "出牌",
            [
              [15, "15 秒"],
              [30, "30 秒"],
            ],
            15,
          ],
        ],
        sw: [
          ["swap3", "换三张", "开局每人选三张同门牌与他人交换", 0],
          ["multi", "一炮多响", "一张牌可同时被多家胡", 1],
          ["refundGang", "未听退杠", "流局时未听牌的玩家退还杠分", 0],
          ["spectate", "允许围观", "满员后，其他好友可进房观战", 0],
        ],
      },
      dle: {
        rows: [
          [
            "players",
            "人数",
            [
              [2, "2 人"],
              [3, "3 人"],
              [4, "4 人"],
            ],
            4,
          ],
          [
            "rounds",
            "局数",
            [
              [4, "4 局"],
              [8, "8 局"],
              [16, "16 局"],
            ],
            8,
          ],
          [
            "base",
            "底分",
            [
              [1, "1 分"],
              [2, "2 分"],
              [5, "5 分"],
            ],
            1,
          ],
          [
            "flush",
            "同花",
            [
              ["suit", "先比花色"],
              ["rank", "先比点数"],
            ],
            "suit",
          ],
          [
            "scoring",
            "余牌",
            [
              ["ladder", "阶梯计分"],
              ["perCard", "按张计分"],
            ],
            "ladder",
          ],
          [
            "secs",
            "出牌",
            [
              [15, "15 秒"],
              [30, "30 秒"],
            ],
            15,
          ],
        ],
        note2: (t) =>
          "ladder" === t.scoring
            ? "剩 10–12 张每张 2 倍底分，13 张每张 3 倍底分"
            : "每剩 1 张扣 1 倍底分，无倍率加成",
        sw: [
          ["lastMax", "报单顶大", "下家仅剩 1 张时，出单张须出最大牌", 0],
          ["spectate", "允许围观", "满员后，其他好友可进房观战", 0],
        ],
      },
      sss: {
        rows: [
          [
            "players",
            "人数",
            [
              [2, "2 人"],
              [3, "3 人"],
              [4, "4 人"],
            ],
            4,
          ],
          [
            "rounds",
            "局数",
            [
              [4, "4 局"],
              [8, "8 局"],
              [16, "16 局"],
            ],
            8,
          ],
          [
            "base",
            "底分",
            [
              [1, "1 分"],
              [2, "2 分"],
              [5, "5 分"],
            ],
            1,
          ],
          [
            "secs",
            "摆牌",
            [
              [60, "60 秒"],
              [90, "90 秒"],
            ],
            60,
          ],
        ],
        sw: [
          ["shoot", "打枪", "三道全胜，对该玩家得分翻倍", 1],
          ["sweep", "全垒打", "四人局打枪所有对手，得分再翻倍", 0],
          ["bonus", "牌型加分", "赢下该道时按牌型表计分，代替 1 分", 1],
          ["special", "特殊牌型", "一条龙、六对半等整手牌直接得分", 0],
          ["spectate", "允许围观", "满员后，其他好友可进房观战", 0],
        ],
      },
    },
    Zt = (t, s) => ("mj" === t ? s : "ddz" === t ? "ddz" : t);
  function Kt(t, s) {
    const e = Ot[Zt(t, s)],
      a = {};
    return (
      e.rows.forEach((t) => (a[t[0]] = t[3])),
      e.sw.forEach((t) => (a[t[0]] = !!t[3])),
      a
    );
  }
  const qt = [
      [1, "今天"],
      [7, "近 7 天"],
      [15, "近 15 天"],
      [30, "近 30 天"],
    ],
    __ri = () => (null == f.rng || !qt[f.rng] ? 3 : f.rng),
    Nt = () => qt[__ri()][1],
    __rb = (a) =>
      `<button class="rng${u.ro ? " open" : ""}" data-a="rng">${Nt()}${a}</button>` +
      (u.ro
        ? `<div class="rngbk" data-a="rngX"></div><div class="rngm">${qt.map((t, s) => `<button class="${s === __ri() ? "on" : ""}" data-a="rngSet" data-v="${s}">${t[1]}</button>`).join("")}</div>`
        : "");
  function Gt(t, s) {
    const e = Ot[Zt(t.game, t.tpl)],
      a = t.rules,
      n = (t) =>
        Array.isArray(t[2])
          ? (t[2].find((s) => s[0] === a[t[0]]) || [0, a[t[0]]])[1]
          : a[t[0]] + t[2].unit,
      l = (
        e.tabs
          ? [
              [
                "ddz" === t.game ? "叫地主" : "玩法",
                e.tabs.find((s) => s[0] === t.tpl)[1],
              ],
            ]
          : []
      ).concat(
        e.rows
          .filter(
            (t) =>
              !(
                ["players", "secs"].includes(t[0]) ||
                ("horseN" === t[0] && ["none", "allin"].includes(a.horse))
              ),
          )
          .map((t) => [t[1], n(t)]),
        e.sw
          .filter((t) => "spectate" !== t[0])
          .map((t) => [t[1], a[t[0]] ? "开启" : "关闭"]),
        e.rows.filter((t) => "secs" === t[0]).map((t) => [t[1] + "时间", n(t)]),
      );
    return s
      ? l.slice(0, 8)
      : l.concat([
          ["人数", a.players + " 人"],
          ["允许围观", a.spectate ? "开启" : "关闭"],
        ]);
  }
  const Wt = (t) =>
      `<div class="tabbar">${[
        ["home", "大厅"],
        ["recs", "战绩", "record"],
        ["me", "我的"],
      ]
        .map(
          (s) =>
            `<button class="${t === s[0] ? "on" : ""}" data-a="nav" data-v="${s[0]}">${wt(s[2] || s[0], 20)}${s[1]}</button>`,
        )
        .join("")}</div>`,
    Ft = (t) => `<div class="hbar ${t ? "dk" : ""}"></div>`,
    Lt = {
      ddz: ["斗地主", "经典  癞子", "#FF8A4C,#EE4E2B", "#F0562B"],
      mj: ["麻将", "广东晃晃  四川血战", "#2CC284,#0E9160", "#0E9160"],
      dle: ["大老二", "方块 3 先出", "#4D8DFF,#2A61DE", "#2F6BE8"],
      sss: ["十三支", "三道比牌", "#A37CFF,#7446EC", "#7A4BE8"],
    },
    $t = (t, s, e, a, n = 50.4) =>
      mt(t, {
        sm: 1,
        w: n,
        st: `position:absolute;left:${s}px;top:${e}px;transform:rotate(${a}deg);box-shadow:0 4px 8px rgba(0,0,0,.22)`,
      }),
    _t = (t, s, e, a, n = 42) =>
      bt(t, {
        w: n,
        st: `position:absolute;left:${s}px;top:${e}px;transform:rotate(${a}deg);filter:drop-shadow(0 3px 4px rgba(0,0,0,.25))`,
      }),
    ts = {
      home() {
        const t = f.room && !f.room.over ? f.room : null,
          s = !t && f.away ? f.away : null,
          e = t || s ? 0 : -78,
          a = [
            [16, 226],
            [199, 226],
            [16, 422],
            [199, 422],
          ];
        return `<div class="page">${zt()}<button class="dpill" data-a="recharge">${xt(18)}<b>${n(f.dia)}</b><em></em></button>\n    ${t && t.leaving ? `<div class="broom lv"><h4>已退出房间 ${t.code}</h4><p>本局系统代打中，结束后计入战绩</p></div>` : t ? `<button class="broom" data-a="backRoom"><h4>房间 ${t.code} ${t.started ? "对局中" : "等待中"}</h4><p>${z(t).replace(" · ", " ")}${t.started ? `　第 ${t.round}/${t.rules.rounds} 局` : ""}</p><b>返回房间</b></button>` : s ? `<button class="broom" data-a="backAsk"><h4>房间 ${s.code} 进行中</h4><p>当前有空位，返回后继续累计原分</p><b>返回牌局</b></button>` : ""}\n    <h2 class="h-create" style="top:${190 + e}px">创建房间</h2><span class="h-note" style="top:${194 + e}px">四种玩法都支持 2–4 人</span>\n    ${["ddz", "mj", "dle", "sss"].map((t, s) => `<button class="gcard" data-a="toCreate" data-g="${t}" style="left:${a[s][0]}px;top:${a[s][1] + e}px;background:linear-gradient(165deg,${Lt[t][2]})"><u></u><i class="hart" style="background-image:var(--hm_${t})"></i><h3>${Lt[t][0]}</h3><p>${Lt[t][1]}</p><span class="plus" style="color:${Lt[t][3]}"></span></button>`).join("")}\n    <button class="joinc" data-a="join" style="top:${622 + e}px"><b>123</b><h3>加入房间</h3><p>输入好友分享的 6 位房号</p>${wt("arrow", 20)}</button>\n    ${t ? "" : '<p class="dnote" style="top:636px">演示版：对手由电脑扮演 · 点击右侧「演示」查看可触发的状态</p>'}${Wt("home")}${Ft(1)}</div>`;
      },
      create() {
        const t = Zt(u.game, u.tpl),
          s = Ot[t],
          e = u.rules,
          a = v[e.rounds],
          l = (t) => "horseN" === t[0] && ["none", "allin"].includes(e.horse);
        return `<div class="page"><button class="back" data-a="home">${wt("back", 20)}</button><h1 class="ptitle">${"mj" === u.game ? "麻将" : m[u.game]}</h1>${zt()}\n    <div class="scroll" style="top:100px;bottom:104px;padding-bottom:12px"><div class="card opts ${s.rows.length + (s.tabs ? 1 : 0) >= 7 ? "tight" : ""}">\n    ${s.tabs ? `<div class="row"><label>玩法</label><div class="chips">${s.tabs.map((t) => `<button class="chip ${u.tpl === t[0] ? "on" : ""}" data-a="${t[2] ? "na" : "tpl"}" data-v="${t[0]}">${t[1]}</button>`).join("")}</div></div>` : ""}\n    ${s.note ? `<p class="note">${s.note}</p>` : ""}\n    ${s.rows
          .map(
            (t) =>
              `<div class="row"><label>${t[1]}</label>${((t) => {
                if (!Array.isArray(t[2])) {
                  const s = t[2],
                    a = l(t),
                    n = e[t[0]],
                    o = ((n - s.min) / (s.max - s.min)) * 100;
                  return `<div class="sld ${a ? "off" : ""}"><input type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${n}" data-sl="${t[0]}" data-u="${s.unit}" ${a ? "disabled" : ""} style="--p:${o}%"><div class="tk">${[...Array((s.max - s.min) / s.step + 1).keys()].map((t) => `<i class="${s.min + t * s.step <= n && !a ? "on" : ""}"></i>`).join("")}</div><b>${a ? "—" : n + s.unit}</b></div>`;
                }
                const s =
                  t[2].length >= 4 &&
                  t[2].some((t) => t[1].replace(/ /g, "").length >= 4);
                return `<div class="chips ${t[2].length >= 4 ? "c4" : ""}">${t[2]
                  .map((a) => {
                    return `<button class="chip ${l(t) ? "off" : e[t[0]] === a[0] ? "on" : ""}" ${s ? `style="flex:1 1 ${((n = a[1]), 22 + 11 * n.replace(/ /g, "").length)}px"` : ""} data-a="${l(t) ? "naH" : a[2] ? "na" : "opt"}" data-k="${t[0]}" data-v="${a[0]}">${a[1]}</button>`;
                    var n;
                  })
                  .join("")}</div>`;
              })(
                t,
              )}</div>${"scoring" === t[0] && s.note2 ? `<p class="note">${s.note2(e)}</p>` : ""}`,
          )
          .join(
            "",
          )}</div>\n    <div class="card sws">${s.sw.map((t) => `<div class="swrow"><div><h4>${t[1]}</h4><p>${t[2]}</p></div><button class="sw ${e[t[0]] ? "on" : ""} ${((t, s) => ("noShuffle" === t && 3 !== s.players) || ("sweep" === t && (4 !== s.players || !s.shoot)))(t[0], e) ? "dis" : ""}" data-a="${t[4] ? "na" : "sw"}" data-k="${t[0]}"><i></i></button></div>`).join("")}</div></div>\n    <div class="bbar"><div class="fee">房费 ${xt(16)}<b>${a}</b></div><p class="feep">开局时扣除，余额 ${n(f.dia)}</p><button class="btn" data-a="create" style="left:170px;top:14px;width:196px">创建房间</button></div>${Ft(1)}</div>`;
      },
      preview() {
        const t = u.room,
          s = t.seats[t.host];
        return (
          "mj" === t.game ? t.tpl : t.game,
          {
            ddz: () => $t(47, 287, 156, 12, 52) + $t(42, 254, 158, -8, 52),
            dle: () => $t(51, 287, 156, 12, 52) + $t(0, 254, 158, -8, 52),
            sss: () =>
              $t(47, 292, 154, 14, 60) +
              $t(42, 262, 150, 2, 60) +
              $t(39, 232, 158, -12, 60),
            mj: () =>
              _t(31, 232, 162, -8, 50) +
              _t(32, 268, 154, 2, 50) +
              _t(7, 304, 162, 10, 50),
          }[t.game](),
          `<div class="page"><div class="hero" style="background:linear-gradient(165deg,${Lt[t.game][2]})"><button class="back" data-a="home">${wt("back", 20)}</button><div class="inv">${gt(s.ava, 40)}<div><h3>${s.name} 邀请您加入牌局</h3><p>房号 ${t.code} · ${t.rules.players} 人 · ${t.rules.rounds} 局 · 房主付 ${t.fee} 钻石</p></div></div><h1 class="gname">${"mj" === t.game ? "麻将" : m[t.game]}</h1><i class="hart2" style="background-image:var(--hm_${t.game})"></i></div>${zt(1)}\n    <div class="card pcard" style="left:16px;top:262px;width:358px;height:158px"><h4>座位<em>${t.seats.filter((t) => t.in && !t.me).length}/${t.rules.players}</em></h4><div class="pseats">${t.seats
            .slice(1)
            .map(
              (s, e) =>
                `<div class="ps">${gt(s.ava, 44)}<b>${s.name}</b><span class="tag ${e + 1 === t.host ? "h" : "r"}">${e + 1 === t.host ? "房主" : "已准备"}</span></div>`,
            )
            .join(
              "",
            )}<div class="ps"><i class="hole">+</i><b>空位</b><span class="tag w">等待入座</span></div></div></div>\n    <div class="card pcard" style="left:16px;top:436px;width:358px;height:274px"><h4>本桌规则<button data-a="rules">完整规则 ›</button></h4><div class="rules2">${Gt(
            t,
            1,
          )
            .map((t) => `<div><span>${t[0]}</span><b>${t[1]}</b></div>`)
            .join(
              "",
            )}</div></div><p class="tip" style="left:0;right:0;top:720px">入座后请准备，满员后由房主开始</p>\n    <button class="btn" data-a="sit" style="left:24px;top:752px;width:342px">入座</button>${Ft(1)}</div>`
        );
      },
      wait() {
        const t = f.room,
          s = t.seats.length,
          e = 0 === t.host,
          a = t.seats.every((t) => t.in),
          n = t.seats.every((s, e) => e === t.host || s.ready),
          o = t.seats[0],
          r = t.seats.filter((t) => !t.in).length,
          i = {
            2: [
              [147, 560],
              [147, 168],
            ],
            3: [
              [147, 560],
              [270, 168],
              [24, 168],
            ],
            4: [
              [147, 560],
              [280, 214],
              [147, 132],
              [14, 214],
            ],
          }[s],
          d = t.seats.find((t) => t.in && t.off),
          c =
            t.mid && !d
              ? `<h2>${o.ready ? "已准备，即将开始第 " + (t.round + 1) + " 局" : "准备后开始第 " + (t.round + 1) + " 局"}</h2><p>${t.backIn ? "已返回牌局，当前 " + l(o.score) + " 分" : "本场从 0 分起计"}</p>`
              : d
                ? `<h2>${d.name}掉线了</h2><p>60 秒内未重连将释放座位</p>`
                : a
                  ? e
                    ? n
                      ? "<h2>人已到齐</h2><p>开始游戏后发牌</p>"
                      : "<h2>等待好友准备</h2><p>全员准备后可开始</p>"
                    : o.ready
                      ? "<h2>已准备，等待房主开始</h2>"
                      : "<h2>准备后等待房主开始</h2>"
                  : `<h2>等待好友加入</h2><p>还差 ${r} 人</p><div class="wbtns"><button class="wi" data-a="invite">${wt("share", 18)}邀请好友</button><button data-a="copy">${wt("copy", 18)}复制房号</button></div>`;
        return `<div class="page tb"><button class="mbtn" data-a="menu">${wt("menu", 20)}</button><h1 class="wtitle">房间 ${t.code}</h1>${zt(1)}<button class="rstrip" data-a="rules">${z(t).replace(" · ", "  ")}  ${t.rules.rounds} 局  底分 ${t.rules.base}${"ddz" === t.game ? "  " + (t.rules.cap ? "封顶 " + t.rules.cap + " 倍" : "不封顶") : ""}${wt("arrow", 14)}</button>\n    ${t.seats.map((s, e) => `<div class="ws" style="left:${i[e][0]}px;top:${i[e][1]}px">${s.in ? gt(s.ava, 58, Qt("in" + e, "bpop", 260, 0, It)) + `<b>${s.name}${0 === e ? "（我）" : ""}</b><span class="wt ${s.off ? "off" : e === t.host ? "h" : s.ready ? "r" : "w"}" style="${Qt("rd" + e, "bpop", 220, 0, It)}">${s.off ? "离线 " + Math.max(0, Math.ceil((s.off - Date.now()) / 1e3)) + "s" : e === t.host ? "房主" : s.ready ? "已准备" : "未准备"}</span>` : '<div class="hole">+</div><b>空位</b>'}</div>`).join("")}\n    <div class="wmid">${c}</div>\n     ${e ? `<button class="btn ${a && n && !d ? "" : "off"}" data-a="start" style="left:16px;top:752px;width:358px">开始游戏</button>` : `<button class="btn ${o.ready ? "off" : ""}" data-a="iReady" style="left:16px;top:752px;width:358px">${o.ready ? "已准备" : "准备"}</button>`}${Ft()}</div>`;
      },
      table() {
        const t = f.room;
        return t && t.g
          ? `<div class="page tb g-${t.game} ${t.spec ? "spec" : ""} ${!h || ("round" !== h.n && "detail" !== h.n) ? "" : "rov"}">${t.spec ? '<div class="specb">围观中</div>' + (("ddz" !== t.game && "dle" !== t.game) || "over" === t.g.ph ? ("mj" === t.game && "over" !== t.g.ph ? `<i class="spc" style="left:14px;top:700px;width:auto;padding:0 10px;background:rgba(0,0,0,.35);box-shadow:none;font-size:12px;font-weight:500">手牌 ${t.g.hands[0].length} 张</i>` : "") : `<i class="spc">${t.g.hands[0].length}</i>`) : ""}<button class="mbtn" data-a="menu">${wt("menu", 20)}</button><span class="rnd">第 ${t.round}/${t.rules.rounds} 局</span>${zt(1)}${is[t.game](t)}${t.bubble ? `<div class="bubble">${t.bubble.voice ? wt("chat", 14) : ""}${t.bubble.t}</div>` : ""}${Ft()}</div>`
          : ts.home();
      },
      final() {
        const t = f.room,
          s = ze(t),
          e = s.seats,
          a = e.length,
          n = e
            .map((t, s) => s)
            .sort((t, s) => e[t].rank - e[s].rank || e[s].score - e[t].score),
          r = e[n[0]],
          i = n.slice(1, 3),
          d = n.slice(3),
          c = (t) => (t.left ? '<u class="lt">已退出</u>' : ""),
          p = (t, s) =>
            `<div class="pp" style="left:${s}px;top:84px">${gt(t.ava, 48)}<b>${t.name}${c(t)}</b><span class="sc ${o(t.score)}">${l(t.score)}</span></div>`;
        return `<div class="page">${zt()}<h1 class="ftitle">牌局结束</h1><p class="fsub">${z(t).replace(" · ", " ")} · ${t.hist.length < t.rules.rounds ? `已完成 ${t.hist.length}/${t.rules.rounds} 局 · 提前结束` : `${t.rules.rounds} 局已完成`} · 房号 ${t.code}</p>\n    <div class="podium">${((u = r), `<div class="pp p1" style="left:119px;top:26px"><div class="crown"></div>${gt(u.ava, 64)}<span class="big">大赢家</span><b>${u.name}${c(u)}</b><span class="sc ${o(u.score)}">${l(u.score)}</span></div>`)}${void 0 !== i[0] ? p(e[i[0]], 12) + `<div class="step s2" style="left:22px;top:224px;height:48px">${e[i[0]].rank}</div>` : ""}${void 0 !== i[1] ? p(e[i[1]], 226) + `<div class="step s2" style="left:236px;top:224px;height:48px">${e[i[1]].rank}</div>` : ""}<div class="step s1" style="left:129px;top:198px;height:74px">1</div></div>\n    <div class="fdata"><div><span>局数</span><b>${t.hist.length} 局</b></div><div><span>时长</span><b>${Math.max(1, Math.round((Date.now() - (t.t0 || Date.now())) / 6e4))} 分钟</b></div><div><span>房费（房主付）</span><b>${xt(16)}${t.fee}</b></div></div>\n    <div class="fhist"><h4>逐局得分<span>${1 === d.length ? `第 ${e[d[0]].rank} 名 ${e[d[0]].name} ${l(e[d[0]].score)}` : d.length ? `共 ${a} 人参与，第 4 名起见下表` : ""}</span></h4>${ss(e, s.hist)}</div>\n    <div class="bbar"><button class="btn sec" data-a="home" style="left:24px;top:14px;width:124px">返回大厅</button><button class="btn" data-a="again" style="left:160px;top:14px;width:206px">再来一场</button></div>${Ft(1)}</div>`;
        var u;
      },
      recs() {
        const t = u.f || "all",
          s = u.tab || "list",
          e = f.recFail
            ? []
            : f.recs.filter(
                (s) =>
                  !s.pend &&
                  ("all" === t || s.game === t) &&
                  ((t) => {
                    const s = qt[__ri()][0],
                      e = (t) => Math.floor((t + 288e5) / 864e5);
                    return (
                      !t.ts ||
                      (1 === s
                        ? e(t.ts) === e(Date.now())
                        : Date.now() - t.ts <= 864e5 * s)
                    );
                  })(s),
              ),
          a = e.filter((t) => t.done > 0 && 0 !== t.mineN),
          n = (t) => t.seats.find((t) => t.me),
          r = a.reduce((t, s) => t + n(s).score, 0),
          i = a.filter((t) => 1 === n(t).rank && !t.pend).length,
          d = a.length ? Math.max(...a.map((t) => n(t).score)) : 0,
          c = "host" === u.role ? e.filter((t) => t.host) : a,
          p = e.filter((t) => t.host);
        let h;
        if ("list" === s) {
          const t = b().slice(0, 5),
            s = (() => {
              const t = new Date(Date.now() - 864e5),
                s = (t) => String(t).padStart(2, "0");
              return s(t.getMonth() + 1) + "-" + s(t.getDate());
            })(),
            e = (e) =>
              (e === t ? "今天 · " : e === s ? "昨天 · " : "") +
              +e.slice(0, 2) +
              "月" +
              +e.slice(3, 5) +
              "日",
            A = a.slice(0, 7).reverse(),
            v = Math.max(1, ...A.map((t) => Math.abs(n(t).score))),
            m = A.length
              ? `<div class="spark">${A.map((t, s) => {
                  const e = n(t).score,
                    a = Math.max(3, Math.round((Math.abs(e) / v) * 22));
                  return `<i class="${e < 0 ? "n" : ""} ${s === A.length - 1 ? "cur" : ""}" style="height:${a}px;${e < 0 ? "top:24px" : `top:${24 - a}px`};left:${20 * s}px"></i>`;
                }).join("")}<span>最近 ${A.length} 场</span></div>`
              : "";
          let g = "";
          h =
            ("host" === u.role
              ? `<div class="card sum s1"><span>我创建的</span>${__rb(wt("arrow", 12))}<h1>${p.length}<small> 场</small></h1><p>${Nt()} · 已开局的房间</p><div class="kpi"><div><span>总局数</span><b>${p.reduce((t, s) => t + s.done, 0)}</b></div><div><span>房费支出</span><b>${p.reduce((t, s) => t + s.fee, 0)}</b></div><div><span>已退还</span><b>${p.filter((t) => t.refund).reduce((t, s) => t + s.fee, 0)}</b></div></div></div>`
              : `<div class="card sum s1"><span>计分牌合计</span>${__rb(wt("arrow", 12))}<h1 class="${o(r)} ${l(r).length > 8 ? "lg" : ""}">${l(r)}</h1><p>${Nt()} · ${a.length} 场</p>${m}<div class="kpi"><div><span>场次</span><b>${a.length}</b></div><div><span>胜场（胜率）</span><b>${i}${a.length ? `（${Math.round((i / a.length) * 100)}%）` : ""}</b></div><div><span>最佳单场</span><b class="${o(d)}">${l(d)}</b></div></div></div>`) +
            `<div class="sect"><h2>牌局记录</h2><div class="seg"><button class="${"host" !== u.role ? "on" : ""}" data-a="role" data-v="played">我参与的</button><button class="${"host" === u.role ? "on" : ""}" data-a="role" data-v="host">我创建的</button></div></div>\n      ${
              c.length
                ? c
                    .map((t) => {
                      const s = n(t),
                        a = f.recs.indexOf(t),
                        r = t.t.slice(0, 5),
                        i = r !== g ? `<p class="dgrp">${e(r)}</p>` : "";
                      return (
                        (g = r),
                        i +
                          `<button class="card rec" data-a="recDetail" data-i="${a}">${kt(t.game)}<h4>${t.name}</h4><p>${t.t.slice(6)} · ${t.mineN && "host" !== u.role ? "参与 " + t.mineN + " 局" : t.done + "/" + t.total + " 局"} · ${("host" === u.role && !t.refund && "中途退出" !== t.reason && t.reason) || t.n + " 人"}</p><div class="avs">${t.seats.map((t) => gt(t.ava, 18)).join("")}<span>房号 ${t.code}</span></div>${"host" === u.role ? `<b class="d ${t.refund ? "zero" : ""}" style="${t.refund ? "font-size:16px" : ""}">${t.refund ? "已退还" : "−" + t.fee}</b><span class="rkp">${t.refund ? "首局未完成" : "房费"}</span>` : `<b class="d ${o(s.score)} ${l(s.score).length > 8 ? "lg" : ""}">${l(s.score)}</b><span class="rkp ${1 !== s.rank || t.pend ? "" : "g"}">${t.pend ? "名次待定" : "第 " + s.rank + " 名"}</span>`}</button>`
                      );
                    })
                    .join("")
                : f.recFail
                  ? '<div class="empty"><i></i><b>加载失败</b>网络异常，请稍后重试<br><button class="rtry" data-a="recRetry">重新加载</button></div>'
                  : '<div class="empty"><i></i><b>暂无牌局记录</b>完成一局后在此显示</div>'
            }`;
        } else if ("stat" === s) {
          const s = a.reduce((t, s) => t + (s.mineN || s.done), 0),
            e = a.reduce(
              (t, s) =>
                t +
                s.hist.filter((t) => t[s.seats.findIndex((t) => t.me)] > 0)
                  .length,
              0,
            ),
            i = a.reduce(
              (t, s) =>
                t +
                s.hist.filter((t) => t[s.seats.findIndex((t) => t.me)] < 0)
                  .length,
              0,
            ),
            d = a.length ? Math.round(r / a.length) : 0,
            c = Math.max(
              1,
              ...[1, 2, 3, 4].map(
                (t) => a.filter((s) => !s.pend && n(s).rank === t).length,
              ),
            ),
            p = "all" === t ? 4 : Math.max(2, ...a.map((t) => t.n));
          h = `<div class="card stc"><h3>${"all" === t ? "全部玩法" : m[t]}总览</h3>${__rb(wt("arrow", 12))}<div class="k4"><div><span>场次</span><b>${a.length}</b></div><div><span>局数</span><b>${s}</b></div><div><span>局胜率</span><b>${s ? Math.round((e / s) * 100) + "%" : "—"}</b></div><div><span>场均得分</span><b class="${o(d)}">${a.length ? l(d) : "—"}</b></div></div><div class="wl"><i style="flex:${e || (i ? 0 : 1)}"></i><i class="l" style="flex:${i || (e ? 0 : 1)}"></i></div><p class="wlt"><span>胜 ${e} 局</span><span>负 ${i} 局</span></p></div>\n      <div class="card stc" style="margin-top:12px"><h3>名次分布</h3><em>共 ${a.length} 场</em>${[
            ...Array(p).keys(),
          ]
            .map((t) => {
              const s = a.filter((s) => n(s).rank === t + 1).length;
              return `<div class="rb"><span>第 ${t + 1} 名</span><u><i class="${t ? "x" : ""}" style="width:${(s / c) * 100}%"></i></u><b>${s} 次</b></div>`;
            })
            .join("")}</div>${
            "all" !== t
              ? (() => {
                  const s = {};
                  a.forEach((t) =>
                    Object.keys(t.stat || {}).forEach(
                      (e) =>
                        (s[e] = /^(maxMul|maxFan|maxHorse|best)$/.test(e)
                          ? Math.max(s[e] || 0, t.stat[e])
                          : (s[e] || 0) + t.stat[e]),
                    ),
                  );
                  const e = a.some((t) => t.stat),
                    n = (t, a) => (e ? (s[t] || 0) + a : "—"),
                    o = (t, e) =>
                      s[e] ? Math.round(((s[t] || 0) / s[e]) * 100) + "%" : "—",
                    r = {
                      ddz: [
                        ["当地主", n("lord", " 次")],
                        ["地主胜率", o("lordWin", "lord")],
                        ["农民胜率", o("farmWin", "farm")],
                        ["春天", n("spring", " 次")],
                        ["打出炸弹", n("bombs", " 个")],
                        ["单局最大倍数", e && s.maxMul ? "×" + s.maxMul : "—"],
                      ],
                      mj: [
                        ["胡牌", n("hu", " 次")],
                        ["自摸", n("zimo", " 次")],
                        ["点炮", n("pao", " 次")],
                        ["杠", n("gang", " 次")],
                        [
                          "单局最高番",
                          e && void 0 !== s.maxFan ? s.maxFan + " 番" : "—",
                        ],
                        [
                          "单局最多中马",
                          e && void 0 !== s.maxHorse ? s.maxHorse + " 马" : "—",
                        ],
                      ],
                      dle: [
                        ["先出完", n("first", " 次")],
                        ["一张未出被关", n("shut", " 次")],
                        ["单局最高得分", e && s.best ? l(s.best) : "—"],
                      ],
                      sss: [
                        ["打枪", n("shoot", " 次")],
                        ["被打枪", n("shot", " 次")],
                        ["全垒打", n("sweep", " 次")],
                        ["特殊牌型", n("special", " 次")],
                      ],
                    }[t];
                  return `<div class="card stc sp6" style="margin-top:12px"><h3>${m[t]}专项</h3><div class="g6">${r.map((t) => `<div><span>${t[0]}</span><b>${t[1]}</b></div>`).join("")}</div></div>`;
                })()
              : ""
          }`;
        } else {
          const t = {};
          a.forEach((s) =>
            s.seats
              .filter((t) => !t.me)
              .forEach((e) => {
                const a = (t[e.name] = t[e.name] || {
                  ava: e.ava,
                  n: 0,
                  w: 0,
                  sc: 0,
                });
                (a.n++, (a.sc += n(s).score), n(s).score > e.score && a.w++);
              }),
          );
          const s = Object.keys(t).sort((s, e) =>
            u.ps
              ? t[e].sc - t[s].sc || t[e].n - t[s].n
              : t[e].n - t[s].n || t[e].sc - t[s].sc,
          );
          h =
            `<div class="card stc"><h3>牌友总览</h3>${__rb(wt("arrow", 12))}<div class="k4 k3"><div><span>牌友</span><b>${s.length} 人</b></div><div><span>同桌场次</span><b>${a.length} 场</b></div><div><span>最常同桌</span><b>${s[0] || "—"}</b></div></div></div><div class="sect" style="margin:14px 0 9px;justify-content:flex-start"><h2>全部牌友</h2><span style="font-size:12px;color:#8A929B;margin-left:8px;flex:1">得分为同桌时本人输赢</span><button class="mon" data-a="palSort" style="height:30px;font-size:12px;font-family:inherit">${u.ps ? "按我的得分" : "按同桌场次"}${wt("arrow", 12)}</button></div>` +
            (s.length
              ? `<div class="card" style="padding:0 16px">${s.map((s) => `<div class="frow">${gt(t[s].ava, 40)}<b>${s}<small>同桌 ${t[s].n} 场 · ${t[s].w} 胜 ${t[s].n - t[s].w} 负</small></b><em class="${o(t[s].sc)}">${l(t[s].sc)}</em></div>`).join("")}</div>`
              : '<div class="empty"><i></i><b>暂无牌友</b>与好友同桌完成一局后显示</div>');
        }
        return `<div class="page">${zt()}<h1 class="ptitle big">战绩</h1><div class="tabs">${[
          ["list", "牌局"],
          ["stat", "统计"],
          ["pal", "牌友"],
        ]
          .map(
            (t) =>
              `<button class="${s === t[0] ? "on" : ""}" data-a="rtab" data-v="${t[0]}">${t[1]}</button>`,
          )
          .join("")}</div>${
          "pal" === s
            ? ""
            : `<div class="fchips">${[
                ["all", "全部"],
                ["ddz", "斗地主"],
                ["mj", "麻将"],
                ["dle", "大老二"],
                ["sss", "十三支"],
              ]
                .map(
                  (s) =>
                    `<button class="${t === s[0] ? "on" : ""}" data-a="rf" data-v="${s[0]}">${s[1]}</button>`,
                )
                .join("")}</div>`
        }<div class="scroll" style="top:${"pal" === s ? 144 : 182}px;bottom:0;padding-bottom:110px">${h}</div>${Wt("recs")}${Ft(1)}</div>`;
      },
      rec() {
        const t = f.recs[u.i],
          s = t.seats.findIndex((t) => t.me),
          e = t.seats[s],
          a = t.seats
            .map((t, s) => s)
            .sort((s, e) => (t.seats[s].rank || 9) - (t.seats[e].rank || 9)),
          n = (s) => t.hist.filter((t) => t[s] > 0).length,
          r = t.hist.length ? Math.max(...t.hist.map((t) => t[s] || 0)) : 0,
          i = t.rules || {},
          d = t.tpl && Ot[Zt(t.game, t.tpl)],
          c = ["底分 " + (i.base || 1)]
            .concat(
              "ddz" === t.game
                ? [i.cap ? "封顶 " + i.cap + " 倍" : "不封顶"]
                : [],
              d ? d.sw.filter((t) => !t[4] && i[t[0]]).map((t) => t[1]) : [],
            )
            .join(" · ");
        return `<div class="page"><button class="back" data-a="recsBack">${wt("back", 20)}</button><h1 class="ptitle big">牌局详情</h1>${zt()}<div class="scroll" style="top:96px;bottom:0;padding-bottom:40px">\n    <div class="card rinfo">${kt(t.game, 52)}<h3>${t.name}</h3><div class="tg"><span>${t.reason || "已结束"}</span>${((__h) => (__h ? `<span class="o"><i>房主</i><s>${__h}</s>${t.host ? "<u>（我）</u>" : ""}</span>` : ""))(t.hn || (t.seats.find((__s) => (t.host ? __s.me : !__s.me)) || {}).name)}</div><em>房号 ${t.code}</em><hr><div class="g4"><div><span>开始时间</span><b>${t.t}</b></div><div><span>时长</span><b>${t.dur || 1} 分钟</b></div><div><span>局数</span><b>${t.done}/${t.total} 局</b></div><div><span>人数</span><b>${t.n} 人</b></div></div><p>规则：${c}</p></div>\n    ${
          t.done
            ? `<div class="mysc ${e.score < 0 ? "l" : ""}"><span>我的得分</span><p>${t.pend ? "名次待定" : "第 " + e.rank + " 名"} · ${t.mineN ? "参与 " + t.mineN + " 局 · " : ""}赢 ${n(s)} 局${t.pend ? "" : " · 单局最高 " + l(r)}</p><b class="${o(e.score)} ${l(e.score).length > 6 ? "lg" : ""}">${l(e.score)}</b></div>\n    <div class="sect2"><h2>玩家得分</h2><span>按得分从高到低</span></div><div class="card ptab"><div class="th"><span>名次</span><span>玩家</span><span>赢局</span><span>得分</span></div>${a
                .map((s) => {
                  const e = t.seats[s];
                  return `<div class="tr ${e.me ? "me" : ""}"><i class="rk ${1 !== e.rank || t.pend ? "" : "g"}">${t.pend ? "—" : e.rank}</i>${gt(e.ava, 32)}<b><s>${e.name}</s>${e.me ? "<u>我</u>" : ""}${e.left ? '<u class="g">已退出</u>' : e.from > 1 ? '<u class="g">第 ' + e.from + " 局加入</u>" : ""}</b><span>${n(s)}</span><em class="${o(e.score)}">${l(e.score)}</em></div>`;
                })
                .join(
                  "",
                )}</div>\n    <div class="sect2"><h2>逐局得分</h2></div><div class="card" style="padding:4px 16px 12px;border-radius:16px">${ss(t.seats, t.hist)}</div>`
            : `<div class="empty"><i></i><b>首局未完成</b>${t.host ? "房费 " + t.fee + " 钻石已退还" : "本场已结束，不计分"}</div>`
        }</div>${Ft(1)}</div>`;
      },
      redeem: () =>
        `<div class="page"><button class="back" data-a="redeemBack">${wt("back", 20)}</button><h1 class="ptitle">储值卡兑换</h1>${zt()}\n    <div class="scard"><h3>钻石储值卡</h3><p>输入 16 位卡密兑换钻石</p><span>XXXX XXXX XXXX XXXX</span>${wt("diamond", 80)}</div>\n    <b class="abs" style="left:16px;top:274px;font-size:15px;line-height:18px">卡密</b><input class="inp cinp ${u.err ? "err" : ""}" data-m="code" maxlength="19" placeholder="请输入 16 位卡密" value="${u.code || ""}" autocomplete="off"><p class="chint ${u.err ? "err" : ""}">${u.err || "每个卡密限兑换 1 次，钻石按面额即时到账，与充值钻石合并使用。"}</p>\n    <div class="bbar"><button class="btn" data-a="redeemGo" style="left:24px;top:14px;width:342px">兑换</button></div>${Ft(1)}</div>`,
      me: () =>
        `<div class="page">${zt()}<div class="prof"><button class="ring" data-a="profile">${gt(f.ava, 48)}</button><div><h2>${f.name}<button data-a="profile">${wt("edit", 16)}</button></h2><button class="uid" data-a="copyId">ID ${f.uid.replace(" ", "")} ${wt("copy", 13)}</button></div></div>\n    <div class="wallet"><span>钻石余额</span><h1>${n(f.dia)}</h1><p>用于房费和快捷语音，不可提现</p><button class="wb1" data-a="recharge">充值</button><button class="wb2" data-a="redeem">储值卡兑换</button></div>\n    <div class="card menu"><button data-a="ledger">${wt("record", 20)}钻石明细<span>房费、充值和兑换记录</span>${wt("arrow", 16, "ar")}</button><button data-a="kf">${wt("service", 20)}联系客服${wt("arrow", 16, "ar")}</button><button data-a="share">${wt("share", 20)}分享给好友${wt("arrow", 16, "ar")}</button><button data-a="agree">${wt("agreement", 20)}用户协议${wt("arrow", 16, "ar")}</button><div>${wt("version", 20)}当前版本<span>v1.0.0</span></div></div>${Wt("me")}${Ft(1)}</div>`,
      ledger() {
        const t = u.f || "all",
          s = f.ledger.filter(
            (s) => "all" === t || ("in" === t ? s.amt > 0 : s.amt < 0),
          ),
          e = f.ledger.filter((t) => t.amt > 0).reduce((t, s) => t + s.amt, 0),
          a = f.ledger.filter((t) => t.amt < 0).reduce((t, s) => t + s.amt, 0),
          o = new Date();
        return `<div class="page"><button class="back" data-a="meBack">${wt("back", 20)}</button><h1 class="ptitle big">钻石明细</h1>${zt()}<div class="scroll" style="top:96px;bottom:0;padding-bottom:30px"><div class="lhead"><u></u><div><span>当前余额</span><b>${n(f.dia)}</b></div><div><span>本月收入</span><b>+${n(e)}</b></div><div><span>本月支出</span><b>${a ? "−" + n(-a) : "0"}</b></div></div>\n    <div style="display:flex;justify-content:space-between;margin-top:16px"><div class="seg lg">${[
          ["all", "全部"],
          ["in", "收入"],
          ["out", "支出"],
        ]
          .map(
            (s) =>
              `<button class="${t === s[0] ? "on" : ""}" data-a="lf" data-v="${s[0]}">${s[1]}</button>`,
          )
          .join(
            "",
          )}</div><button class="mon">${o.getFullYear()}-${String(o.getMonth() + 1).padStart(2, "0")}${wt("arrow", 12)}</button></div>\n    ${s.length ? `<div class="card llist">${s.map((t) => `<div class="lrow"><div><h4>${t.type}</h4><p>${t.t} · ${t.desc}</p></div><div class="rr"><b class="${t.amt > 0 ? "win" : "lose"}">${l(t.amt)}</b><span>余额 ${n(t.bal)}</span></div></div>`).join("")}</div><p class="tip" style="margin-top:14px">仅显示最近 90 天的记录</p>` : '<div class="empty"><i></i><b>暂无钻石变动</b>开房或发送快捷语音后在此显示</div>'}</div>${Ft(1)}</div>`;
      },
    };
  function ss(t, s) {
    const e = t.findIndex((t) => t.me),
      a = t.length > 4;
    return `<table class="ht ${a ? "many" : ""}"><tr><th>局</th>${t.map((t, s) => `<th class="${s === e ? "me" : ""} ${t.left ? "lf" : ""}"><span>${a ? "" : gt(t.ava, 20)}${t.name.slice(0, a ? 2 : 3)}</span>${t.left ? "<i>已退出</i>" : t.from > 1 ? "<i>后加入</i>" : ""}</th>`).join("")}</tr>${s.map((t, s) => `<tr><td>第 ${s + 1} 局</td>${t.map((t, s) => (null == t ? `<td class="na ${s === e ? "me" : ""}">—</td>` : `<td class="${o(t)} ${s === e ? "me" : ""}">${l(t)}</td>`)).join("")}</tr>`).join("")}<tr class="sum"><td>合计</td>${t.map((t, s) => `<td class="${o(t.score)} ${s === e ? "me" : ""} ${l(t.score).length > 7 ? "lg" : ""}">${l(t.score)}</td>`).join("")}</tr></table>`;
  }
  const es = { left: [12, 254], right: [314, 254], top: [163, 88] };
  function as(t, s, e, a = {}) {
    const l = t.seats[s],
      o = a.xy || es[e];
    return l.vac
      ? `<div class="seat p-${e} vac" data-s="${s}" style="left:${o[0]}px;top:${o[1]}px"><div class="hole">+</div><b>空位</b></div>`
      : `<div class="seat p-${e} ${a.on ? "on" : ""} ${l.gone ? "gone" : ""}" data-s="${s}" style="left:${o[0]}px;top:${o[1]}px">${gt(l.ava, 52)}${l.gone ? '<em class="gtag">已退出·代打</em>' : ""}${a.tag ? `<em class="role ${a.tagc || ""}" style="${Qt("lord", "dropIn", 320, 0, It)}">${a.tag}</em>` : ""}<b>${l.name}</b><span class="sc">${l.score > 0 ? "+" : l.score < 0 ? "-" : ""}${n(l.score)}</span>${void 0 !== a.cnt ? `<i class="cnt" style="${Qt("al" + s, "blink", 600, 0, "linear", 3)}">${a.cnt}</i>` : ""}${a.below ? `<div class="wrow">${(a.warns || []).map((t) => `<u class="warn ${t[1] || ""}">${t[0]}</u>`).join("")}</div>` : (a.warns || []).map((t, s) => `<u class="warn ${t[1] || ""}" style="top:${"top" === e ? 20 + 24 * s : 58 + 18 * s}px">${t[0]}</u>`).join("")}</div>`;
  }
  function ns(t, s, e, a, n = 0) {
    if (!t) return "";
    const l = "center" !== s,
      o = (f.room && f.room.g && f.room.g.eff) || {},
      r = (t) => (void 0 !== o[t] ? X[o[t]] : "");
    if ("pass" === t)
      return `<div class="pz ${s}" style="${"left" === s ? `left:${e + 4}px` : "right" === s ? `right:${390 - e + 2}px` : ""};top:${a + (l ? 10 : 14)}px"><span class="pass" style="${Qt("p" + n, "bpop", 160, 0, It)}">不出</span></div>`;
    const i = t.length,
      d =
        0 === n
          ? ""
          : "left" === s
            ? "fromL"
            : "right" === s
              ? "fromR"
              : "fromT";
    let c = 0;
    if (l) {
      const l = Math.ceil(i / 5),
        o = Math.ceil(i / l),
        p = Math.min(22, 49 / Math.max(1, o - 1));
      return [...Array(l).keys()]
        .map((l) => {
          const i = t.slice(l * o, l * o + o),
            f = (i.length - 1) * p + 36,
            u = "left" === s ? e : e - f;
          return i
            .map((t, s) =>
              mt(t, {
                sm: 1,
                tag: r(t),
                st: `position:absolute;left:${u + s * p}px;top:${a + 25 * l}px;z-index:1;${Qt("p" + n, d, 180, 14 * c++)}`,
              }),
            )
            .join("");
        })
        .join("");
    }
    const p = i > 10,
      u = p ? Math.ceil(i / 2) : i,
      h = Math.min(26.5, 257 / Math.max(1, u - 1));
    return (p ? [t.slice(0, u), t.slice(u)] : [t])
      .map((t, s) =>
        ((t, s) => {
          const e = (390 - ((t.length - 1) * h + 43)) / 2;
          return t
            .map((t, a) =>
              mt(t, {
                sm: 1,
                w: 43,
                pc: 0 === n,
                tag: r(t),
                st: `position:absolute;left:${e + a * h}px;top:${s}px;z-index:1;${d ? Qt("p" + n, d, 180, 14 * c++) : ""}`,
              }),
            )
            .join("");
        })(t, a + 30 * s),
      )
      .join("");
  }
  function ls(t, s, e, a, n) {
    const l = t.length,
      o = l > 20 ? Math.ceil(l / 2) : 10,
      r = Math.max(0, l - o),
      i = l - r,
      d = l > 20 ? Math.floor(306 / (o - 1)) : i >= 9 ? 34 : 38,
      c = Math.round((390 - ((i - 1) * d + 68)) / 2);
    let p = null,
      u = 0;
    const h =
        f.room && "ddz" === f.room.game && f.room.g && f.room.g.lz >= 0
          ? f.room.g.lz
          : -1,
      A = (t, a, l) =>
        t
          .map((t, o) => {
            const r = l + o * d,
              i = s.includes(t);
            return (
              (p = [r, a - (i ? 16 : 0)]),
              mt(t, {
                a: e,
                sel: i,
                tag: h >= 0 && S(t) === h ? "癞" : "",
                st: `left:${r}px;top:${a}px;${Qt("deal", "dealIn", 260, 45 * u++)}${n && n.includes(t) ? Qt("lord", "cardDrop", 300, 640) : ""}${i ? Qt("shake", "shake", 240, 0, "linear") : ""}`,
              })
            );
          })
          .join(""),
      v = (r ? A(t.slice(0, r), 16, c) : "") + A(t.slice(r), 60, c);
    return `<div class="hand ${f.room && f.room.auto ? "dimh" : ""}">${v}${a && p ? `<span class="lordtag" style="left:${p[0] + 38}px;top:${p[1] + 4}px;${Qt("deal", "fadeIn", 200, 800)}">地主</span>` : ""}</div>`;
  }
  const os = (t, s, e = "") =>
      `<div class="mei" style="top:${s}px">${gt(t.seats[0].ava, 28)}<b>${t.seats[0].name}</b>${e}<span class="sc">${t.seats[0].score > 0 ? "+" : t.seats[0].score < 0 ? "-" : ""}${n(t.seats[0].score)}</span></div><button class="pill ${t.auto ? "on" : ""}" data-a="auto" style="left:264px;top:${s}px">${wt("auto", 16)}托管</button><button class="pill" data-a="chat" style="left:322px;top:${s}px">${wt("chat", 16)}聊天</button>${t.auto && t.g && "over" !== t.g.ph && "horse" !== t.g.ph && "show" !== t.g.ph ? `<div class="tipbar autot" style="top:${s - 116}px">托管中，由系统代为出牌</div><button class="tbtn or" data-a="auto" style="left:115px;top:${s - 72}px;width:160px">取消托管</button>` : ""}`,
    rs = (t, s = 544, e) => {
      e = e || 2 === t.length;
      const a = t.length,
        n = e ? 116 : a >= 4 ? 72 : 3 === a ? 96 : 160,
        l = e ? 12 : 8,
        o = e ? 112 : a >= 3 ? 63 : 115;
      return t
        .map(
          (t, e) =>
            `<button class="tbtn ${t[1]}" data-a="${t[2]}" ${void 0 !== t[3] ? `data-v="${t[3]}"` : ""} style="left:${o + e * (n + l)}px;top:${s}px;width:${n}px">${t[0]}</button>`,
        )
        .join("");
    },
    is = {
      ddz(t) {
        const s = t.g,
          e = s.hands.length,
          a = s.dk || 1,
          n = void 0 === s.lz ? -1 : s.lz,
          l = 4 === e,
          o = 0 === s.turn && !t.auto,
          r = s.lord >= 0,
          i =
            2 === e
              ? ["me", "left"]
              : l
                ? ["me", "right", "top", "left"]
                : ["me", "right", "left"],
          d = Array(15).fill(0);
        if (r) {
          const t = new Set(s.out.concat(s.hands[0], 2 === e ? s.bottom : []));
          for (let s = 0; s < 54 * a; s++) t.has(s) || d[14 - S(s)]++;
        }
        let c = "";
        if ("bid" === s.ph)
          c = o
            ? Ct() +
              rs([
                ["不叫", "blue", "bid", 0],
                ...[1, 2, 3].map((t) => [
                  t + " 分",
                  t <= s.best ? "gray" : "or",
                  "bid",
                  t,
                ]),
              ])
            : `<div class="waitp"><span>${t.seats[s.turn].name} 叫分中…</span></div>`;
        else if ("double" === s.ph)
          c = s.dblDone[0]
            ? '<div class="waitp"><span>等待其他玩家选择…</span></div>'
            : Ct("left:59px") +
              rs([
                ["不加倍", "blue", "dbl", 0],
                ["加倍", "or", "dbl", 1],
              ]);
        else if ("play" === s.ph && o) {
          const t =
            !s.last ||
            st(s.hands[0], s.last, { lz: n, dk: a, wild: !0 }).length > 0;
          c =
            Ct() +
            rs(
              t
                ? [
                    ["不出", s.last ? "blue" : "gray", "pass"],
                    ["提示", "green", "hint"],
                    ["出牌", "or", "play"],
                  ]
                : [["要不起", "blue", "pass"]],
            );
        }
        const p = r ? 254 : 236,
          f = s.eff || {},
          u = s.bottom.length,
          h = u > 3 ? 28 : 36;
        return `<div class="botc ${u > 3 ? "b8" : ""}">${s.bottom.map((t, s) => (r ? mt(t, { sm: 1, w: h, tag: n >= 0 && S(t) === n ? "癞" : "", st: Qt("lord", "flipIn", 300, s * (u > 3 ? 40 : 80)) }) : `<i class="pkb" style="${u > 3 ? "width:28px;height:39px;" : ""}${Qt("deal", "bpop", 200, 700 + 60 * s, It)}"></i>`)).join("")}</div>\n    ${n >= 0 ? `<div class="lzb" style="${u > 3 ? "left:322px;top:107px" : "left:263px;top:109px"};${Qt("lord", "bpop", 260, 420, It)}">癞子<b>${X[n]}</b></div>` : ""}\n    <div class="info"><span>底分<b>${t.rules.base}</b></span>${r ? `<span>叫分<b>${s.best}</b></span>` : ""}<span>倍数<b class="g" style="${Qt("mul", "pulse", 320)}">×${s.mul}</b></span></div>\n    ${r ? `<div class="counter">${["大", "小", "2", "A", "K", "Q", "J", "10", "9", "8", "7", "6", "5", "4", "3"].map((t, s) => `<div class="${14 - s === n ? "lz" : ""}"><span>${14 - s === n ? "癞" : t}</span><b class="${d[s] ? "" : "z"}">${d[s]}</b></div>`).join("")}</div>` : ""}\n    ${i
          .slice(1)
          .map((e, a) =>
            ((e, a) => {
              const n = s.hands[e].length,
                o = [];
              (r && n <= 2 && n > 0 && o.push([1 === n ? "报单" : "报双"]),
                s.dbl[e] > 1 && o.push(["加倍", "dk"]));
              const i =
                  r || null === s.bids[e]
                    ? ""
                    : s.bids[e]
                      ? s.bids[e] + " 分"
                      : "不叫",
                d = as(t, e, a, {
                  xy: "top" === a ? [163, p - 8] : ["left" === a ? 12 : 314, p],
                  on: s.turn === e && "over" !== s.ph,
                  tag: r ? (e === s.lord ? "地主" : "农民") : "",
                  tagc: e === s.lord ? "lord" : "",
                  cnt: n,
                  warns: o,
                });
              return l
                ? d +
                    ((t, s, e) => {
                      if (!t) return "";
                      const a = p + 109;
                      if ("string" == typeof t)
                        return `<div class="pz" style="${"left" === s ? "left:16px" : "right" === s ? "right:16px" : "left:0;right:0;justify-content:center"};top:${a + 9}px"><span class="pass ${"不出" !== t && "不叫" !== t ? "g" : ""}" style="${Qt(("不出" === t ? "p" : "b") + e, "bpop", 160, 0, It)}">${t}</span></div>`;
                      const n = t.length,
                        l = n > 5 ? 2 : 1,
                        o = Math.ceil(n / l),
                        r = Math.min(19.5, 78 / Math.max(1, o - 1)),
                        i =
                          "left" === s
                            ? "fromL"
                            : "right" === s
                              ? "fromR"
                              : "fromT";
                      let d = 0;
                      return [...Array(l).keys()]
                        .map((n) => {
                          const l = t.slice(n * o, n * o + o),
                            c = (l.length - 1) * r + 36,
                            p =
                              "left" === s
                                ? 16
                                : "right" === s
                                  ? 374 - c
                                  : 195 - c / 2;
                          return l
                            .map((t, s) =>
                              mt(t, {
                                sm: 1,
                                tag: void 0 !== f[t] ? X[f[t]] : "",
                                st: `position:absolute;left:${p + s * r}px;top:${a + 25 * n}px;z-index:1;${Qt("p" + e, i, 180, 14 * d++)}`,
                              }),
                            )
                            .join("");
                        })
                        .join("");
                    })(i || ("pass" === s.plays[e] ? "不出" : s.plays[e]), a, e)
                : d +
                    (i
                      ? `<div class="pz ${a}" style="${"left" === a ? "left:112px" : "right:110px"};top:262px"><span class="pass ${s.bids[e] ? "g" : ""}" style="${Qt("b" + e, "bpop", 160, 0, It)}">${i}</span></div>`
                      : "") +
                    ("left" === a
                      ? ns(s.plays[e], "left", 108, p + 16, e)
                      : ns(s.plays[e], "right", 282, p + 16, e));
            })(a + 1, e),
          )
          .join("")}${ns(s.plays[0], "center", 0, 454)}\n    ${
          s.choose && o
            ? `<div class="choose"><span>选择打法</span>${s.choose
                .map((t, s) => {
                  const e = ((t) => {
                    const s = (t.as || []).filter((t) => t !== n),
                      e = [...new Set(s)].map((t) => X[t]).join("、");
                    return [
                      e ? "癞子当 " + e : "癞子不变",
                      `${"st" === t.t || "ps" === t.t ? `${X[t.r - ("st" === t.t ? t.n : t.n / 2) + 1]} 到 ${X[t.r]}` : "p" === t.t[0] && "l" === t.t[1] ? `${X[t.r - t.m + 1]} 到 ${X[t.r]}` : X[t.r] || ""} ${nt(t)}`.trim(),
                    ];
                  })(t);
                  return `<button class="${0 === s ? "on" : ""}" data-a="way" data-i="${s}"><b>${e[0]}</b><i>${e[1]}</i></button>`;
                })
                .join("")}</div>`
            : ""
        }${c}\n    ${os(t, 616, r ? `<em class="role ${0 === s.lord ? "lord" : ""}">${0 === s.lord ? "地主" : "农民"}</em>` : "")}${ls(s.hands[0], s.sel, "sel", 0 === s.lord, 0 === s.lord ? s.bottom : null)}`;
      },
      dle(t) {
        const s = t.g,
          e = s.hands.length,
          a = 0 === s.turn && !t.auto && "play" === s.ph,
          n = t.rules.lastMax && 1 === s.hands[1 % e].length && a,
          l =
            n &&
            s.last &&
            1 === s.last.n &&
            C(s.hands[0], s.last, t.rules.flush).length > 0,
          o =
            4 === e
              ? {
                  1: ["right", [314, 300], "right", 282, 316],
                  2: ["top", [163, 139], "center", 0, 248],
                  3: ["left", [12, 300], "left", 108, 316],
                }
              : 3 === e
                ? {
                    1: ["right", [314, 254], "right", 282, 270],
                    2: ["left", [12, 254], "left", 108, 270],
                  }
                : { 1: ["top", [163, 139], "center", 0, 250] };
        return `<div class="info" style="top:97px"><span>底分<b>${t.rules.base}</b></span><span>${"ladder" === t.rules.scoring ? "阶梯计分" : "按张计分"}</span>${t.rules.lastMax ? "<span>报单顶大</span>" : ""}</div>\n    ${Object.keys(
          o,
        )
          .map((e) => {
            const a = +e,
              n = o[e],
              l = s.hands[a].length;
            return (
              as(t, a, n[0], {
                xy: n[1],
                on: s.turn === a && "over" !== s.ph,
                cnt: l,
                warns: 1 === l ? [["报单"]] : [],
              }) + ns(s.plays[a], n[2], n[3], n[4], a)
            );
          })
          .join(
            "",
          )}\n    ${ns(s.plays[0], "center", 0, 468)}${s.first && a ? `<div class="tipbar" style="top:662px;left:auto;right:14px;transform:none">首出须包含${J(s.must)}</div>` : n ? `<div class="tipbar red" style="top:497px">${s.last ? "下家仅剩 1 张，单张须出最大牌" : "下家仅剩 1 张：出单张须出最大牌，亦可出对子等"}</div>` : ""}\n    ${
          a
            ? Ct("left:59px") +
              rs(
                [
                  ["不出", s.last && !l ? "blue" : "gray", "pass"],
                  ["出牌", "or", "play"],
                ],
                544,
                1,
              )
            : ""
        }\n    ${os(t, 616)}${ls(s.hands[0], s.sel, "sel")}`;
      },
      sss(t) {
        const s = t.g,
          e = s.hands.length;
        if ("arrange" !== s.ph) {
          const e = s.score,
            a = [
              [16, 146],
              [199, 146],
              [16, 420],
              [199, 420],
            ];
          return `<h1 class="cmp-t">比牌</h1>${s.arrs.map((n, o) => `<div class="cpanel ${e.delta[o] > 0 ? "w" : ""}" ${o ? `data-a="pair" data-i="${o}"` : ""} style="left:${a[o][0]}px;top:${a[o][1]}px">${gt(t.seats[o].ava, 28)}<h5>${t.seats[o].name}${0 === o ? "（我）" : ""}</h5><span class="tot ${e.delta[o] < 0 ? "lose" : ""}" style="${Qt("show", "bpop", 300, 3e3, It)}">${0 === o && !e.delta[o] ? "本局持平" : l(e.delta[o])}</span>${e.shots[o].length ? `<em class="shot" style="${Qt("show", "bpop", 300, 3e3, It)}">打枪 ${e.shots[o].length} 人</em>` : ""}${e.sp && e.sp[o] ? `<div class="spx" style="${Qt("show", "bpop", 320, 300, It)}"><em>特殊牌型</em><b>${e.sp[o].name}</b><span>${e.sp[o].pts} 分 × 底分 ${t.rules.base}</span></div><div class="cl sp13" style="top:176px">${s.hands[o].map((t, s) => mt(t, { sm: 1, st: `left:${9.6 * s}px;${Qt("show", "flipIn", 400, 60 * s)}` })).join("")}</div>` : ["head", "mid", "tail"].map((t, s) => `<div class="cl" style="top:${56 + 68 * s}px">${n[t].map((t, e) => mt(t, { sm: 1, st: `left:${21 * e}px;${Qt("show", "flipIn", 400, 1e3 * s + 40 * e)}` })).join("")}<span style="${Qt("show", "fadeIn", 300, 1e3 * s + 420)}">${q[e.ev[o][s][0]]}</span><b class="${e.lane[o][s] < 0 ? "lose" : "win"}" style="${Qt("show", "fadeIn", 300, 1e3 * s + 420)}">${l(e.lane[o][s])}</b></div>`).join("")}${cs(e.shots.filter((t) => t.includes(o)).length, o)}</div>`).join("")}\n      ${"show" === s.ph ? `<button class="tbtn or" data-a="sssDone" style="left:95px;top:752px;width:200px;${Qt("show", "fadeIn", 300, 3300)}">查看本局结算</button>` : ""}`;
        }
        const a = s.arr,
          n = a.head.concat(a.mid, a.tail),
          o = s.hands[0].filter((t) => !n.includes(t)),
          r = (function (t) {
            return 3 !== t.head.length ||
              5 !== t.mid.length ||
              5 !== t.tail.length
              ? null
              : R(Z(t.tail), Z(t.mid)) < 0
                ? ["tail", "mid"]
                : R(Z(t.mid), K(t.head)) < 0
                  ? ["mid", "head"]
                  : null;
          })(a),
          i = 13 === n.length && !r,
          d = s.done[0],
          c = (t, s, e, n) => {
            const l =
              a[t].length === e ? q[(3 === e ? K(a[t]) : Z(a[t]))[0]] : "待摆";
            return `<div class="lane ${r && r.includes(t) ? "bad" : ""}" data-a="lane" data-k="${t}" style="top:${n}px"><span>${s}</span><b class="${"待摆" === l ? "w" : ""}">${l}</b>${[...Array(e).keys()].map((s) => (void 0 !== a[t][s] ? mt(a[t][s], { w: 52, a: d ? "" : "unplace", st: `position:absolute;left:${76 + 56 * s}px;top:8px` }) : `<i class="slot" style="left:${76 + 56 * s}px"></i>`)).join("")}</div>`;
          },
          p = { head: "头道", mid: "中道", tail: "尾道" },
          f = (t) => q[("head" === t ? K(a[t]) : Z(a[t]))[0]],
          u = Math.max(0, o.length - 7);
        return t.spec
          ? `<div class="others" style="top:150px">${t.seats
              .slice(0, 3)
              .map(
                (t, e) =>
                  `<div>${gt(t.ava, 32)}<b>${t.name}</b><span class="${s.done[e] ? "d" : "ing"}">${s.done[e] ? "已摆好" : "摆牌中"}</span></div>`,
              )
              .join("")}</div>${
              e > 3
                ? `<div class="others" style="top:208px">${t.seats
                    .slice(3)
                    .map(
                      (t, e) =>
                        `<div>${gt(t.ava, 32)}<b>${t.name}</b><span class="${s.done[e + 3] ? "d" : "ing"}">${s.done[e + 3] ? "已摆好" : "摆牌中"}</span></div>`,
                    )
                    .join("")}</div>`
                : ""
            }<h2 class="voidt" style="top:330px">等待所有人摆牌</h2><p class="swn">全员摆牌完成后比牌</p>`
          : `<div class="others">${t.seats
              .slice(1)
              .map(
                (t, e) =>
                  `<div>${gt(t.ava, 32)}<b>${t.name}</b><span class="${s.done[e + 1] ? "d" : "ing"}">${s.done[e + 1] ? "已摆好" : "摆牌中"}</span></div>`,
              )
              .join(
                "",
              )}</div>\n    <h2 class="arr-t">摆牌</h2><span class="arr-s">尾道 ≥ 中道 ≥ 头道</span>${d ? "" : Ct("left:330px;top:156px")}\n    ${c("head", "头道", 3, 216)}${c("mid", "中道", 5, 312)}${c("tail", "尾道", 5, 408)}\n    ${d ? "" : `<div class="recs"><span>推荐 头·中·尾</span>${s.recs ? s.recs.map((t, e) => `<button class="${s.recPick === e ? "on" : ""}" data-a="rec" data-i="${e}">${q[K(t.head)[0]]} ${q[Z(t.mid)[0]]} ${q[Z(t.tail)[0]]}</button>`).join("") : "<span>计算中…</span>"}</div>`}\n    ${r ? `<div class="tipbar" style="top:604px;height:38px;line-height:38px;border-radius:19px;font-size:14px;font-weight:500;padding:0 20px;background:rgba(0,0,0,.55)">${p[r[0]]}${f(r[0])}小于${p[r[1]]}${f(r[1])}，请调整</div>` : !d && o.length ? `<p class="pool-t">待摆的牌 ${o.length} 张 · 选牌后点击牌槽放入</p>` : ""}\n    <div class="pool">${o.map((t, e) => mt(t, { w: 52, a: "pick", sel: s.pick === t, st: `left:${16 + 50 * (e < u ? e : e - u)}px;top:${e < u ? 0 : 44}px;${Qt("deal", "dealIn", 260, 40 * e)}` })).join("")}</div>\n    ${!d && s.sp && s.sp[0] ? `<button class="tbtn gold" data-a="sssSp" style="left:52px;top:704px;width:286px;height:40px;line-height:40px;font-size:15px">按${s.sp[0].name}提交 · 直接得 ${s.sp[0].pts} 分</button>` : ""}${
              d
                ? `<button class="tbtn gray" style="left:52px;top:752px;width:286px">已提交，等待${
                    t.seats
                      .filter((t, e) => !s.done[e])
                      .map((t) => t.name)
                      .join("、") || "比牌"
                  }</button>`
                : `<button class="tbtn ${n.length ? "blue" : "gray"}" data-a="reset" style="left:52px;top:752px;width:132px">重摆</button><button class="tbtn ${i ? "or" : "gray"}" data-a="sssOk" style="left:196px;top:752px;width:156px">确认</button>`
            }`;
      },
      mj(t) {
        const s = t.g,
          e = s.hands.length,
          a = 0 === s.turn && !t.auto && "play" === s.ph,
          n =
            4 === e
              ? {
                  1: ["right", [316, 300]],
                  2: ["top", [163, 88]],
                  3: ["left", [10, 300]],
                }
              : 3 === e
                ? { 1: ["right", [316, 300]], 2: ["left", [10, 300]] }
                : { 1: ["top", [163, 88]] },
          o = (e) => {
            const a = n[e],
              l = [];
            ("void" === s.ph &&
              l.push([s.void[e] >= 0 ? "已定缺" : "选择中", "bk"]),
              "swap" === s.ph &&
                l.push([s.swap.pick[e] ? "已选定" : "选择中", "bk"]),
              s.won[e] && l.push(["已胡", "gd"]),
              s.sc &&
                s.void[e] >= 0 &&
                "void" !== s.ph &&
                l.push(["缺" + rt[s.void[e]], "bk"]),
              e === s.dealer && "void" !== s.ph && l.push(["庄", "dk"]));
            const o = s.melds[e].length
              ? `<div class="abs" style="left:${"top" === a[0] ? a[1][0] - 100 : a[1][0] - 2}px;top:${"top" === a[0] ? a[1][1] + 30 : a[1][1] - 34}px;display:flex;flex-wrap:wrap;gap:2px 4px;width:${"top" === a[0] ? 92 : 70}px;justify-content:${"top" === a[0] ? "flex-end" : "flex-start"}">${s.melds[
                  e
                ]
                  .map((t, a) =>
                    ((t, s) => {
                      const e = "a" === s && !0,
                        a = (a) =>
                          bt(t, {
                            r: 1,
                            w: 14,
                            back: e || ("a" === s && a < 3),
                          });
                      return `<span class="meld">${a(0)}${a(1)}${a(2)}${s && "p" !== s ? bt(t, { r: 1, w: 14, back: e, cls: "m4" }) : ""}</span>`;
                    })(t, ((s.mk && s.mk[e]) || [])[a]),
                  )
                  .join("")}</div>`
              : "";
            return (
              as(t, e, a[0], {
                xy: a[1],
                on: s.turn === e && "play" === s.ph,
                below: "top" !== a[0] || "void" === s.ph || "swap" === s.ph,
                warns: l,
              }) +
              o +
              (s.fx && s.fx.seat === e && "horse" !== s.ph
                ? `<div class="fx" style="left:${a[1][0] - 68}px;right:auto;width:200px;top:${a[1][1] + 14}px;${Qt("fx", "pop", 380, 0, It)}">${s.fx.t}</div>`
                : "")
            );
          },
          r = (t) => {
            const e = 0 === t ? ["me"] : n[t],
              a = s.river[t],
              l =
                s.last && s.last.seat === t && "play" === s.ph
                  ? a.length - 1
                  : -1,
              o = a.slice(-21),
              r = a.length - o.length;
            return `<div class="river">${o
              .map((t, s) => {
                let a, n;
                return (
                  "me" === e[0]
                    ? ((a = 112 + (s % 7) * 24),
                      (n = 475 + 26 * Math.floor(s / 7)))
                    : "top" === e[0]
                      ? ((a = 256 - (s % 7) * 24),
                        (n = 247 - 26 * Math.floor(s / 7)))
                      : "left" === e[0]
                        ? ((a = 82 + (s % 3) * 24),
                          (n = 283 + 26 * Math.floor(s / 3)))
                        : ((a = 237 + (s % 3) * 24),
                          (n = 283 + 26 * Math.floor(s / 3))),
                  bt(t, {
                    r: 1,
                    cls: s + r === l ? "lastd" : "",
                    st: `left:${a}px;top:${n}px;${s + r === l ? Qt("disc", "tileIn", 520) : ""}`,
                  })
                );
              })
              .join("")}</div>`;
          },
          i = ["东", "南", "西", "北"],
          d = {
            0: [29, 52, "b"],
            1: [55, 27, "r"],
            2: [29, 4, "t"],
            3: [5, 27, "l"],
          },
          c = 4 === e ? [0, 1, 2, 3] : 3 === e ? [0, 1, 3] : [0, 2],
          p = `<div class="compass">${s.hands
            .map((t, a) => {
              const n = d[c[a]],
                l = s.turn === a && "play" === s.ph;
              return `<span class="${l ? "on" : ""}" style="left:${n[0]}px;top:${n[1]}px">${((t) => i[(t - s.dealer + e) % e])(a)}</span>${l ? `<i style="${"b" === n[2] ? "left:24px;top:68px;width:24px;height:3px" : "t" === n[2] ? "left:24px;top:1px;width:24px;height:3px" : "l" === n[2] ? "left:1px;top:24px;width:3px;height:24px" : "left:68px;top:24px;width:3px;height:24px"}"></i>` : ""}`;
            })
            .join(
              "",
            )}<b id="cd" ${a || (s.ask && s.ask.pending) ? "" : "data-keep"}>${(a || (s.ask && s.ask.pending), "")}</b></div><div class="wallc">剩 ${s.wall.length} 张${s.horses.length ? " · 马 " + s.horses.length + " 张" : ""}</div>`;
        if ("swap" === s.ph || "swapped" === s.ph) {
          const e = s.swap,
            a = e.pick[0],
            l = e.sel.length;
          return `${Object.keys(n)
            .map((t) => o(+t))
            .join(
              "",
            )}<h2 class="voidt" style="top:330px">${"swapped" === s.ph ? "换三张 · " + e.dir : a ? "已选定，等待其他玩家" : "请选择 3 张同门牌"}</h2><p class="swn">${"swapped" === s.ph ? "换入的牌已加入手牌" : a ? "全员选定后统一交换" : "已选 " + l + " 张"}</p>${"swap" !== s.ph || a ? "" : Ct("left:175px;top:400px") + `<button class="tbtn ${3 === l ? "or" : "gray"}" data-a="swOk" style="left:115px;top:568px;width:160px">确定</button>`}${os(t, 652)}${ds(t)}`;
        }
        if ("void" === s.ph) {
          const e = x.mj.leastSuit(s.hands[0]);
          return `${Object.keys(n)
            .map((t) => o(+t))
            .join(
              "",
            )}<h2 class="voidt">请选择缺门</h2>${rt.map((t, s) => `<button class="vbtn ${s === e ? "vrec" : ""}" data-a="void" data-v="${s}" style="left:${73 + 88 * s}px">${t}${s === e ? "<em>推荐</em>" : ""}</button>`).join("")}${Ct("left:171px;top:570px")}${os(t, 652)}${ds(t)}`;
        }
        let f = "";
        if ("horse" === s.ph && s.hit) {
          const a = s.horses.length,
            n = a > 6 ? 2 : 1,
            o = Math.ceil(a / n),
            r = 195 - (52 * o - 13) / 2,
            i = s.delta[0],
            d = a ? 78 * (n - 1) : -70;
          f = `<div class="mask" style="z-index:5;background:rgba(0,0,0,.45)"></div><div class="hfx">自摸</div>${
            a
              ? `<p class="hsub">翻马 · ${{ dealer: "庄家买马", allin: "一马全中" }[t.rules.horse]} ${a} 马（庄家 ${t.seats[s.dealer].name}）</p>${s.horses
                  .map(
                    (a, n) =>
                      `<div class="hz ${s.hit.marks[n] ? "hit" : "miss"}" style="left:${r + (n % o) * 52}px;top:${343 + 78 * Math.floor(n / o)}px;${Qt("horse", "flipIn", 300, 200 * n)}">${bt(a)}<em>${
                        "allin" === t.rules.horse
                          ? (a < 27 ? (a % 9) + 1 : 10) + " 马"
                          : ((a) => {
                              const n =
                                a < 27
                                  ? (a % 9) % 4
                                  : [0, 1, 2, 3, 1, 2, 3][a - 27];
                              return (
                                s.dealer,
                                n < e
                                  ? t.seats[(s.dealer + n) % e].name
                                  : "空位"
                              );
                            })(a)
                      }</em></div>`,
                  )
                  .join(
                    "",
                  )}<p class="hsum" style="top:${439 + 78 * (n - 1)}px;${Qt("horse", "fadeIn", 300, 200 * a + 150)}">中 ${s.hit.hit} 马，每家付 ${s.hit.amt} 分</p>`
              : `<p class="hsub">${t.seats[s.hit.w].name} 自摸，每家付 ${s.hit.amt} 分</p>`
          }<b class="hnum ${i < 0 ? "lose" : ""}" style="top:${468 + d - (a ? 0 : 60)}px;${Qt("horse", "bpop", 320, 200 * a + 300, It)}">${l(i)}</b>`;
        }
        const u = (s.ask && s.ask.gang) || [],
          h =
            s.ask && (s.ask.hu || s.ask.pong || u.length) && !t.auto
              ? rs(
                  [
                    ...(s.ask.pending ? [["过", "blue", "mjPass"]] : []),
                    ...(s.ask.pong ? [["碰", "green", "mjPong"]] : []),
                    ...u
                      .slice(0, s.ask.hu || s.ask.pong ? 1 : 2)
                      .map((t, s) => [
                        u.length > 1 ? "杠" + it(t.k) : "杠",
                        "green",
                        "mjGang",
                        s,
                      ]),
                    ...(s.ask.hu ? [["胡", "or", "mjHu"]] : []),
                  ].concat(Array(0)),
                  556,
                ).replace(
                  /style="/g,
                  ((A = 0),
                  () => 'style="' + Qt("ask", "btnUp", 220, 40 * A++, It)),
                )
              : "";
        var A;
        let v = "";
        if (a && null !== s.sel && !s.ask) {
          const e = s.hands[0].slice(),
            a = s.selK;
          e.splice(e.lastIndexOf(a), 1);
          const n = [];
          for (let a = 0; a < (s.sc ? 27 : 34); a++)
            ut(e.concat([a]), s.melds[0], x.mj.opt(t, 0)) && n.push(a);
          v = `<div class="tingp">${
            n.length
              ? `打出${it(a)}后听 ${n
                  .slice(0, 5)
                  .map((t) => bt(t, { r: 1 }))
                  .join("")}`
              : `已选${it(a)}`
          }<em>松手不打出</em></div>`;
        } else
          a &&
            0 === s.need &&
            null === s.drawn &&
            !s.ask &&
            (v = '<div class="tingp need">已碰牌，<em>请打出一张牌</em></div>');
        return `${Object.keys(n)
          .map((t) => o(+t) + r(+t))
          .join(
            "",
          )}${r(0)}${"horse" === s.ph ? "" : p}${s.fx && 0 === s.fx.seat && "horse" !== s.ph ? `<div class="fx" style="top:540px;${Qt("fx", "pop", 380, 0, It)}">${s.fx.t}</div>` : ""}${f}${h}${v}${"over" === s.ph && s.flow ? `<div class="mask" style="z-index:5;background:rgba(0,0,0,.35)"></div><div class="flowb" style="${Qt("flow", "fadeIn", 260)}"><b>流局</b><span>${s.sc ? (s.order.length ? "牌墙已摸完，未胡玩家查花猪、查大叫" : "牌墙已摸完，查花猪、查大叫") : s.delta.some((t) => t) ? "无人胡牌，杠分照常结算" : "牌墙已摸完，无人胡牌"}</span></div>` : ""}${s.won[0] && "play" === s.ph ? '<div class="tipbar" style="top:605px;height:39px;line-height:39px;border-radius:20px;font-size:13px;padding:0 18px">您已胡牌，请等待本局结束</div>' : ""}\n    ${os(t, 652, (s.won[0] ? '<span class="vd" style="background:#FFD25E;color:#7A4A00">已胡</span>' : "") + (s.sc && s.void[0] >= 0 ? `<span class="vd">缺${rt[s.void[0]]}</span>` : "") + (0 === s.dealer ? '<span class="vd">庄</span>' : ""))}${ds(t)}`;
      },
    };
  function ds(t) {
    const s = t.g,
      e = s.hands[0].slice(),
      a = 0 === s.turn && null !== s.drawn && "play" === s.ph && !s.won[0],
      n = void 0 === s.wild ? -1 : s.wild;
    let l = null;
    (a && ((l = s.drawn), e.splice(e.lastIndexOf(l), 1)),
      e.sort((t, s) => (t === n ? -1 : t) - (s === n ? -1 : s)));
    const o = "swap" !== s.ph || s.swap.pick[0] ? null : s.swap,
      r = [0, 1, 2].map((t) => e.filter((s) => dt(s) === t).length),
      i = o && o.sel.length ? dt(e[o.sel[0]]) : -1,
      d = "swapped" === s.ph && s.swap.got[0] ? s.swap.got[0].slice() : [],
      c =
        "play" === s.ph &&
        s.sc &&
        s.void[0] >= 0 &&
        s.hands[0].some((t) => dt(t) === s.void[0]),
      p = Math.max(0, e.length - 8),
      f = s.won[0] ? "" : o ? "swSel" : "play" === s.ph ? "mjSel" : "",
      u = (t, e, a, l, p = "") => {
        const u = d.indexOf(t),
          h = u >= 0;
        h && d.splice(u, 1);
        const A = o
          ? r[dt(t)] < 3 || (i >= 0 && dt(t) !== i)
          : c && dt(t) !== s.void[0];
        return bt(t, {
          a: f,
          i: e,
          tag: t === n ? "癞" : "",
          cls:
            ((o ? o.sel.includes(e) : s.sel === e) ? "sel " : "") +
            (A ? "dim " : "") +
            (h ? "got" : ""),
          st: `left:${a}px;top:${l}px;${p}`,
        });
      },
      h = s.mk ? s.mk[0] : [];
    return `<div class="mjhand ${t.auto ? "dimh" : 0 === s.turn && 0 === s.need && "play" === s.ph && null === s.drawn && !s.ask ? "need" : ""}">${e
      .slice(0, p)
      .map((t, s) =>
        u(
          t,
          s,
          8 + 40 * s,
          6,
          Qt("deal", "dealIn", 220, 80 * Math.floor(s / 4)),
        ),
      )
      .join("")}${s.melds[0]
      .map((t, s) => {
        const e = h[s] || "p",
          a = 305 - 82 * s;
        return (
          [0, 1, 2]
            .map((s) =>
              bt(t, {
                w: 26,
                back: "a" === e,
                st: `left:${a + 25 * s}px;top:6px`,
              }),
            )
            .join("") +
          ("p" !== e
            ? bt(t, { w: 26, st: `left:${a + 25}px;top:-3px;z-index:2` })
            : "")
        );
      })
      .join("")}${e
      .slice(p)
      .map((t, s) =>
        u(
          t,
          p + s,
          8 + 40 * s,
          62,
          Qt("deal", "dealIn", 220, 80 * Math.floor((p + s) / 4)),
        ),
      )
      .join(
        "",
      )}${null !== l ? u(l, 99, 343, 62, Qt("draw", "drawIn", 180)) : ""}</div>`;
  }
  const cs = (t, s) =>
      t
        ? [...Array(Math.min(9, 3 * t)).keys()]
            .map(
              (t) =>
                `<i class="bh" style="left:${18 + ((53 * t + 31 * s) % 120)}px;top:${64 + ((71 * t + 17 * s) % 170)}px;${Qt("show", "bpop", 140, 3e3 + 140 * t, It)}"></i>`,
            )
            .join("")
        : "",
    ps = (t, s, e, a = "") =>
      `<div class="mask ${h.fresh ? "in" : ""}" data-a="closeO"></div><div class="sheet ${a} ${h.fresh ? "in" : ""}" style="height:${e}px"><h3 class="sht">${t}</h3><button class="shx" data-a="closeO">${wt("close", 24)}</button>${s}<div class="hbar dk" style="top:${e - 13}px"></div></div>`,
    fs = (t, s, e, a = "warn") =>
      `<div class="mask d6 ${h.fresh ? "in" : ""}"></div><div class="dialog ${h.fresh ? "in" : ""}">${a ? `<i class="dic ${a}">${"ok" === a ? "✓" : "!"}</i>` : ""}<h3>${t}</h3><p>${s}</p><div class="dbtns">${e}</div></div>`,
    us = [
      [10, 1e3],
      [30, 3100],
      [50, 5500],
      [100, 11e3],
    ],
    hs = [
      "打那么重啊？",
      "算你厉害",
      "别偷鸡了",
      "这么嚣张的吗？",
      "演技不错呀",
      "稳一点",
      "抓紧时间",
      "家里有矿？",
      "漂亮",
      "有点东西",
      "有点慌",
      "我看你表演",
      "来点刺激的",
      "看不懂",
      "送你了",
    ],
    As = [
      "乌拉",
      "我要验牌",
      "这谁顶得住",
      "小儿科",
      "杀成这样",
      "爱拼才会赢",
      "牌太瘪了",
      "干得漂亮",
      "哈哈对不住",
      "枪法真好",
      "等到花谢了",
      "承让承让",
      "大哥来了",
      "被老表帅到",
      "想睡碰到枕头",
      "玩颗辣椒",
      "不可能打工",
      "我很大你忍一下",
    ],
    vs =
      '<svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3l4.5-3.8v12.6L7 14.5H4z"/><path d="M15 9a4.2 4.2 0 0 1 0 6M17.6 6.4a8 8 0 0 1 0 11.2"/></svg>',
    ms =
      '<svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="4" width="7" height="16" rx="2"/><path d="M5 9v6M2.5 10.5v3M19 9v6M21.5 10.5v3"/></svg>',
    bs =
      '<svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M9 9l6 6M15 9l-6 6"/></svg>',
    gs = {
      cmp() {
        const t = f.room;
        return `<div class="page tb cmpv"><button class="mbtn" data-a="backRound">${wt("back", 20)}</button><span class="rnd">第 ${t.round}/${t.rules.rounds} 局 · 只读</span>${zt(1)}${is.sss(t)}<p class="tip abs" style="left:0;right:0;top:716px;color:#CFE6D8">点击对手面板查看逐道明细</p>${Ft()}</div>`;
      },
      pair() {
        const t = f.room,
          s = t.g.score,
          e = h.i,
          a = s.pairs.find((t) => 0 === t.i && t.j === e),
          n = a.p.reduce((t, s) => t + s, 0),
          r = n * (a.m || 1) * t.rules.base,
          i = a.mul > 1,
          d = "cmp" === h.from ? "pairBack" : "closeO",
          c = (t, n) =>
            `<div><span>${t}　${q[s.ev[0][n][0]]} 对 ${q[s.ev[e][n][0]]}</span><b class="${o(a.p[n])}">${a.p[n] ? l(a.p[n]) : "平"}</b></div>`;
        if (a.spec) {
          const n = (t) =>
              s.sp[t] ? `${s.sp[t].name} ${s.sp[t].pts} 分` : "普通牌",
            r = a.sp * t.rules.base;
          return `<div class="mask ${h.fresh ? "in" : ""}" data-a="${d}" style="z-index:25"></div><div class="sheet dsheet ${h.fresh ? "in" : ""}" style="z-index:26;height:330px"><h3 class="sht">与${t.seats[e].name}的明细</h3><button class="shx" data-a="${d}">${wt("close", 24)}</button><div class="dscroll"><div class="dg"><div><span>我</span><b>${n(0)}</b></div><div><span>${t.seats[e].name}</span><b>${n(e)}</b></div></div><div class="dg"><div><span>含特殊牌型的对局不比三道，不计牌型加分与打枪</span></div>${t.rules.base > 1 ? `<div><span>底分</span><b>×${t.rules.base}</b></div>` : ""}<div><span>净额</span><b class="${o(r)}">${r ? l(r) : "打平"}</b></div></div></div><div class="hbar dk" style="top:317px"></div></div>`;
        }
        return `<div class="mask ${h.fresh ? "in" : ""}" data-a="${d}" style="z-index:25"></div><div class="sheet dsheet ${h.fresh ? "in" : ""}" style="z-index:26;height:404px"><h3 class="sht">与${t.seats[e].name}的明细</h3><button class="shx" data-a="${d}">${wt("close", 24)}</button><div class="dscroll"><div class="dg">${c("头道", 0)}${c("中道", 1)}${c("尾道", 2)}</div><div class="dg"><div><span>三道净分</span><b>${l(n)}</b></div>${i ? `<div><span>${n > 0 ? "我打枪" : "被打枪"}</span><b>×2</b></div>` : ""}${a.sweep ? "<div><span>全垒打</span><b>×2</b></div>" : ""}${t.rules.base > 1 ? `<div><span>底分</span><b>×${t.rules.base}</b></div>` : ""}<div><span>净额${i || a.sweep ? `　${Math.abs(n)} × ${a.m}` : ""}</span><b class="${o(r)}">${r ? l(r) : "打平"}</b></div></div></div><div class="hbar dk" style="top:391px"></div></div>`;
      },
      round() {
        const t = f.room,
          s = t.res,
          e = t.round >= t.rules.rounds,
          a = (t.seats[0], s.who || t.seats),
          n = t.seats.filter((t) => t.vac).length,
          r = !(!a[0] || !a[0].me);
        t.resK !== t.round &&
          ((t.resK = t.round),
          (t.resAt = Date.now()),
          t.seats.slice(1).forEach((s, e) =>
            setTimeout(
              () => {
                f.room === t && h && "round" === h.n && Dt();
              },
              950 + 1300 * e,
            ),
          ));
        const i =
          "流局" !== s.title && r
            ? s.win
              ? "w"
              : s.delta[0] < 0
                ? "l"
                : "d"
            : "d";
        return `<div class="mask ${h.fresh ? "in" : ""}"></div><div class="rpanel ${h.fresh ? "in" : ""} ${"l" === i ? "lose" : ""}"><div class="rhead ${i}"><h1>${"流局" === s.title ? "流局" : r ? (s.win ? "胜利" : s.delta[0] < 0 ? "失败" : "平局") : "本局结算"}</h1><span class="rp">${"mj" === t.game ? ("流局" === s.title ? (s.sub ? "流局 · " + s.sub : "流局") : t.g && t.g.sc ? "血战到底" : t.g && t.g.order.length ? a[t.g.order[0]].name + " 自摸" : s.title) : "sss" === t.game ? "三道比牌" : s.title} · 第 ${t.round}/${t.rules.rounds} 局</span><p>${s.detail
          .slice(0, 3)
          .map((t) => t[0].replace(/（.*）/, "") + " " + t[1])
          .join(
            "  ·  ",
          )}</p></div>\n    <div class="rth"><span>玩家</span><span>本局 / 累计</span></div><div class="rlist">${t.seats
          .map((e, n) =>
            ((e) => {
              const n = a[e],
                r = s.delta[e],
                i =
                  s.left && s.left[e] && s.left[e].length
                    ? `<div class="left"><span>剩 ${s.left[e].length} 张</span>${s.left[
                        e
                      ]
                        .slice(0, 17)
                        .map((t) => mt(t, { sm: 1, w: 20 }))
                        .join("")}</div>`
                    : e &&
                        s.left &&
                        s.left[e] &&
                        ("ddz" === t.game || "dle" === t.game)
                      ? '<div class="left"><span>已出完</span></div>'
                      : "";
              return `<div class="rrow ${n.me ? "me" : ""}">${gt(n.ava, n.me ? 44 : 40)}<h5>${n.name}${((s) => ("ddz" === t.game && t.g ? `<em class="role ${s === t.g.lord ? "lord" : ""}">${s === t.g.lord ? "地主" : "农民"}</em>` : ""))(e)}${n.left || n.gone ? '<em class="gonem">已退出</em>' : ""}</h5><p>${s.rows[e] ? s.rows[e].desc : ""}</p><b class="d ${o(r)}" data-cu="${r}">${l(r)}</b><span class="t ${o(n.score)}">累计 ${l(n.score)}</span>${i}</div>`;
            })(n),
          )
          .join(
            "",
          )}</div>\n    <button class="rent" data-a="detail"><b>计分明细</b><span>${
          a
            .map((t, e) =>
              e && s.rows[e] && "—" !== s.rows[e].calc
                ? t.name + " " + s.rows[e].calc
                : "",
            )
            .filter(Boolean)
            .join("，") || s.detail.map((t) => t[0] + " " + t[1]).join("，")
        }</span>${wt("arrow", 16)}</button>\n    <div class="rchips">${
          ((c = pe(t)),
          t.seats
            .map((s, e) => {
              if (s.vac)
                return t.spec
                  ? `<button class="vac" data-a="sit" data-i="${e}">＋ 入座</button>`
                  : '<button class="vac" data-a="invite">＋ 邀请补位</button>';
              if (s.me) return "";
              const a = !c.includes(e);
              return `<div class="${a ? "" : "w"}" style="${Qt("in" + e, "bpop", 260, 0, It)}">${gt(s.ava, 20)}${a ? "已准备" : s.joinT ? "已入座" : "未准备"}</div>`;
            })
            .join(""))
        }</div>\n    ${t.spec ? `<button class="btn off">${e ? "牌局结束" : n ? "等待补位" : "下一局即将开始"}</button>` : t.endAfter && !e ? '<button class="btn" data-a="ready">查看战绩</button>' : t.meReady ? `<button class="btn off">已准备，等待${((d = pe(t).map((s) => (t.seats[s].vac ? "新玩家入座" : t.seats[s].name))), d.length > 2 ? d.slice(0, 2).join("、") + " 等" : d.join("、") || "开局")}</button>` : `<button class="btn" data-a="ready">${e ? "查看全场结算" : "准备"}</button>`}<p class="rnote">${t.spec ? (n && !e ? `有空位可入座，<span id="rcd">${Rt()}</span> 内未补齐则本场结束` : "围观中，不参与准备") : t.endAfter && !e ? "已全员同意解散，本场结束" : e ? "已打满 " + t.rules.rounds + " 局" : n ? `缺 ${n} 人，<span id="rcd">${Rt()}</span> 内未补齐则本场结束` : `全员准备后开始第 ${t.round + 1} 局，<span id="rcd">${Rt()}</span> 内未完成则本场结束`}</p></div>${t.spec ? "" : '<div class="dlink abs"><button data-a="askLeave">退出房间</button><i></i><button data-a="askDissolve">申请解散房间</button></div>'}`;
        var d, c;
      },
      detail() {
        const t = f.room,
          s = t.res,
          e = h.fresh;
        h.fresh = !1;
        const a = gs.round();
        h.fresh = e;
        const n = "ddz" === t.game && t.g ? t.g.lord : -1,
          r = t.seats
            .map((t, s) => s)
            .filter((t) => t)
            .concat([0]),
          i = s.who || t.seats;
        return (
          a +
          `<div class="mask ${e ? "in" : ""}" data-a="backRound" style="z-index:22"></div><div class="sheet dsheet ${e ? "in" : ""}" style="z-index:23"><h3 class="sht">计分明细</h3><button class="shx" data-a="backRound">${wt("close", 24)}</button><div class="dscroll"><div class="dg">${s.detail.map((t) => `<div><span>${t[0]}</span><b class="${String(t[1]).length > 14 ? "s" : ""}">${t[1]}</b></div>`).join("")}</div><div class="dg">${r.map((t) => (s.rows[t] ? `<div><span>${i[t].name}${t === n ? "（地主）" : ""}${s.rows[t].calc && "—" !== s.rows[t].calc && "地主" !== s.rows[t].calc ? "　" + s.rows[t].calc : ""}</span><b class="${o(s.delta[t])}">${l(s.delta[t])}</b></div>` : "")).join("")}</div></div><div class="hbar dk" style="top:439px"></div></div>`
        );
      },
      menu() {
        const t = f.room,
          s = t.started,
          e = 0 === t.host;
        return `<div class="mask ${h.fresh ? "in" : ""}" data-a="closeO" style="background:rgba(0,0,0,.6)"></div><div class="pop" style="${s ? "height:378px" : ""}"><button data-a="rules">${wt("rule", 24)}本桌规则</button>${s ? '<button data-a="scores"><svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20V10M10 20V4M15 20v-8M20 20V8"/></svg>本场得分</button>' : ""}<button data-a="snd">${vs}音效<span class="sw ${f.sound ? "on" : ""}"><i></i></span></button><button data-a="vib">${ms}震动<span class="sw ${f.vib ? "on" : ""}"><i></i></span></button>${s ? `<button data-a="home">${wt("home", 24)}返回大厅</button><hr><button class="red" data-a="askLeave"><svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4M15 8l4 4-4 4M19 12H10"/></svg>退出房间</button><button class="red" data-a="askDissolve">${bs}申请解散房间</button>` : `<hr><button class="red" data-a="askDissolve">${bs}${e ? "解散房间" : "离开房间"}</button>`}</div>`;
      },
      rules() {
        const t = Gt("preview" === u.n ? u.room : f.room),
          s = 32 + 50 * Math.ceil(t.length / 2) - 14;
        return ps(
          "本桌规则",
          `<div class="card pcard" style="left:16px;top:66px;width:358px;height:${s}px;border-radius:20px"><div class="rules2 s">${t.map((t) => `<div><span>${t[0]}</span><b>${t[1]}</b></div>`).join("")}</div></div>`,
          66 + s + 68,
        );
      },
      scores() {
        const t = f.room,
          s = t.hist.length,
          e = s ? Math.min(44 + 34 * (s + 1) + 12, 420) : 120;
        return ps(
          "本场得分",
          `<div class="card schist" style="left:16px;top:66px;width:358px;height:${e}px">${s ? ((a = ze(t)), ss(a.seats, a.hist)) : '<p class="tip" style="padding-top:50px">首局尚未结算</p>'}</div>`,
          66 + e + 50,
        );
        var a;
      },
      chat() {
        const t = "v" === h.tab,
          s = t ? 462 : 416,
          e = t ? [12, 122, 246] : [12, 148, 268],
          a = (t ? As : hs)
            .map(
              (s, a) =>
                `<button class="phr ${t ? "v" : ""}" data-a="${t ? "voice" : "say"}" data-i="${a}" style="left:${e[a % 3]}px;top:${78 + 46 * Math.floor(a / 3)}px">${t ? '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#FF7A1A" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="8.6"/><path d="M5.6 8.6h1.7l2.3-1.9v6.6l-2.3-1.9H5.6z" fill="#FF7A1A" stroke="none"/><path d="M11.6 8.2a2.6 2.6 0 0 1 0 3.6M13.2 6.6a4.9 4.9 0 0 1 0 6.8"/></svg>' : '<i class="dot"></i>'}${s}</button>`,
            )
            .join("");
        return `<div class="mask ${h.fresh ? "in" : ""}" data-a="closeO" style="background:rgba(0,0,0,.25)"></div><div class="sheet chatp ${h.fresh ? "in" : ""}" style="height:${s}px"><h3 class="sht">快捷语</h3><button class="shx" data-a="closeO">${wt("close", 24)}</button><hr>${a}<div class="ctabs" style="top:${s - 97}px"><button class="${t ? "" : "on"}" data-a="ctab" data-v="t" style="left:83px">快捷文字</button><button class="${t ? "on" : ""}" data-a="ctab" data-v="v" style="left:239px">快捷语音<small>10 ${xt(14)} /次</small></button></div><div class="hbar dk" style="top:${s - 13}px"></div></div>`;
      },
      voiceAsk: () =>
        fs(
          "发送快捷语音？",
          "每次消耗 10 钻石，确认后不再提示",
          `<button class="btn sec" data-a="closeO">取消</button><button class="btn" data-a="voiceYes" data-i="${h.i}">发送</button>`,
        ),
      join() {
        const t = h.code || "";
        return ps(
          "加入房间",
          `<div class="codebox ${h.err ? "err" : ""}">${[0, 1, 2, 3, 4, 5].map((s) => `<i class="${s === t.length ? "cur" : ""}">${t[s] || ""}</i>`).join("")}</div><p class="tip abs" style="left:0;right:0;top:144px;color:${h.err ? "#FF4D4F" : "#4E565E"}">${h.err || "输入满 6 位自动进入房间"}</p><div class="keys">${["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"].map((t) => `<button class="${"C" === t ? "kc" : "⌫" === t ? "kd" : ""}" data-a="key" data-k="${t}">${"⌫" === t ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-10L3.5 12z"/><path d="M11.5 10l4 4M15.5 10l-4 4"/></svg>' : t}</button>`).join("")}</div>`,
          456,
        );
      },
      recharge() {
        const t = void 0 === h.tier ? 1 : h.tier;
        return ps(
          "钻石充值",
          `<div class="abs" style="left:0;right:0;top:58px;border-top:1px solid #E6ECF2"></div><p class="tip abs" style="left:0;right:0;top:71px;font-size:13px;line-height:17px;color:#4E565E">钻石用于房费和快捷语音，与牌局输赢无关</p><div class="balc">${xt(44)}<span>当前余额</span><b>${n(f.dia)}</b></div><b class="pickt">选择档位</b>${us.map((s, e) => `<button class="tier ${t === e ? "on" : ""}" data-a="tier" data-i="${e}" style="left:${16 + 91.3 * e}px">${e > 1 ? "<em>推荐</em>" : ""}<i class="tg">${xt(28)}</i><b>${n(s[1])}</b><span>${s[0]} U</span></button>`).join("")}<p class="tip abs" style="left:0;right:0;top:372px">人工充值：向客服提供玩家 ID 与档位，付款后由客服充入</p><button class="btn" data-a="contact" data-i="${t}" style="left:16px;top:398px;width:358px">联系客服充值</button><button class="link c" data-a="redeem" style="left:0;right:0;top:454px">使用储值卡兑换</button>`,
          534,
          "rch",
        );
      },
      contact() {
        const t = us[h.i],
          s = h.fresh;
        ((h.fresh = !1), (h.tier = h.i));
        const e = gs.recharge();
        return (
          (h.fresh = s),
          e +
            `<div class="mask d6 ${s ? "in" : ""}" style="z-index:22"></div><div class="dialog cdlg ${s ? "in" : ""}" style="z-index:23"><h3>联系客服充值</h3><div class="kv"><div><span>玩家 ID</span><b>${f.uid.replace(" ", "")}</b><button data-a="copyId">复制</button></div><div><span>充值档位</span><b>${t[0]} U · ${n(t[1])} 钻石</b></div><div><span>客服号</span><b>qipai_kf01</b><button data-a="kf">复制</button></div></div><p>向客服提供玩家 ID 与档位，付款后到账</p><div class="dbtns"><button class="btn sec" data-a="recharge" style="flex:0 0 96px">取消</button><button class="btn" data-a="copyKf" data-i="${h.i}">复制并联系客服</button></div></div>`
        );
      },
      redeemOk: () =>
        fs(
          "兑换成功",
          `到账 ${n(h.amt)} 钻石，当前余额 ${n(f.dia)} 钻石`,
          '<button class="btn" data-a="closeO">知道了</button>',
          "ok",
        ),
      nodia: () =>
        fs(
          "钻石余额不足，请先充值",
          h.voice
            ? `发送快捷语音需 10 钻石，当前余额 ${n(f.dia)} 钻石`
            : `本场房费 ${h.fee} 钻石，当前余额 ${n(f.dia)} 钻石`,
          '<button class="btn sec" data-a="closeO">取消</button><button class="btn" data-a="recharge">去充值</button>',
        ),
      refund: () =>
        fs(
          "房费已退还",
          `首局未完成，${h.fee} 钻石已退还`,
          '<button class="btn" data-a="closeO">知道了</button>',
          "ok",
        ),
      askDissolve() {
        const t = f.room,
          s = t.started;
        return fs(
          s ? "申请解散房间?" : 0 === t.host ? "解散房间?" : "离开房间?",
          s
            ? t.hist.length
              ? "需全员同意，每人每局限申请 1 次"
              : "首局未完成，解散后本场不计分" +
                (0 === t.host ? "，房费退还" : "")
            : 0 === t.host
              ? "解散后房间关闭，其他成员将被移出"
              : "离开后座位释放，可凭房号重新加入",
          `<button class="btn sec" data-a="closeO">取消</button><button class="btn" data-a="dissolve">${s ? "申请" : "确定"}</button>`,
        );
      },
      profile() {
        const t = void 0 === h.ava ? f.ava : h.ava;
        return `<div class="mask ${h.fresh ? "in" : ""}" data-a="closeO"></div><div class="pdlg ${h.fresh ? "in" : ""}"><h3>玩家资料</h3><button class="shx" data-a="closeO">${wt("close", 24)}</button><hr><b class="pl" style="top:70px">修改昵称</b><input class="inp ${h.err ? "err" : ""}" data-m="name" maxlength="10" placeholder="请输入新的昵称" value="${h.name || ""}"><p class="ph ${h.err ? "err" : ""}">${h.err || "*昵称仅支持汉字、字母、数字，长度1–10字符"}</p><b class="pl" style="top:186px">性别</b><div class="seg lg psex">${[
          ["m", "男"],
          ["f", "女"],
        ]
          .map(
            (t) =>
              `<button class="${(h.sex || "m") === t[0] ? "on" : ""}" data-a="pickSex" data-v="${t[0]}">${t[1]}</button>`,
          )
          .join(
            "",
          )}</div><b class="pl" style="top:230px">系统头像</b>${[6, 0, 3, 4, 2, 5, 1, 7].map((s, e) => `<button class="pa ${t === s ? "on" : ""}" data-a="pickAva" data-i="${s}" style="left:${21 + (e % 4) * 85}px;top:${256 + 62 * Math.floor(e / 4)}px">${gt(s, 52)}</button>`).join("")}<b class="pl" style="top:386px">自定义头像</b>${((s = f.custom || []), s.length ? s.map((e, a) => `<button class="pa pc ${t === "c:" + a ? "on" : ""}" data-a="pickAva" data-i="c:${a}" style="left:${21 + a * (s.length >= 4 ? 54 : 85)}px;top:412px">${gt("c:" + a, 52)}</button>`).join("") + `<button class="padd" data-a="upAva" style="left:${21 + s.length * (s.length >= 4 ? 54 : 85)}px">+</button>` : '<i class="pdef"></i><button class="padd" data-a="upAva">+</button>')}<button class="btn" data-a="saveProfile" style="left:49px;top:486px;width:250px">确认</button></div>`;
        var s;
      },
    },
    ys = () => s && !(f.room && f.room.leaving);
  let ws = null,
    xs = null;
  function ks() {
    if (!ys() || !f.sound) return null;
    try {
      if (!ws) {
        const t = window.AudioContext || window.webkitAudioContext;
        if (!t) return null;
        ws = new t();
      }
      return ("suspended" === ws.state && ws.resume(), ws);
    } catch (t) {
      return null;
    }
  }
  function zs(t, s, e = {}) {
    const a = ks();
    if (!a) return;
    const n = a.currentTime + (e.at || 0),
      l = a.createOscillator(),
      o = a.createGain();
    ((l.type = e.type || "sine"),
      l.frequency.setValueAtTime(t, n),
      e.to && l.frequency.exponentialRampToValueAtTime(e.to, n + s),
      o.gain.setValueAtTime(1e-4, n),
      o.gain.exponentialRampToValueAtTime(e.v || 0.15, n + (e.a || 0.006)),
      o.gain.exponentialRampToValueAtTime(1e-4, n + s),
      l.connect(o),
      o.connect(a.destination),
      l.start(n),
      l.stop(n + s + 0.03));
  }
  function Ps(t, s = {}) {
    const e = ks();
    if (!e) return;
    if (!xs) {
      xs = e.createBuffer(1, 2 * e.sampleRate, e.sampleRate);
      const t = xs.getChannelData(0);
      for (let s = 0; s < t.length; s++) t[s] = 2 * Math.random() - 1;
    }
    const a = e.currentTime + (s.at || 0),
      n = e.createBufferSource(),
      l = e.createBiquadFilter(),
      o = e.createGain();
    ((n.buffer = xs),
      (l.type = s.ft || "bandpass"),
      l.frequency.setValueAtTime(s.f || 1500, a),
      s.fto && l.frequency.exponentialRampToValueAtTime(s.fto, a + t),
      (l.Q.value = s.q || 1),
      o.gain.setValueAtTime(s.v || 0.2, a),
      o.gain.exponentialRampToValueAtTime(1e-4, a + t),
      n.connect(l),
      l.connect(o),
      o.connect(e.destination),
      n.start(a, Math.random()),
      n.stop(a + t + 0.03));
  }
  const Is = (t, s, e, a = {}) =>
      t.forEach((t, n) => zs(t, e, { ...a, at: (a.at || 0) + n * s })),
    Bs = {
      tap: () => zs(620, 0.05, { type: "triangle", v: 0.07 }),
      sel: () => {
        (zs(980, 0.035, { type: "triangle", v: 0.06 }),
          Ps(0.02, { f: 3500, v: 0.05 }));
      },
      deal: (t, s = 0.045) => {
        for (let e = 0; e < t; e++)
          Ps(0.035, { f: 2600 + (e % 3) * 300, q: 1.2, v: 0.11, at: e * s });
        Ps(0.16, { f: 1800, fto: 4200, v: 0.1, at: t * s + 0.04 });
      },
      play: (t = 0) => {
        (Ps(0.1, { f: 1500, q: 0.7, v: 0.32, at: t }),
          zs(190, 0.09, { to: 80, v: 0.22, at: t }));
      },
      land: (t = 0) => Ps(0.06, { f: 1200, q: 0.8, v: 0.2, at: t }),
      pass: () => zs(330, 0.11, { to: 210, v: 0.1 }),
      bid: (t) =>
        Is([523, 659, 784].slice(0, t), 0.07, 0.1, {
          type: "triangle",
          v: 0.12,
        }),
      err: () => {
        (zs(210, 0.1, { type: "square", v: 0.05 }),
          zs(160, 0.16, { type: "square", v: 0.05, at: 0.1 }));
      },
      tick: () => zs(1250, 0.03, { type: "square", v: 0.04 }),
      alarm: (t = 0) =>
        [0, 0.16, 0.32].forEach((s) =>
          zs(920, 0.09, { type: "square", v: 0.05, at: t + s }),
        ),
      flip: (t = 0) => Ps(0.05, { f: 2400, q: 1.5, v: 0.16, at: t }),
      prompt: () => Is([784, 1047], 0.08, 0.1, { type: "triangle", v: 0.1 }),
      ready: () => Is([1047, 1397], 0.07, 0.09, { v: 0.08 }),
      coin: (t = 0) => Is([1319, 1760], 0.06, 0.12, { v: 0.09, at: t }),
      chain: () =>
        Is([523, 587, 659, 784, 880, 1047], 0.055, 0.12, {
          type: "triangle",
          v: 0.11,
        }),
      plane: () => {
        (Ps(1.7, { f: 500, fto: 1400, q: 1.6, v: 0.3 }),
          zs(160, 1.5, { to: 620, type: "sawtooth", v: 0.035 }),
          Ps(0.5, { ft: "highpass", f: 2500, v: 0.12, at: 1.45 }));
      },
      bomb: () => {
        (zs(1500, 0.4, { to: 260, type: "sine", v: 0.09 }),
          zs(110, 0.14, { to: 60, v: 0.3, at: 0.38 }));
        for (let t = 0; t < 6; t++)
          Ps(0.03, { f: 5200, q: 3, v: 0.08, at: 0.56 + 0.05 * t });
        (Ps(1.1, { ft: "lowpass", f: 900, fto: 90, v: 0.9, at: 0.86 }),
          zs(95, 0.9, { to: 28, v: 0.7, at: 0.86 }),
          Ps(0.25, { ft: "highpass", f: 3e3, v: 0.2, at: 0.86 }));
      },
      rocket: () => {
        (Ps(0.9, { f: 600, fto: 3200, q: 1.2, v: 0.28 }),
          zs(180, 0.9, { to: 1500, type: "sawtooth", v: 0.05 }),
          Ps(1.3, { ft: "lowpass", f: 1100, fto: 80, v: 0.9, at: 0.9 }),
          zs(80, 1.1, { to: 26, v: 0.7, at: 0.9 }),
          Is([1047, 1319, 1568, 2093], 0.07, 0.3, { v: 0.07, at: 1 }));
      },
      spring: () => {
        (Is([1047, 1319, 1568, 1760, 2093, 2637], 0.11, 0.5, { v: 0.06 }),
          Is([2093, 2637, 3136], 0.09, 0.12, { v: 0.03, at: 1.1 }),
          Is([2637, 2093, 2637], 0.09, 0.12, { v: 0.03, at: 1.6 }));
      },
      win: () => {
        (Is([523, 659, 784, 1047], 0.1, 0.28, { type: "triangle", v: 0.14 }),
          Is([1047, 1319, 1568], 0.001, 0.7, { v: 0.07, at: 0.42 }));
      },
      lose: () => Is([392, 349, 294, 262], 0.2, 0.4, { v: 0.1 }),
      draw: () => Ps(0.04, { f: 3e3, q: 2, v: 0.1 }),
      tile: (t = 0) => {
        (zs(1700, 0.025, { type: "square", v: 0.05, at: t }),
          Ps(0.05, { f: 4200, q: 4, v: 0.22, at: t }),
          zs(240, 0.05, { to: 150, v: 0.12, at: t }));
      },
      pong: () => {
        (Bs.tile(), Bs.tile(0.09));
      },
      hu: () => {
        (zs(196, 1.1, { v: 0.26 }),
          zs(392, 1, { v: 0.13 }),
          zs(587, 0.9, { v: 0.07 }),
          Ps(0.3, { ft: "highpass", f: 5e3, v: 0.08 }));
      },
      gun: (t = 0) => {
        (Ps(0.12, { ft: "highpass", f: 1400, v: 0.45, at: t }),
          zs(170, 0.1, { to: 50, v: 0.3, at: t }));
      },
    },
    js = (t) => {
      if (ys() && f.vib && navigator.vibrate)
        try {
          navigator.vibrate(t);
        } catch (t) {}
    };
  let Qs = 0;
  const Xs = (t) => {
    Qs = Math.max(Qs, Date.now() + t);
  };
  function Ds(t, s) {
    const e = ys() && document.getElementById("fx");
    if (!e) return null;
    const a = document.createElement("div");
    a.innerHTML = t;
    const n = a.firstElementChild;
    return (e.appendChild(n), setTimeout(() => n.remove(), s), n);
  }
  function Ss(t) {
    const s = document.getElementById("stage").getBoundingClientRect(),
      e = t.getBoundingClientRect(),
      a = s.width / 390 || 1;
    return {
      x: (e.left - s.left) / a,
      y: (e.top - s.top) / a,
      w: e.width / a,
      h: e.height / a,
    };
  }
  const Ms = (t) => {
      const s = document.getElementById("app");
      (s.classList.remove("quake"),
        s.offsetWidth,
        s.classList.add("quake"),
        setTimeout(() => s.classList.remove("quake"), t));
    },
    Ts = (t, s) => {
      let e = "";
      for (let a = 0; a < t; a++) e += s(a);
      return e;
    };
  function Ys(t) {
    setTimeout(() => {
      const t = document.querySelector(".info b.g");
      if (!t) return;
      const s = Ss(t);
      (Ds(
        `<em class="fx-x2" style="--tx:${s.x + s.w / 2 - 195}px;--ty:${s.y + s.h / 2 - 470}px">×2</em>`,
        700,
      ),
        Bs.coin(0.5));
    }, t);
  }
  const Vs = {
    chain(t, s = 392) {
      (Xs(700),
        Bs.chain(),
        Ds(
          `<div class="fx-ban" style="top:${s}px"><i></i><b>${t}</b></div>`,
          1e3,
        ));
    },
    plane() {
      (Xs(2200),
        Bs.plane(),
        Ds(
          '<div class="fx-plane"><u class="lb t"></u><u class="lb b"></u><div class="sky"><i class="sl"></i><i class="cld c1"></i><i class="cld c2"></i><i class="jet"></i></div><b class="fx-title sky-t" style="top:372px;animation-delay:1.25s">飞机</b></div>',
          2400,
        ));
    },
    bomb() {
      (Xs(2300),
        Bs.bomb(),
        setTimeout(() => {
          (Ms(520), js(520));
        }, 860),
        Ds(
          `<div class="fx-bomb"><u class="dim"></u><i class="bm"></i><i class="flash"></i><i class="fb f1"></i><i class="fb f2"></i><i class="fb f3"></i><i class="ring r1"></i><i class="ring r2"></i>${Ts(12, (t) => `<i class="ray" style="--a:${30 * t}deg"></i>`)}${Ts(14, (t) => `<i class="deb" style="--x:${Math.round(Math.cos(1.9 * t) * (90 + 9 * t))}px;--y:${Math.round(-60 - 190 * Math.abs(Math.sin(2.3 * t)))}px"></i>`)}<b class="fx-title red" style="top:330px;animation-delay:1s">炸弹</b></div>`,
          2500,
        ),
        Ys(1450));
    },
    rocket() {
      (Xs(2500),
        Bs.rocket(),
        setTimeout(() => {
          (Ms(600), js(600));
        }, 900),
        Ds(
          `<div class="fx-rocket"><u class="dim"></u><i class="rk"></i><i class="gflash"></i><i class="rays"></i><i class="ring r1"></i><i class="ring r2"></i>${Ts(26, (t) => `<i class="gp" style="left:${(67 * t + 20) % 380}px;animation-delay:${1e3 + ((37 * t) % 600)}ms;--d:${1e3 + ((53 * t) % 700)}ms"></i>`)}<b class="fx-title gold" style="top:330px;animation-delay:1.05s">王炸</b></div>`,
          2700,
        ),
        Ys(1650));
    },
    spring(t) {
      (Xs(2700),
        Bs.spring(),
        Ds(
          `<div class="fx-spring"><u class="warm"></u>${[
            [40, 660],
            [70, 590],
            [112, 540],
            [150, 486],
            [118, 430],
            [60, 400],
            [28, 470],
            [350, 200],
            [318, 262],
            [276, 316],
            [236, 362],
            [274, 420],
            [334, 446],
            [364, 372],
            [195, 250],
            [195, 610],
          ]
            .map(
              (t, s) =>
                `<i class="bl" style="left:${t[0] - 30}px;top:${t[1] - 30}px;width:${48 + (s % 3) * 14}px;height:${48 + (s % 3) * 14}px;--dl:${200 + 90 * s}ms"></i>`,
            )
            .join(
              "",
            )}${Ts(22, (t) => `<i class="pt" style="left:${(71 * t + 15) % 380}px;animation-delay:${900 + ((97 * t) % 900)}ms;--x:${(t % 5) * 24 - 48}px;--d:${1500 + ((61 * t) % 800)}ms"></i>`)}<b class="fx-title pink" style="top:350px;animation-delay:1.1s">${t}</b></div>`,
          2900,
        ),
        Ys(1900));
    },
  };
  function Us(t) {
    return document.querySelector(`.seat[data-s="${t}"]`);
  }
  function Hs(t, s) {
    ys() &&
      s &&
      setTimeout(() => {
        const e = 0 === t ? document.querySelector(".mei") : Us(t);
        if (!e) return;
        const a = Ss(e);
        Ds(
          `<b class="fx-float ${s < 0 ? "lose" : ""}" style="left:${0 === t ? a.x + 60 : a.x + a.w / 2 - 40}px;top:${a.y - (0 === t ? 30 : 6)}px">${l(s)}</b>`,
          900,
        );
      }, 40);
  }
  function Rs(t, s, e) {
    ys() &&
      "table" === u.n &&
      setTimeout(() => {
        let a = "left:14px;top:574px",
          n = "l";
        if (t) {
          const s = Us(t);
          if (!s) return;
          const e = Ss(s),
            l = e.x + e.w / 2;
          l > 260
            ? ((a = `left:auto;right:${390 - e.x - 4}px;top:${e.y + 18}px`),
              (n = "r"))
            : (a = `left:${e.x + e.w - 2}px;top:${e.y + (l < 130 ? 18 : 30)}px`);
        }
        (document
          .querySelectorAll(`#fx .bubble[data-s="${t}"]`)
          .forEach((t) => t.remove()),
          Ds(
            `<div class="bubble ${n}" data-s="${t}" style="${a}">${e ? '<i class="wv"><s></s><s></s><s></s></i>' : ""}${s}</div>`,
            2600,
          ),
          Bs.prompt());
      }, 40);
  }
  const Es = (t, s, e, a, n = 0.5) => {
      ys() &&
        s > 0 &&
        Math.random() < n &&
        setTimeout(() => {
          f.room === t && t.g && "table" === u.n && !h && Rs(s, hs[e]);
        }, a);
    },
    Cs = [
      "三",
      "四",
      "五",
      "六",
      "七",
      "八",
      "九",
      "十",
      "J",
      "Q",
      "K",
      "A",
      "二",
      "小王",
      "大王",
    ],
    Js = [
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "j",
      "q",
      "k",
      "a",
      "2",
      "sj",
      "bj",
    ],
    Os = {
      不叫: "bid_0",
      一分: "bid_1",
      两分: "bid_2",
      三分: "bid_3",
      加倍: "double",
      不要: "pass",
      要不起: "cant",
      我就剩两张牌了: "left2",
      我就剩一张牌了: "left1",
      三带一: "t1",
      三带一对: "t2",
      顺子: "straight",
      连对: "pairs",
      飞机: "plane",
      四带二: "f2",
      四带两对: "f4",
      炸弹: "bomb",
      王炸: "rocket",
    },
    Zs = { bid_1: 1, bid_2: 1, bid_3: 1, pair_sj: 1, pair_bj: 1 },
    Ks = {
      ok: !0,
      base:
        ("undefined" != typeof window && window.__MO ? "../../" : "../") +
        "audio/",
      gen: 0,
      cur: null,
      q: Promise.resolve(),
    };
  let qs = [],
    Ns = !1;
  function Gs() {
    try {
      qs = speechSynthesis
        .getVoices()
        .filter((t) => /^zh/i.test(t.lang))
        .sort((t, s) => /zh[-_]CN/i.test(s.lang) - /zh[-_]CN/i.test(t.lang));
    } catch (t) {}
  }
  function Ws(t, s, e, a) {
    if (!ys() || !f.sound || !s) return;
    const n = (function (t) {
        const s = f.room,
          e = s && s.seats[t];
        return !e || e.me || (0 === t && !s.spec)
          ? "f" === f.sex
            ? "f"
            : "m"
          : e.sex || "mfffmmmm"["number" == typeof e.ava ? e.ava % 8 : 0];
      })(t),
      l =
        a ||
        (function (t) {
          if (Os[t]) return "vo_ddz_" + Os[t];
          const s = /^(对|三个)?(.+)$/.exec(t),
            e = s ? Cs.indexOf(s[2]) : -1;
          return e < 0
            ? ""
            : "vo_ddz_" +
                ("对" === s[1]
                  ? "pair_"
                  : "三个" === s[1]
                    ? "triple_"
                    : "single_") +
                Js[e];
        })(s);
    if ("vo_mj_hu" === l && "cantonese" === __mjl()) return;
    if (
      Ks.ok &&
      l &&
      ((t, s) =>
        0 === s.indexOf("vo_ddz_")
          ? !Zs[s.slice(7)]
          : 0 === s.indexOf("vo_mj_"))(n, l)
    )
      return (function (t, s, e) {
        const a =
          Ks.base +
          (0 === s.indexOf("vo_mj_")
            ? "mj/" + __mjl() + "/"
            : "f" === t
              ? "female/"
              : "male/") +
          s +
          ".mp3";
        if (!e) {
          Ks.gen++;
          try {
            Ks.cur && Ks.cur.pause();
          } catch (t) {}
          Ks.q = Promise.resolve();
        }
        const n = Ks.gen,
          __k = /^vo_ddz_left/.test(s);
        Ks.q = Ks.q.then(
          () =>
            new Promise((t) => {
              if ((!__k && n !== Ks.gen) || !f.sound) return t();
              const _el = () => {
                try {
                  const s = new Audio(a);
                  (__k || (Ks.cur = s), (s.onended = s.onerror = () => t()));
                  const e = s.play();
                  e && e.catch && e.catch(() => t());
                } catch (s) {
                  t();
                }
              };
              setTimeout(t, 2600);
              let _c = null;
              try {
                _c = ks();
              } catch (s) {}
              if (!_c || "undefined" == typeof fetch) return _el();
              Ks.buf = Ks.buf || {};
              (
                Ks.buf[a] ||
                (Ks.buf[a] = fetch(a)
                  .then((s) => {
                    if (!s.ok) throw 0;
                    return s.arrayBuffer();
                  })
                  .then(
                    (s) => new Promise((e, r) => _c.decodeAudioData(s, e, r)),
                  ))
              )
                .then((s) => {
                  if ((!__k && n !== Ks.gen) || !f.sound) return t();
                  const e = _c.createBufferSource();
                  ((e.buffer = s),
                    e.connect(_c.destination),
                    __k ||
                      (Ks.cur = {
                        pause() {
                          try {
                            e.stop();
                          } catch (s) {}
                        },
                      }),
                    (e.onended = () => t()),
                    e.start());
                })
                .catch(() => {
                  (delete Ks.buf[a], _el());
                });
            }),
        );
      })(n, l, e);
    if ("undefined" != typeof speechSynthesis)
      try {
        const a = f.room,
          l = a && a.seats[t] ? a.seats[t].ava : 0,
          o = new SpeechSynthesisUtterance(s),
          r = (function (t) {
            const s = /female|Ting|Xiaoxiao|Xiaoyi|Yaoyao|Huihui|Mei|女/i,
              e = /male|Yunxi|Yunyang|Yunjian|Kangkang|Li-?mu|男/i;
            return (
              qs.find((a) =>
                "f" === t ? s.test(a.name) : e.test(a.name) && !s.test(a.name),
              ) ||
              qs[0] ||
              null
            );
          })(n);
        ((o.lang = "zh-CN"),
          r && (o.voice = r),
          (o.rate = 1.3),
          (o.pitch =
            ("f" === n ? 1.3 : 0.8) +
            0.06 * (("number" == typeof l ? l % 3 : 0) - 1)),
          e ||
            (!speechSynthesis.speaking && !speechSynthesis.pending) ||
            speechSynthesis.cancel(),
          speechSynthesis.speak(o));
      } catch (t) {}
  }
  const __r3 = () => Math.floor(3 * Math.random()),
    __bidv = (g, b) => {
      const h = g.bestSeat >= 0;
      return b
        ? h
          ? ["抢地主", !1, "vo_ddz_rob_" + (1 + __r3())]
          : ["叫地主", !1, "vo_ddz_call"]
        : h
          ? ["不抢", !1, "vo_ddz_norob"]
          : ["不叫", !1, "vo_ddz_bid_0"];
    },
    __playv = (g, o, x) => {
      if (g.last && /^(t1|t2|st|ps|pl\d|f2|f4)$/.test(o.t)) {
        const i = __r3();
        return [["大你", "管上", "压死"][i], !1, "vo_ddz_beat_" + (i + 1)];
      }
      return [x];
    },
    __passv = () =>
      [
        ["不要", !1, "vo_ddz_pass"],
        ["要不起", !1, "vo_ddz_cant"],
        ["不要", !1, "vo_ddz_pass_2"],
        ["不要", !1, "vo_ddz_pass_3"],
      ][Math.floor(4 * Math.random())];
  const __sb = {},
    __mjl = () => {
      const r = f.room;
      return r && "sc" === r.tpl ? "sichuan" : "cantonese";
    };
  let __act = "",
    __pl = null;
  function __sx(name, at) {
    if (!ys() || !Ks.ok || !f.sound) return !1;
    const url = Ks.base + (name.indexOf("/") < 0 ? "sfx/" : "") + name + ".mp3",
      d = at || 0;
    let c = null;
    try {
      c = ks();
    } catch (t) {}
    const el = () => {
      try {
        const a = new Audio(url),
          p = a.play();
        p && p.catch && p.catch(() => {});
      } catch (t) {}
    };
    if (!c || "undefined" == typeof fetch) return (setTimeout(el, 1e3 * d), !0);
    (
      __sb[url] ||
      (__sb[url] = fetch(url)
        .then((t) => {
          if (!t.ok) throw 0;
          return t.arrayBuffer();
        })
        .then((t) => new Promise((s, e) => c.decodeAudioData(t, s, e))))
    )
      .then((b) => {
        if (!f.sound) return;
        const s = c.createBufferSource();
        ((s.buffer = b), s.connect(c.destination), s.start(c.currentTime + d));
      })
      .catch(() => {
        (delete __sb[url], setTimeout(el, 1e3 * d));
      });
    return !0;
  }
  const __rn = (p, n) => p + "_" + (1 + Math.floor(n * Math.random())),
    __gm = () => {
      const r = f.room;
      return r ? r.game : "";
    },
    __SF = {
      dle: "deal_1 deal_2 deal_3 pick_1 pick_2 pick_3 hint invalid tick round_win round_lose dle_single_1 dle_single_2 dle_single_3 dle_pair dle_triple dle_five dle_straight dle_flush dle_fullhouse dle_four dle_sflush dle_pass_1 dle_pass_2 dle_last1 dle_turn dle_first dle_lead",
      sss: "deal_1 deal_2 deal_3 pick_1 pick_2 pick_3 hint invalid tick round_win round_lose sss_place_1 sss_place_2 sss_unplace sss_reset sss_confirm sss_open_1 sss_open_2 sss_open_3 sss_lane_win sss_lane_lose sss_lane_tie sss_special sss_gun_1 sss_gun_2 sss_sweep sss_draw",
    },
    __pre = (g) => {
      if (!Ks.ok || "undefined" == typeof fetch) return;
      let c = null;
      try {
        c = ks();
      } catch (t) {}
      c &&
        (__SF[g] || "").split(" ").forEach((n) => {
          const url = Ks.base + "sfx/" + n + ".mp3";
          __sb[url] ||
            ((__sb[url] = fetch(url)
              .then((t) => {
                if (!t.ok) throw 0;
                return t.arrayBuffer();
              })
              .then((t) => new Promise((s, e) => c.decodeAudioData(t, s, e)))),
            __sb[url].catch(() => {
              delete __sb[url];
            }));
        });
    },
    __sshow = (g, seat) => {
      if (!__sx("sss_open_1", 0.25)) return !1;
      0 === seat && __sx("sss_confirm");
      const sc = g.score || {},
        me = !(f.room && f.room.spec),
        sp = sc.sp && sc.sp.some((t) => t);
      sp && __sx("sss_special", 0.05);
      [0, 1, 2].forEach((k) => {
        k && __sx("sss_open_" + (k + 1), 0.25 + k);
        if (me && sc.lane && sc.lane[0] && !(sc.sp && sc.sp[0])) {
          const v = sc.lane[0][k];
          __sx(
            v > 0 ? "sss_lane_win" : v < 0 ? "sss_lane_lose" : "sss_lane_tie",
            0.8 + k,
          );
        }
      });
      return !0;
    },
    __sgun = (g, t) => {
      if (!Ks.ok || !f.sound) return !1;
      const n = Math.min(4, t);
      for (let i = 0; i < n; i++)
        __sx("sss_gun_" + ((i % 2) + 1), 3.25 + 0.42 * i);
      const sc = g.score || {};
      n &&
        sc.pairs &&
        sc.pairs.some((t) => t && t.sweep) &&
        __sx("sss_sweep", 3.35 + 0.42 * n);
      return !0;
    };
  [
    [
      "sel",
      (g) =>
        "sss" === g && "lane" === __act
          ? __sx(__rn("sss_place", 2))
          : "sss" === g && "unplace" === __act
            ? __sx("sss_unplace")
            : __sx(__rn("pick", 3)),
    ],
    [
      "tap",
      (g) =>
        ("dle" === g && "hint" === __act) || ("sss" === g && "rec" === __act)
          ? __sx("hint")
          : "sss" === g && "reset" === __act
            ? __sx("sss_reset")
            : "sss" === g && "sssOk" === __act && Ks.ok,
    ],
    [
      "deal",
      (g, n, sp = 0.045) => {
        if (!__sx("deal_1", 0)) return !1;
        for (let i = 1; i < n; i++) __sx("deal_" + ((i % 3) + 1), i * sp);
        return !0;
      },
    ],
    [
      "play",
      (g, at) => {
        if ("dle" !== g) return !1;
        const q = __pl || { n: 1 };
        return q.n >= 5
          ? Ks.ok && f.sound
          : __sx(
              1 === q.n
                ? __rn("dle_single", 3)
                : 2 === q.n
                  ? "dle_pair"
                  : "dle_triple",
              at,
            );
      },
    ],
    ["land", (g) => "dle" === g && Ks.ok],
    [
      "chain",
      (g) =>
        "dle" === g &&
        __sx(
          [
            "dle_five",
            "dle_straight",
            "dle_flush",
            "dle_fullhouse",
            "dle_four",
            "dle_sflush",
          ][(__pl && __pl.cat) || 0] || "dle_five",
        ),
    ],
    ["pass", (g) => "dle" === g && __sx(__rn("dle_pass", 2))],
    ["alarm", (g, at) => "dle" === g && __sx("dle_last1", at)],
    ["err", (g) => __sx("invalid")],
    ["tick", (g) => __sx("tick")],
  ].forEach(([k, fn]) => {
    const o = Bs[k];
    Bs[k] = (...a) => {
      const g = __gm();
      if (("dle" === g || "sss" === g) && fn(g, ...a)) return;
      return o(...a);
    };
  });
  let __rh = null;
  function __rs(room, kind) {
    const pm =
        room &&
        {
          ddz: { win: "result/win", lose: "result/lose", end: "result/end" },
          dle: { win: "sfx/round_win", lose: "sfx/round_lose" },
          sss: {
            win: "sfx/round_win",
            lose: "sfx/round_lose",
            end: "sfx/sss_draw",
          },
        }[room.game],
      pp = pm && pm[kind];
    if (!pp || !Ks.ok || !f.sound) return !1;
    try {
      __rh && __rh();
    } catch (t) {}
    const url = Ks.base + pp + ".mp3",
      g = room.g;
    let src = null,
      el = null,
      done = !1;
    const stop = () => {
      ((done = !0), clearInterval(iv));
      try {
        src && src.stop();
      } catch (t) {}
      try {
        el && el.pause();
      } catch (t) {}
      __rh === stop && (__rh = null);
    };
    __rh = stop;
    const iv = setInterval(() => {
        (f.room !== room || room.g !== g || !f.sound) && stop();
      }, 250),
      viaEl = () => {
        if (!done)
          try {
            ((el = new Audio(url)), (el.onended = stop));
            const t = el.play();
            t && t.catch && t.catch(() => {});
          } catch (t) {}
      };
    let c = null;
    try {
      c = ks();
    } catch (t) {}
    if (!c || "undefined" == typeof fetch) return (viaEl(), !0);
    fetch(url)
      .then((t) => {
        if (!t.ok) throw 0;
        return t.arrayBuffer();
      })
      .then((t) => new Promise((s, e) => c.decodeAudioData(t, s, e)))
      .then((t) => {
        done ||
          ((src = c.createBufferSource()),
          (src.buffer = t),
          src.connect(c.destination),
          (src.onended = stop),
          src.start());
      })
      .catch(viaEl);
    return !0;
  }
  function Fs(t, s, e) {
    const a = t[s];
    t[s] = function (...t) {
      return e.call(this, (...t) => a.apply(this, t), ...t);
    };
  }
  const Ls = (t, s) => t.seats.map((t, s) => s).filter((t) => t && t !== s);
  function $s(t, s, a, n, l) {
    if (
      (jt("p" + s),
      0 === s ? (js(10), Bs.play(), Bs.land(0.24)) : Bs.play(),
      n > 0 && n <= 2 && (jt("al" + s, 200), Bs.alarm(0.35), 1 === n))
    ) {
      const a = Ls(t, s);
      Es(t, a[e(a.length)], 5, 900, 0.35);
    }
    if (l) {
      const a = Ls(t, s);
      Es(t, a[e(a.length)], [0, 3, 2][e(3)], 1900, 0.6);
    }
  }
  (Fs(x.ddz, "start", function (t, s) {
    return (
      ys() &&
        (Object.keys(Bt).forEach((t) => delete Bt[t]),
        jt("deal"),
        Bs.deal(4 === s.rules.players ? 25 : 17)),
      t(s)
    );
  }),
    Fs(x.ddz, "bid", function (t, s, e, a) {
      const n = s.g,
        l = ys() && "bid" === n.ph && n.turn === e;
      l && (jt("b" + e), a ? Bs.bid(a) : Bs.pass(), Ws(e, ...__bidv(n, a)));
      const o = t(s, e, a);
      return (
        l &&
          s.g === n &&
          n.lord >= 0 &&
          (jt("lord"),
          [0, 1, 2].forEach((t) => Bs.flip(0.08 * t)),
          Bs.prompt(),
          n.lz >= 0 &&
            setTimeout(() => {
              f.room === s &&
                s.g === n &&
                (Bs.coin(), Ut("本局癞子：" + X[n.lz]));
            }, 500)),
        o
      );
    }),
    Fs(x.ddz, "dbl", function (t, s, e, a) {
      return (
        ys() &&
          a &&
          "double" === s.g.ph &&
          !s.g.dblDone[e] &&
          (Bs.coin(), Ws(e, "加倍", !0)),
        t(s, e, a)
      );
    }),
    Fs(x.ddz, "play", function (t, s, e, a, n) {
      const l = s.g;
      if (ys() && "play" === l.ph && l.turn === e) {
        const t = a ? x.ddz.options(s, a) : [],
          o = a && ((n && t.find((t) => t.t === n.t && t.r === n.r)) || t[0]);
        if (a ? o : l.last)
          if (a) {
            const t = "bomb" === o.t || "rocket" === o.t,
              n = l.hands[e].length - a.length;
            ($s(s, e, 0, n, t),
              Ws(
                e,
                ...__playv(
                  l,
                  o,
                  ((t) => {
                    const s = Cs[t.r];
                    return (
                      {
                        single: s,
                        pair: "对" + s,
                        triple: "三个" + s,
                        t1: "三带一",
                        t2: "三带一对",
                        st: "顺子",
                        ps: "连对",
                        pl0: "飞机",
                        pl1: "飞机",
                        pl2: "飞机",
                        f2: "四带二",
                        f4: "四带两对",
                        bomb: "炸弹",
                        rocket: "王炸",
                      }[t.t] || ""
                    );
                  })(o),
                ),
              ),
              (2 !== n && 1 !== n) ||
                Ws(e, 2 === n ? "我就剩两张牌了" : "我就剩一张牌了", !0),
              "bomb" === o.t
                ? (Vs.bomb(), jt("mul", 1500))
                : "rocket" === o.t
                  ? (Vs.rocket(), jt("mul", 1700))
                  : "st" === o.t
                    ? Vs.chain("顺子")
                    : "ps" === o.t
                      ? Vs.chain("连对")
                      : "p" === o.t[0] && "l" === o.t[1] && Vs.plane());
          } else (jt("p" + e), Bs.pass(), Ws(e, ...__passv()));
      }
      return t(s, e, a, n);
    }),
    Fs(x.ddz, "finish", function (t, s, e) {
      const a = s.g,
        n = s.rules;
      if (ys() && n.spring) {
        const t = e === a.lord;
        if (
          t
            ? a.cnt.every((t, s) => s === a.lord || 0 === t)
            : 1 === a.cnt[a.lord]
        ) {
          const e = Math.max(0, Qs - Date.now()) + 350;
          (Xs(e + 2700),
            setTimeout(() => {
              f.room === s && Vs.spring(t ? "春天" : "反春");
            }, e));
        }
      }
      return t(s, e);
    }),
    Fs(x.dle, "start", function (t, s) {
      return (
        ys() &&
          (Object.keys(Bt).forEach((t) => delete Bt[t]),
          jt("deal"),
          __pre("dle"),
          Bs.deal(13)),
        t(s)
      );
    }),
    Fs(x.dle, "step", function (t, s) {
      const r = t(s),
        g = s.g;
      return (
        ys() &&
          g &&
          "play" === g.ph &&
          s.seats[g.turn] &&
          s.seats[g.turn].me &&
          !s.auto &&
          __sx(g.first ? "dle_first" : g.last ? "dle_turn" : "dle_lead"),
        r
      );
    }),
    Fs(x.dle, "play", function (t, s, e, a) {
      const n = s.g;
      if (ys() && "play" === n.ph && n.turn === e)
        if (a) {
          if (!this.legal(s, e, a)) {
            const t = U(a, s.rules.flush),
              l = t && t.cat >= 4;
            __pl = { n: a.length, cat: (t && t.cat) || 0 };
            ($s(s, e, 0, n.hands[e].length - a.length, l),
              t && t.cat && Vs.chain(H[t.cat], 0 === e ? 400 : 330));
          }
        } else
          !n.last ||
            (1 === n.last.n &&
              this.nextOne(s, e) &&
              C(n.hands[e], n.last, s.rules.flush).length &&
              0 === e &&
              !s.auto) ||
            (jt("p" + e), Bs.pass());
      return t(s, e, a);
    }),
    Fs(x.mj, "start", function (t, s) {
      if (ys()) {
        (Object.keys(Bt).forEach((t) => delete Bt[t]), jt("deal"));
        for (let t = 0; t < 4; t++) Bs.tile(0.2 * t);
      }
      return t(s);
    }),
    Fs(x.mj, "draw", function (t, s, e, a) {
      const n = t(s, e, a),
        l = s.g;
      return (
        ys() &&
          "play" === l.ph &&
          l.turn === e &&
          null !== l.drawn &&
          0 === e &&
          (jt("draw"),
          Bs.draw(),
          l.ask &&
            (l.ask.hu || (l.ask.gang && l.ask.gang.length)) &&
            (jt("ask"), Bs.prompt())),
        n
      );
    }),
    Fs(x.mj, "discard", function (t, s, e, a) {
      const n = s.g,
        l = t(s, e, a);
      return (
        ys() &&
          l &&
          (jt("disc"),
          Bs.tile(),
          Ws(
            e,
            ((t) =>
              18 === t
                ? "幺鸡"
                : t < 27
                  ? it(t)
                  : ["东风", "南风", "西风", "北风", "红中", "发财", "白板"][
                      t - 27
                    ])(a),
            !1,
            ((t) =>
              "vo_mj_" +
              (t < 27
                ? ["wan", "tong", "tiao"][(t / 9) | 0] + "_" + ((t % 9) + 1)
                : ["east", "south", "west", "north", "red", "green", "white"][
                    t - 27
                  ]))(a),
          ),
          n.ask && n.ask.pending && (jt("ask"), Bs.prompt(), js(30))),
        l
      );
    }),
    Fs(x.mj, "resolve", function (t, s, e, a, n) {
      const l = s.g,
        o = l.melds.map((t) => t.length),
        r = t(s, e, a, n);
      if (ys() && l.melds.map((t) => t.length).join() !== o.join()) {
        (jt("fx"), Bs.pong());
        const t = l.melds.findIndex((t, s) => t.length !== o[s]);
        t >= 0 && Ws(t, "碰", !1, "vo_mj_pung");
      }
      return r;
    }),
    Fs(x.mj, "kongDone", function (t, s, e, a, n, l) {
      const o = s.g,
        r = o.delta.slice(),
        i = t(s, e, a, n, l);
      return (
        ys() &&
          (jt("fx"),
          Bs.pong(),
          Bs.coin(0.2),
          js(60),
          Ws(e, "杠", !1, "vo_mj_kong"),
          o.delta.forEach((t, s) => Hs(s, t - r[s]))),
        i
      );
    }),
    Fs(x.mj, "swapPick", function (t, s, e, a) {
      const n = s.g,
        l = t(s, e, a);
      if (ys() && "swapped" === n.ph) {
        jt("deal");
        if (!__sx("mj/desk/exchange"))
          for (let t = 0; t < 3; t++) Bs.tile(0.12 * t);
      }
      return l;
    }),
    Fs(x.mj, "afterPong", function (t, s, e) {
      const r = t(s, e);
      return (ys() && 0 === e && !s.auto && (Bs.prompt(), js(30)), r);
    }),
    Fs(x.mj, "toVoid", function (t, s) {
      const r = t(s);
      return (
        ys() && s.g && "void" === s.g.ph && __sx("mj/desk/choose_missing"),
        r
      );
    }),
    Fs(x.mj, "finish", function (t, s, e) {
      return (
        ys() && "流局" === e && (jt("flow"), __sx("mj/desk/draw")),
        t(s, e)
      );
    }),
    Fs(x.mj, "hu", function (t, s, a, n, l, o) {
      const a_sd = null === n || n < 0;
      const r = s.g,
        i = r.delta.slice(),
        d = t(s, a, n, l, o);
      if (ys())
        if (
          (jt("fx"),
          Bs.hu(),
          js(200),
          (a || []).forEach((t, s) =>
            Ws(
              t,
              a_sd ? "自摸" : "胡",
              s > 0,
              a_sd ? "vo_mj_selfdraw" : "vo_mj_hu",
            ),
          ),
          r.delta.forEach((t, s) => Hs(s, t - i[s])),
          "horse" === r.ph)
        )
          (jt("horse", 450),
            __sx("mj/desk/horses", 0.45) ||
              r.horses.forEach((t, s) => Bs.flip(0.45 + 0.2 * s)),
            r.hit && r.hit.hit && Bs.coin(0.45 + 0.2 * r.horses.length + 0.2));
        else {
          const t = Ls(s, a[0]);
          Es(s, t[e(t.length)], [1, 8, 9][e(3)], 700, 0.4);
        }
      return d;
    }),
    Fs(x.sss, "start", function (t, s) {
      return (
        ys() &&
          (Object.keys(Bt).forEach((t) => delete Bt[t]),
          jt("deal"),
          __pre("sss"),
          Bs.deal(13, 0.04)),
        t(s)
      );
    }),
    Fs(x.sss, "submit", function (t, s, e, a) {
      const n = s.g,
        l = n.ph,
        o = t(s, e, a);
      if (ys() && o)
        if ("show" === n.ph && "show" !== l) {
          (jt("show", 250),
            __sshow(n, e) ||
              [0, 1, 2].forEach((t) => {
                for (let s = 0; s < 4; s++) Bs.flip(0.25 + t + 0.05 * s);
              }));
          const t = n.score.shots.reduce((t, s) => t + s.length, 0);
          if (!__sgun(n, t))
            for (let s = 0; s < Math.min(9, 3 * t); s++)
              Bs.gun(3.25 + 0.14 * s);
          t && setTimeout(() => js([40, 100, 40, 100, 40]), 3250);
        } else (0 === e && __sx("sss_confirm")) || Bs.ready();
      return o;
    }));
  const _s = B;
  function te(t) {
    t.seats.forEach((s, e) => {
      e &&
        d(() => {
          f.room === t &&
            ((s.in = !0),
            jt("in" + e),
            Bs.tap(),
            Dt(),
            d(() => {
              ((s.ready = !0), jt("rd" + e), Bs.ready(), Dt());
            }, 600));
        }, 700 * e);
    });
  }
  function se(t, s) {
    (Dt(), Rs(0, t, s));
  }
  function ee() {
    const t = f.room,
      s = t && t.g;
    if (!s || !t.auto) return;
    A = null;
    const e = x[t.game];
    ("ddz" === t.game &&
      ("bid" === s.ph && 0 === s.turn
        ? e.bid(t, 0, e.botBid(s, 0))
        : "double" !== s.ph || s.dblDone[0]
          ? "play" === s.ph && 0 === s.turn && e.autoPlay(t, 0)
          : e.dbl(t, 0, !1)),
      "dle" === t.game && 0 === s.turn && e.autoPlay(t, 0),
      "sss" !== t.game ||
        "arrange" !== s.ph ||
        s.done[0] ||
        e.submit(t, 0, s.recs ? s.recs[0] : G(s.hands[0])),
      "mj" === t.game &&
        ("swap" === s.ph
          ? e.swapPick(t, 0, e.autoSwap(s.hands[0]))
          : "void" === s.ph
            ? Jt.void({ v: e.leastSuit(s.hands[0]) })
            : s.ask && s.ask.pending
              ? (s.ask.hu ? Jt.mjHu : Jt.mjPass)()
              : "play" === s.ph &&
                0 === s.turn &&
                (s.ask && s.ask.hu
                  ? Jt.mjHu()
                  : e.discard(t, 0, e.pick(t, 0)))));
  }
  if (
    ((B = function (t) {
      if (!ys()) return _s(t);
      const s = f.room,
        a = Math.max(
          Qs - Date.now(),
          "ddz" === s.game || "dle" === s.game ? 550 : 0,
        ),
        n = () => {
          (_s(t),
            t.win
              ? (__rs(s, s.spec ? "end" : "win") || Bs.win(),
                (function () {
                  const t = [
                    "#FFD25E",
                    "#FF7A1A",
                    "#5BE08F",
                    "#6DB6FF",
                    "#FF6B8B",
                    "#FFFFFF",
                  ];
                  Ds(
                    `<div class="fx-conf">${Ts(46, (s) => `<i style="left:${e(390)}px;background:${t[s % 6]};width:${5 + e(5)}px;height:${8 + e(8)}px;animation-delay:${e(700)}ms;animation-duration:${1500 + e(900)}ms;--r:${e(720) - 360}deg;--x:${e(120) - 60}px"></i>`)}</div>`,
                    3400,
                  );
                })(),
                js([30, 60, 30]))
              : t.delta[0] < 0
                ? __rs(s, s.spec ? "end" : "lose") || Bs.lose()
                : __rs(s, "end"),
            (function () {
              const t = Date.now() + 380,
                s = () => {
                  const e = Math.min(1, Math.max(0, (Date.now() - t) / 620)),
                    a = 1 - Math.pow(1 - e, 3);
                  (document.querySelectorAll("[data-cu]").forEach((t) => {
                    t.textContent = l(Math.round(+t.dataset.cu * a));
                  }),
                    e < 1 &&
                      h &&
                      ("round" === h.n || "detail" === h.n) &&
                      requestAnimationFrame(s));
                };
              requestAnimationFrame(s);
            })());
        };
      a > 0 ? d(n, a) : n();
    }),
    Object.assign(Jt, {
      nav: (t) => Mt(t.v),
      home: () => {
        const t = f.room;
        (t &&
          t.started &&
          !t.over &&
          "table" === u.n &&
          !t.auto &&
          ((t.auto = !0), d(ee, 300), Ut("已返回大厅，牌局由系统托管")),
          Mt("home"));
      },
      na: () => Ut("演示版暂不支持该选项"),
      closeO: Yt,
      toCreate: (t) => {
        if (f.room && !f.room.over) return Ut("您有未结束的牌局，请先返回房间");
        const s = "mj" === t.g ? "gd" : "ddz" === t.g ? "classic" : t.g;
        Mt("create", { game: t.g, tpl: s, rules: Kt(t.g, s) });
      },
      tpl: (t) => {
        const s = Zt(u.game, u.tpl) === Zt(u.game, t.v);
        ((u.tpl = t.v), s || (u.rules = Kt(u.game, t.v)), Dt());
      },
      opt: (t) => {
        const s = u.rules[t.k];
        ((u.rules[t.k] = "number" == typeof s ? +t.v : t.v),
          4 !== u.rules.players && (u.rules.sweep = !1),
          3 !== u.rules.players && (u.rules.noShuffle = !1),
          Dt());
      },
      sw: (t) =>
        "sweep" !== t.k || (4 === u.rules.players && u.rules.shoot)
          ? "noShuffle" === t.k && 3 !== u.rules.players
            ? Ut("不洗牌仅支持 3 人局")
            : ((u.rules[t.k] = !u.rules[t.k]),
              u.rules.shoot || (u.rules.sweep = !1),
              void Dt())
          : Ut("全垒打需 4 人局并开启打枪"),
      create: () => {
        const t = v[u.rules.rounds];
        if (f.dia < t) return Tt("nodia", { fee: t });
        ((f.room = k(u.game, u.tpl, { ...u.rules }, !0)),
          Mt("wait"),
          te(f.room));
      },
      join: () => {
        if (f.room && !f.room.over) return Ut("您有未结束的牌局，请先返回房间");
        Tt("join", { code: "" });
      },
      key: (t) => {
        let s = h.code || "";
        ("C" === t.k
          ? (s = "")
          : "⌫" === t.k
            ? (s = s.slice(0, -1))
            : s.length < 6 && (s += t.k),
          (h.code = s),
          Dt(),
          6 === s.length &&
            d(() => {
              const t = ["ddz", "mj", "dle", "sss"][e(4)],
                a =
                  "mj" === t ? ["gd", "sc"][e(2)] : "ddz" === t ? "classic" : t,
                n = k(t, a, Kt(t, a), !1);
              ((n.code = s), Mt("preview", { room: n }));
            }, 350));
      },
      sit: () => {
        ((f.room = u.room), Mt("wait"));
      },
      invite: () => Ut("已调起分享（演示版由电脑好友自动加入）"),
      copy: () => Ut("房号已复制"),
      start: () => {
        const t = f.room;
        if (!t.seats.every((s, e) => s.in && (e === t.host || s.ready)))
          return Ut("全员入座并准备后方可开始");
        P();
      },
      iReady: () => {
        const t = f.room;
        t.seats[0].ready ||
          ((t.seats[0].ready = !0),
          Dt(),
          d(() => {
            f.room === t && P();
          }, 1e3));
      },
      backRoom: () => {
        const t = f.room;
        (Mt(t.over ? "final" : t.started ? "table" : "wait"),
          t.res && !t.over && ((h = { n: "round" }), Dt()));
      },
      menu: () => Tt("menu"),
      rules: () => Tt("rules"),
      scores: () => Tt("scores"),
      snd: () => {
        ((f.sound = !f.sound), Dt());
      },
      vib: () => {
        ((f.vib = !f.vib), Dt());
      },
      rng: () => {
        ((u.ro = !u.ro), Dt());
      },
      rngX: () => {
        ((u.ro = !1), Dt());
      },
      rngSet: (t) => {
        ((f.rng = +t.v), (u.ro = !1), Dt());
      },
      palSort: () => {
        ((u.ps = !u.ps), Dt());
      },
      askDissolve: () => Tt("askDissolve"),
      detail: () => Tt("sss" === f.room.game ? "cmp" : "detail"),
      pair: (t) => {
        h && "cmp" === h.n
          ? ((h = { n: "pair", fresh: !0, i: +t.i, from: "cmp" }), Dt())
          : Tt("pair", { i: +t.i });
      },
      pairBack: () => Tt("cmp"),
      naH: () => Ut("无马、一马全中无需设置马数"),
      backRound: () => Tt("round"),
      dissolve: () => {
        (f.room.started && ((h = null), Ut("全员同意，房间解散")), Q());
      },
      ready: () => {
        const t = f.room;
        t && t.res && ((h = null), t.round >= t.rules.rounds ? j("") : I());
      },
      again: () => {
        const t = f.room,
          s = t.fee;
        if (0 === t.host && f.dia < s) return Tt("nodia", { fee: s });
        const e = k(t.game, t.tpl, { ...t.rules }, 0 === t.host);
        ((f.room = e), Mt("wait"), 0 === e.host && te(e));
      },
      sel: (t) => {
        const s = f.room.g,
          e = +t.c,
          a = s.sel.indexOf(e);
        ((s.choose = null), a >= 0 ? s.sel.splice(a, 1) : s.sel.push(e), Dt());
      },
      hint: () => {
        const t = f.room,
          s = t.g;
        let e;
        if (
          ((s.choose = null),
          "ddz" === t.game
            ? (e = s.last
                ? st(s.hands[0], s.last, { lz: s.lz, dk: s.dk, wild: !0 })
                : [et(s.hands[0], { dk: s.dk })])
            : s.last
              ? ((e = C(s.hands[0], s.last, t.rules.flush)),
                1 === s.last.n &&
                  x.dle.nextOne(t, 0) &&
                  (e = e.filter((t) => t[0] === Math.max(...s.hands[0]))))
              : (e = [
                  [
                    s.first
                      ? s.must
                      : x.dle.nextOne(t, 0)
                        ? Math.max(...s.hands[0])
                        : Math.min(...s.hands[0]),
                  ],
                ]),
          !e.length)
        )
          return Ut("无可压过的牌");
        ((s.sel = e[s.hint % e.length].slice()), s.hint++, Dt());
      },
      play: () => {
        const t = f.room,
          s = t.g;
        if (0 !== s.turn || !s.sel.length) return Ut("请选择要出的牌");
        if ("ddz" === t.game) {
          const e = x.ddz.options(t, s.sel);
          if (!e.length)
            return Ut(
              _(s.sel, x.ddz.opt(s)).length ? "无法压过上家" : "牌型不合法",
            );
          if (s.lz >= 0 && e.length > 1 && s.sel.some((t) => S(t) === s.lz))
            return (
              (s.choose = e
                .slice()
                .sort(
                  (t, s) =>
                    ("bomb" === t.t) - ("bomb" === s.t) ||
                    (t.t === s.t ? t.r - s.r : 0),
                )),
              void Dt()
            );
          x.ddz.play(t, 0, s.sel.slice(), e[0]);
        } else {
          const e = x.dle.legal(t, 0, s.sel);
          if (e) return Ut(e);
          x.dle.play(t, 0, s.sel.slice());
        }
      },
      sssSp: () => {
        const t = f.room,
          s = t.g;
        "arrange" === s.ph &&
          !s.done[0] &&
          s.sp[0] &&
          (x.sss.submit(t, 0, null), Ut(`已按${s.sp[0].name}提交`));
      },
      way: (t) => {
        const s = f.room,
          e = s.g,
          a = e.choose && e.choose[+t.i];
        a &&
          0 === e.turn &&
          ((e.choose = null), x.ddz.play(s, 0, e.sel.slice(), a));
      },
      pass: () => {
        const t = f.room,
          s = t.g;
        if (0 === s.turn)
          return s.last
            ? void (
                x[t.game].play(t, 0, null) ||
                Ut("下家仅剩 1 张，有牌可压时须出牌")
              )
            : Ut("本轮由您首出，须出牌");
      },
      bid: (t) => {
        const s = f.room,
          e = s.g,
          a = +t.v;
        if (0 === e.turn && "bid" === e.ph)
          return a && a <= e.best
            ? Ut("叫分须高于当前叫分")
            : void x.ddz.bid(s, 0, a);
      },
      dbl: (t) => x.ddz.dbl(f.room, 0, 1 === +t.v),
      auto: () => {
        const t = f.room;
        ((t.auto = !t.auto),
          Ut(t.auto ? "已进入托管，由系统代打" : "已取消托管"),
          Dt(),
          t.auto && d(ee, 300));
      },
      chat: () => Tt("chat", { tab: "t" }),
      ctab: (t) => {
        ((h.tab = t.v), Dt());
      },
      say: (t) => {
        ((h = null), se(hs[t.i]));
      },
      voice: (t) => {
        if (f.dia < 10) return Tt("nodia", { voice: !0 });
        const s = f.room;
        (g("快捷语音", `${z(s).replace(" · ", " ")} · 房号 ${s.code}`, -10),
          (h = null),
          se(As[t.i], !0),
          Ut("已发送，−10 钻石"),
          Ws(0, As[t.i]));
      },
      voiceYes: (t) => {
        ((f.voiceOk = !0), Jt.voice(t));
      },
      recharge: () => Tt("recharge", { tier: 1 }),
      tier: (t) => {
        ((h.tier = +t.i), Dt());
      },
      contact: (t) => Tt("contact", { i: +t.i }),
      copyKf: (t) => {
        const s = us[+t.i];
        ((h = null),
          Dt(),
          Ut("已复制，请前往平台内联系客服"),
          setTimeout(() => {
            (g("人工充值", `${s[0]} U`, s[1]),
              Dt(),
              Ut(`演示：客服已入账 ${n(s[1])} 钻石`));
          }, 2600));
      },
      fakeTopup: (t) => {
        const s = us[+t.i];
        (g("人工充值", `${s[0]} U`, s[1]),
          (h = null),
          Dt(),
          Ut(`到账 ${n(s[1])} 钻石`));
      },
      redeem: () =>
        Mt("redeem", { code: "", from: "me" === u.n ? "me" : "home" }),
      redeemBack: () => Mt(u.from || "me"),
      redeemGo: () => {
        const t = (u.code || "").replace(/ /g, "");
        if (
          ((f.used = f.used || []),
          !/^[0-9A-Z]{16}$/.test(t) || f.used.includes(t))
        )
          return ((u.err = "卡密无效或已被使用，请核对后重新输入"), Dt());
        (f.used.push(t),
          g("储值卡兑换", `卡密尾号 ${t.slice(-4)}`, 1e3),
          (u.code = ""),
          (u.err = ""),
          Tt("redeemOk", { amt: 1e3 }));
      },
      ledger: () => Mt("ledger"),
      lf: (t) => {
        ((u.f = t.v), Dt());
      },
      meBack: () => Mt("me"),
      rtab: (t) => {
        ((u.tab = t.v), Dt());
      },
      rf: (t) => {
        ((u.f = t.v), Dt());
      },
      role: (t) => {
        ((u.role = t.v), Dt());
      },
      recDetail: (t) => Mt("rec", { i: +t.i }),
      recsBack: () => Mt("recs"),
      profile: () => Tt("profile", { name: "", ava: f.ava, sex: f.sex }),
      pickSex: (t) => {
        ((h.sex = t.v), Dt());
      },
      pickAva: (t) => {
        ((h.ava = /^c:/.test(t.i) ? t.i : +t.i), Dt());
      },
      saveProfile: () => {
        const t = (h.name || "").trim();
        if (t) {
          if (!/^[一-龥A-Za-z0-9]+$/.test(t))
            return ((h.err = "昵称仅支持汉字、字母、数字"), Dt());
          if (t.length > 10) return ((h.err = "昵称最多 10 个字符"), Dt());
          if (p.some((s) => s[0] === t) && t !== f.name)
            return ((h.err = "昵称已被占用，请更换"), Dt());
          ((f.name = t), f.room && (f.room.seats[0].name = t));
        }
        ((f.ava = h.ava),
          (f.sex = "f" === h.sex ? "f" : "m"),
          f.room && (f.room.seats[0].ava = f.ava),
          (h = null),
          Dt(),
          Ut("已保存"));
      },
      copyId: () => Ut("已复制"),
      share: () => Ut("已调起分享"),
      agree: () => Tt("agree"),
      kf: () => Ut("已复制客服号 qipai_kf01"),
      lane: (t, s) => {
        const e = f.room.g,
          a = t.k,
          n = "head" === a ? 3 : 5;
        if (!e.done[0] && null !== e.pick) {
          if (e.arr[a].length >= n) return Ut("该道已摆满");
          (e.arr[a].push(e.pick),
            e.arr[a].sort((t, s) => O(s) - O(t) || s - t),
            (e.pick = null),
            Dt());
        }
      },
      pick: (t) => {
        const s = f.room.g;
        s.done[0] || ((s.pick = s.pick === +t.c ? null : +t.c), Dt());
      },
      unplace: (t) => {
        const s = f.room.g,
          e = +t.c;
        s.done[0] ||
          (["head", "mid", "tail"].forEach(
            (t) => (s.arr[t] = s.arr[t].filter((t) => t !== e)),
          ),
          (s.pick = null),
          Dt());
      },
      rec: (t) => {
        const s = f.room.g,
          e = s.recs[+t.i];
        ((s.arr = {
          head: e.head.slice(),
          mid: e.mid.slice(),
          tail: e.tail.slice(),
        }),
          (s.pick = null),
          Dt());
      },
      reset: () => {
        const t = f.room.g;
        ((t.arr = { head: [], mid: [], tail: [] }), (t.pick = null), Dt());
      },
      sssOk: () => {
        const t = f.room,
          s = t.g;
        if (s.arr.head.length + s.arr.mid.length + s.arr.tail.length < 13)
          return Ut("三道摆满后方可确认");
        x.sss.submit(t, 0, s.arr) ||
          (__sx("invalid"), Ut("牌型倒水，请调整后提交"));
      },
      sssDone: () => x.sss.finish(f.room),
      void: (t) => {
        const s = f.room,
          e = s.g;
        "void" === e.ph &&
          ((A = null),
          (e.void[0] = +t.v),
          (e.ph = "play"),
          x.mj.draw(s, e.turn));
      },
      mjSel: (t) => {
        const s = f.room,
          e = s.g,
          a = +t.k,
          n = +t.i;
        if (!(
          0 !== e.turn ||
          0 !== e.need ||
          "play" !== e.ph ||
          (e.ask && e.ask.pending)
        ))
          return e.sc &&
            dt(a) !== e.void[0] &&
            e.hands[0].some((t) => dt(t) === e.void[0])
            ? Ut(`须先打完缺门牌（${rt[e.void[0]]}）`)
            : void x.mj.discard(s, 0, a);
      },
      mjHu: () => {
        const t = f.room,
          s = t.g;
        s.ask &&
          s.ask.hu &&
          (s.ask.pending
            ? x.mj.resolve(t, s.ask.rons, -1)
            : x.mj.hu(t, [0], -1, null));
      },
      mjGang: (t) => {
        const s = f.room,
          e = s.g,
          a = e.ask && e.ask.gang && e.ask.gang[+t.i || 0];
        a &&
          ((A = null),
          e.ask.pending
            ? x.mj.resolve(s, [], 0, "kong")
            : x.mj.kong(s, 0, a.k, a.type));
      },
      swSel: (t) => {
        const s = f.room.g,
          e = s.swap,
          a = +t.i,
          n = +t.k;
        if ("swap" !== s.ph || e.pick[0]) return;
        const l = s.hands[0],
          o = e.sel.indexOf(a);
        if (o >= 0) e.sel.splice(o, 1);
        else {
          if (l.filter((t) => dt(t) === dt(n)).length < 3)
            return Ut(`${rt[dt(n)]}不足 3 张，不可选择该门`);
          if (
            (e.sel.length && dt(l[e.sel[0]]) !== dt(n) && (e.sel = []),
            e.sel.length >= 3)
          )
            return Ut("已选满 3 张，点击已选牌可取消");
          e.sel.push(a);
        }
        Dt();
      },
      swOk: () => {
        const t = f.room,
          s = t.g,
          e = s.swap;
        if ("swap" === s.ph && !e.pick[0])
          return 3 !== e.sel.length
            ? Ut("请选满 3 张同门牌")
            : void x.mj.swapPick(
                t,
                0,
                e.sel.map((t) => s.hands[0][t]),
              );
      },
      mjPong: () => {
        const t = f.room,
          s = t.g;
        s.ask && s.ask.pong && ((A = null), x.mj.resolve(t, [], 0, "me"));
      },
      mjPass: () => {
        const t = f.room,
          s = t.g;
        if (!s.ask || !s.ask.pending) return;
        A = null;
        const e = s.ask.rons.filter((t) => 0 !== t),
          a = s.ask.pongSeat;
        (s.ask.hu && (s.passHu[0] = !0),
          s.ask.pong && (s.passPong[0] = s.last.k),
          x.mj.resolve(t, e, 0 === a ? -1 : a, !0));
      },
    }),
    s)
  ) {
    !(function () {
      (document.addEventListener(
        "pointerdown",
        () => {
          (ks(),
            (function () {
              if (!Ns && "undefined" != typeof speechSynthesis) {
                Ns = !0;
                try {
                  (Gs(), (speechSynthesis.onvoiceschanged = Gs));
                  const t = new SpeechSynthesisUtterance(" ");
                  ((t.volume = 0), speechSynthesis.speak(t));
                } catch (t) {}
              }
            })());
        },
        !0,
      ),
        document.addEventListener(
          "click",
          (t) => {
            const s = t.target.closest && t.target.closest("[data-a]");
            if (!s) return;
            const e = (__act = s.dataset.a);
            ["sel", "pick", "mjSel", "lane", "unplace"].includes(e)
              ? Bs.sel()
              : "play" !== e && "pass" !== e && "bid" !== e && Bs.tap();
          },
          !0,
        ));
      const t = Jt.play;
      Jt.play = () => {
        const s = f.room,
          e = s.g,
          a = e.hands[0].length,
          n = e.sel.length;
        (t(),
          f.room === s &&
            s.g === e &&
            n &&
            e.hands[0].length === a &&
            "play" === e.ph &&
            !e.choose &&
            (jt("shake"), Bs.err(), js(40), Dt()));
      };
      const s = Jt.iReady;
      s && (Jt.iReady = (...t) => (Bs.ready(), s(...t)));
      let e = null,
        a = 0;
      (document.addEventListener("pointerdown", (t) => {
        const s =
          t.target.closest && t.target.closest(".mjhand .mj[data-a=mjSel]");
        s &&
          ((e = {
            t: s,
            y: t.clientY,
            id: t.pointerId,
            k: +s.dataset.k,
            i: +s.dataset.i,
          }),
          (e.lp = setTimeout(
            ((p) => () => {
              const g = f.room && f.room.g;
              e !== p ||
                p.go ||
                p.t.classList.contains("dim") ||
                !g ||
                0 !== g.turn ||
                0 !== g.need ||
                "play" !== g.ph ||
                (g.ask && g.ask.pending) ||
                ((p.held = !0), (g.sel = p.i), (g.selK = p.k), Dt());
            })(e),
            350,
          )));
      }),
        document.addEventListener(
          "pointermove",
          (t) => {
            if (!e || t.pointerId !== e.id) return;
            const s =
                document.getElementById("stage").getBoundingClientRect().width /
                  390 || 1,
              a = Math.min(0, (t.clientY - e.y) / s);
            a < -4 &&
              (clearTimeout(e.lp),
              (e.t.style.transition = "none"),
              (e.t.style.transform = `translateY(${Math.max(-60, a)}px)`),
              (e.t.style.zIndex = 5),
              (e.go = a < -24),
              e.t.classList.toggle("go", e.go),
              t.preventDefault());
          },
          { passive: !1 },
        ));
      const n = (t) => {
        if (!e || (t && t.pointerId !== e.id)) return;
        const s = e;
        if (
          ((e = null),
          clearTimeout(s.lp),
          s.t.style.transform && (a = Date.now() + 500),
          s.held)
        ) {
          a = Date.now() + 80;
          const g = f.room && f.room.g;
          g &&
            g.sel === s.i &&
            ((g.sel = null), (s.go && "pointerup" === t.type) || Dt());
        }
        if (s.go && "pointerup" === t.type) {
          const t = f.room && f.room.g;
          if (!t) return;
          Jt.mjSel({ k: s.k, i: s.i });
        } else
          s.t.style.transform &&
            ((s.t.style.transition = ""),
            (s.t.style.transform = ""),
            (s.t.style.zIndex = ""),
            s.t.classList.remove("go"));
      };
      (document.addEventListener("pointerup", n),
        document.addEventListener("pointercancel", n),
        document.addEventListener(
          "click",
          (t) => {
            Date.now() < a &&
              t.target.closest &&
              t.target.closest(".mjhand .mj") &&
              ((a = 0), t.stopPropagation(), t.preventDefault());
          },
          !0,
        ));
    })();
    const s = document.documentElement.style;
    (Object.keys(t).forEach((e) => s.setProperty("--" + e, `url(${t[e]})`)),
      s.setProperty("--ic", `url(${t.icons})`));
    let e = null,
      a = 0;
    const n = ".hand .pk[data-a=sel]",
      l = (t) => parseFloat(t.style.left),
      o = (t) => parseFloat(t.style.top),
      r = (t, s) => {
        const e = document.elementFromPoint(t, s);
        return e && e.closest(n);
      },
      i = (t) => {
        const s = Math.min(l(t.a), l(t.b)),
          e = Math.max(l(t.a), l(t.b)),
          a = [o(t.a), o(t.b)];
        return [...document.querySelectorAll(n)].filter(
          (t) => a.includes(o(t)) && l(t) >= s && l(t) <= e,
        );
      },
      d = () =>
        document
          .querySelectorAll(".hand .pk.drag")
          .forEach((t) => t.classList.remove("drag"));
    (document.addEventListener("pointerdown", (t) => {
      const s = t.target.closest && t.target.closest(n);
      !s ||
        ("mouse" === t.pointerType && 0 !== t.button) ||
        ((e = { a: s, b: s, moved: !1, id: t.pointerId }),
        s.classList.add("drag"));
    }),
      document.addEventListener(
        "pointermove",
        (t) => {
          if (!e || t.pointerId !== e.id) return;
          const s = r(t.clientX, t.clientY);
          if (s && s !== e.b) {
            ((e.b = s), (e.moved = !0));
            const t = i(e);
            (document.querySelectorAll(".hand .pk.drag").forEach((s) => {
              t.includes(s) || s.classList.remove("drag");
            }),
              t.forEach((t) => t.classList.add("drag")));
          }
          e.moved && t.preventDefault();
        },
        { passive: !1 },
      ),
      document.addEventListener("pointerup", (t) => {
        if (!e || t.pointerId !== e.id) return;
        const s = e;
        e = null;
        const n = f.room && f.room.g;
        if (((a = Date.now() + 600), !n || !n.sel)) return d();
        ((s.moved ? i(s) : [s.a]).forEach((t) => {
          const s = +t.dataset.c,
            e = n.sel.indexOf(s);
          e >= 0 ? n.sel.splice(e, 1) : n.sel.push(s);
        }),
          Dt());
      }),
      document.addEventListener("pointercancel", () => {
        ((e = null), d());
      }),
      document.addEventListener(
        "click",
        (t) => {
          Date.now() < a &&
            t.target.closest &&
            t.target.closest(n) &&
            ((a = 0), t.stopPropagation(), t.preventDefault());
        },
        !0,
      ),
      document.addEventListener("click", (t) => {
        const s = t.target.closest("[data-a]");
        if (!s || !s.dataset.a) return;
        const e = Jt[s.dataset.a];
        e && (t.stopPropagation(), e(s.dataset, s));
      }),
      document.addEventListener("input", (t) => {
        const s = t.target.dataset.m;
        s &&
          ("code" !== s ||
            h ||
            (t.target.value = t.target.value
              .toUpperCase()
              .replace(/[^0-9A-Z]/g, "")
              .slice(0, 16)
              .replace(/(.{4})(?=.)/g, "$1 ")),
          ((h || u)[s] = t.target.value));
      }));
    const c = () => {
      const t = Math.min(innerWidth / 390, innerHeight / 844, 1.6),
        s = document.getElementById("stage");
      ((s.style.transform = `scale(${t})`),
        (s.style.left = (innerWidth - 390 * t) / 2 + "px"),
        (s.style.top = (innerHeight - 844 * t) / 2 + "px"));
    };
    (addEventListener("resize", c), c(), setInterval(Et, 250), Dt());
  }
  const ae = (t) =>
      p.filter((s) => s[0] !== f.name && !t.seats.some((t) => t.name === s[0])),
    ne = (t) => {
      try {
        s && void 0 !== Bs && t();
      } catch (t) {}
    },
    le = "qipai-demo-v2",
    oe = [
      "dia",
      "name",
      "ava",
      "sex",
      "uid",
      "ledger",
      "recs",
      "sound",
      "vib",
      "used",
      "kicked",
      "custom",
      "customAt",
      "rng",
    ];
  let re = 0;
  function ie() {
    if (s && !de)
      try {
        const t = {};
        (oe.forEach((s) => (t[s] = f[s])),
          (t.ledger = (f.ledger || []).slice(0, 200)),
          (t.recs = (f.recs || []).slice(0, 60)),
          localStorage.setItem(le, JSON.stringify(t)));
      } catch (t) {}
  }
  const de = s && (/[?&]fresh\b/.test(location.search) || !!window.__MO);
  function ce() {
    s && !de && (clearTimeout(re), (re = setTimeout(ie, 400)));
  }
  const pe = (t) =>
    t.seats
      .map((t, s) => s)
      .filter(
        (s) =>
          s &&
          (t.seats[s].vac ||
            (t.seats[s].joinT
              ? Date.now() - t.seats[s].joinT < 900
              : Date.now() - (t.resAt || 0) <
                ((t, s) => 900 + 1300 * (s - 1))(0, s))),
      );
  ((Jt.ready = () => {
    const t = f.room;
    if (!t || !t.res) return;
    const s = () => t.endAfter || t.round >= t.rules.rounds;
    function e() {
      if (f.room === t && t.res && !t.over && t.meReady) {
        if (pe(t).length) return d(e, 300);
        (Dt(), d(a, 250));
      }
    }
    function a() {
      if (f.room === t && t.res && !t.over) {
        if (!s() && t.seats.some((t) => t.vac))
          return ((t.meReady = !0), d(e, 300));
        if (((h = null), (t.meReady = !1), t.endAfter)) return j("提前结束");
        t.round >= t.rules.rounds ? j("") : I();
      }
    }
    if (s()) return a();
    if (!t.meReady) {
      if (!pe(t).length) return a();
      ((t.meReady = !0), ne(() => Bs.ready()), Dt(), d(e, 300));
    }
  }),
    (Jt.earlyGo = () => {
      ((h = null), j("提前结束"));
    }),
    (gs.early = () =>
      fs(
        "牌局结束",
        `${f.room.seats.some((t) => t.vac) ? "未补齐人数" : "有玩家未准备"}，按已完成的 ${f.room.hist.length} 局结算`,
        '<button class="btn" data-a="earlyGo">查看战绩</button>',
      )));
  let fe = 0;
  function ue(t) {
    const s = f.room;
    if (!s || !s.started || s.over) return;
    const a = (h = {
      n: "vote",
      fresh: !0,
      by: t,
      votes: s.seats.map((s, e) => (e === t || s.gone || s.vac ? "yes" : "")),
      end: Date.now() + 6e4,
    });
    (Dt(),
      a.votes.every((t) => "yes" === t) &&
        setTimeout(() => {
          h === a &&
            (s.res
              ? ((h = null), j("提前结束"))
              : ((s.endAfter = !0),
                (h = null),
                Dt(),
                Ut("全员同意，本局结束后解散")));
        }, 750),
      s.seats.forEach((s, n) => {
        n === t ||
          0 === n ||
          s.gone ||
          s.vac ||
          setTimeout(
            () => {
              h === a && he(n, Math.random() < 0.88);
            },
            900 + e(2200),
          );
      }),
      clearInterval(fe),
      (fe = setInterval(() => {
        if (h !== a) return clearInterval(fe);
        const s = document.getElementById("vcd"),
          e = Math.max(0, Math.ceil((a.end - Date.now()) / 1e3));
        (s && (s.textContent = e), e || 0 === t || a.votes[0] || he(0, !1));
      }, 500)));
  }
  function he(t, s) {
    const e = f.room,
      a = h;
    if (!e || !a || "vote" !== a.n || a.votes[t]) return;
    ((a.votes[t] = s ? "yes" : "no"),
      ne(() => (s ? Bs.ready() : Bs.pass())),
      Dt());
    const n = () => {
      ((h = e.res && !e.over ? { n: "round" } : null), Dt());
    };
    s
      ? a.votes.every((t) => "yes" === t) &&
        setTimeout(() => {
          h === a &&
            (e.res
              ? ((h = null), j("提前结束"))
              : ((e.endAfter = !0), n(), Ut("全员同意，本局结束后解散")));
        }, 750)
      : setTimeout(() => {
          h === a &&
            (n(), Ut(`${0 === t ? "您" : e.seats[t].name}拒绝解散，牌局继续`));
        }, 650);
  }
  ((Jt.dissolve = () => {
    const t = f.room;
    if (t) {
      if (!t.started) {
        const s = 0 === t.host;
        return (
          c(),
          (f.room = null),
          Mt("home"),
          void Ut(s ? "房间已解散" : "已离开房间")
        );
      }
      if (((t.disBy = t.disBy || {}), t.disBy[t.round]))
        return (
          (h = t.res ? { n: "round" } : null),
          Dt(),
          Ut("本局已申请过解散")
        );
      if (t.endAfter)
        return (
          (h = t.res ? { n: "round" } : null),
          Dt(),
          Ut("已全员同意，本局结束后解散")
        );
      ((t.disBy[t.round] = !0), ue(0));
    }
  }),
    (Jt.voteYes = () => he(0, !0)),
    (Jt.voteNo = () => he(0, !1)),
    (gs.vote = () => {
      const t = f.room,
        s = h,
        e = 0 === s.by,
        a = Math.max(0, Math.ceil((s.end - Date.now()) / 1e3)),
        n = !e && !s.votes[0];
      return `<div class="mask d6 ${s.fresh ? "in" : ""}"></div><div class="dialog vdlg ${s.fresh ? "in" : ""}"><h3>${e ? "您" : t.seats[s.by].name}申请解散房间</h3><p>全员同意后，本局结束即解散</p><div class="vchips">${t.seats.map((t, e) => (e === s.by || t.vac ? "" : `<div class="${s.votes[e]}">${gt(t.ava, 24)}${t.gone ? "已退出" : "yes" === s.votes[e] ? "同意" : "no" === s.votes[e] ? "拒绝" : "未选择"}</div>`)).join("")}</div>${n ? `<div class="dbtns"><button class="btn sec" data-a="voteNo">拒绝</button><button class="btn" data-a="voteYes">同意</button></div><p class="vtip"><span id="vcd">${a}</span> 秒内未选择视为拒绝</p>` : `<p class="vtip">${e ? "等待其他玩家表态" : "已表态，等待其他玩家"}，剩 <span id="vcd">${a}</span> 秒</p>`}</div>`;
    }),
    (gs.askDissolve = () => {
      const t = f.room,
        s = t.started,
        e = 0 === t.host;
      return fs(
        s ? "申请解散房间？" : e ? "解散房间？" : "离开房间？",
        s
          ? "需全员同意，每人每局限申请 1 次"
          : e
            ? "解散后好友需重新加入"
            : "离开后座位释放，可凭房号重新加入",
        `<button class="btn sec" data-a="closeO">取消</button><button class="btn" data-a="dissolve">${s ? "申请" : e ? "解散" : "离开"}</button>`,
      );
    }),
    (gs.voidRound = () =>
      fs(
        "本局作废",
        "服务异常，本局不计分，牌局结束",
        `<button class="btn" data-a="voidGo">${f.room.hist.length ? "查看战绩" : "知道了"}</button>`,
      )),
    (Jt.voidGo = () => {
      const t = f.room;
      ((h = null), t.hist.length ? j("本局作废") : Q());
    }));
  const Ae = gs.menu;
  ((gs.menu = () => {
    const t = f.room;
    if (t.spec)
      return `<div class="mask ${h.fresh ? "in" : ""}" data-a="closeO" style="background:rgba(0,0,0,.6)"></div><div class="pop" style="height:140px"><button data-a="rules">${wt("rule", 24)}本桌规则</button><hr><button data-a="specLeave">${wt("home", 24)}返回大厅</button></div>`;
    if (t.started) return Ae();
    const s = 0 === t.host,
      e = `<button data-a="snd">${vs}音效<span class="sw ${f.sound ? "on" : ""}"><i></i></span></button><button data-a="vib">${ms}震动<span class="sw ${f.vib ? "on" : ""}"><i></i></span></button>`;
    return `<div class="mask ${h.fresh ? "in" : ""}" data-a="closeO" style="background:rgba(0,0,0,.6)"></div><div class="pop" style="height:${s ? 328 : 228}px"><button data-a="rules">${wt("rule", 24)}本桌规则</button>${s ? '<button data-a="members" data-m="trans"><svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h15l-4-4M20 15H5l4 4"/></svg>转让房主</button><button data-a="members" data-m="kick"><svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="8.5" r="3.5"/><path d="M3.5 19.5c0-3.3 2.7-5.5 6-5.5 1.6 0 3 .5 4.1 1.3M16 17h5"/></svg>移出成员</button>' : ""}${e}<hr><button class="red" data-a="askDissolve">${bs}${s ? "解散房间" : "离开房间"}</button></div>`;
  }),
    (Jt.members = (t) => Tt("members", { mode: t.m })),
    (gs.members = () => {
      const t = f.room,
        s = "kick" === h.mode,
        e = t.seats
          .map((t, s) => ({ s: t, i: s }))
          .filter((t) => t.i && t.s.in);
      return ps(
        s ? "移出成员" : "转让房主",
        e.length
          ? `<div class="card mlist" style="left:16px;top:66px;width:358px">${e.map((t) => `<div>${gt(t.s.ava, 40)}<b>${t.s.name}</b><button class="${s ? "red" : ""}" data-a="${s ? "kickGo" : "transGo"}" data-i="${t.i}">${s ? "移出" : "转让"}</button></div>`).join("")}</div>`
          : '<p class="tip abs" style="left:0;right:0;top:130px">房间内暂无其他成员</p>',
        300,
      );
    }),
    (Jt.transGo = (t) => {
      const s = f.room,
        e = +t.i,
        a = s.seats[e];
      a &&
        a.in &&
        ((s.host = e),
        (a.ready = !0),
        (s.seats[0].ready = !1),
        (h = null),
        Dt(),
        Ut(`房主已转让给${a.name}`));
    }),
    (Jt.kickGo = (t) => {
      const s = f.room,
        a = +t.i,
        n = s.seats[a];
      if (!n || !n.in) return;
      const l = n.name;
      ((n.in = !1),
        (n.ready = !1),
        (n.off = 0),
        (h = null),
        Dt(),
        Ut(`已将${l}移出房间`),
        d(() => {
          if (f.room !== s || s.started || n.in) return;
          const t = ae(s).filter((t) => t[0] !== l),
            o = t[e(t.length)] || [l, n.ava];
          ((n.name = o[0]),
            (n.ava = o[1]),
            (n.in = !0),
            ne(() => {
              (jt("in" + a), Bs.tap());
            }),
            Dt(),
            d(() => {
              f.room !== s ||
                s.started ||
                ((n.ready = !0),
                ne(() => {
                  (jt("rd" + a), Bs.ready());
                }),
                Dt());
            }, 700));
        }, 2600));
    }),
    (Jt.iReady = () => {
      const t = f.room;
      if (!t || t.seats[0].ready) return;
      ((t.seats[0].ready = !0), ne(() => Bs.ready()), Dt());
      const s = () => {
        f.room !== t ||
          t.started ||
          (t.seats.every((s, e) => s.in && !s.off && (e === t.host || s.ready))
            ? P()
            : d(s, 800));
      };
      d(s, 1e3);
    }));
  const ve = () => f.room && !f.room.over;
  gs.inroom = () => {
    const t = f.room;
    return fs(
      "您有未结束的牌局",
      `房间 ${t.code} ${m[t.game]}，${t.started ? `第 ${t.round}/${t.rules.rounds} 局` : "等候中"}`,
      '<button class="btn sec" data-a="closeO">取消</button><button class="btn" data-a="backRoom">返回房间</button>',
      "warn or",
    );
  };
  const me = () =>
    f.room && f.room.leaving && (Ut("上一场代打尚未结束，请稍后重试", !0), !0);
  Jt.join = () => {
    if (!me()) return ve() ? Tt("inroom") : void Tt("join", { code: "" });
  };
  const be = Jt.toCreate;
  ((Jt.toCreate = (t) => {
    if (!me()) return ve() ? Tt("inroom") : void be(t);
  }),
    (Jt.key = (t) => {
      let s = h.code || "";
      ((h.err = ""),
        "C" === t.k
          ? (s = "")
          : "⌫" === t.k
            ? (s = s.slice(0, -1))
            : s.length < 6 && (s += t.k),
        (h.code = s),
        Dt(),
        6 === s.length &&
          d(() => {
            if (!h || "join" !== h.n || h.code !== s) return;
            if (f.away && s === f.away.code) return Tt("jback", { code: s });
            if ("100001" === s)
              return (
                (h.err = "房间不存在，请核对房号"),
                ne(() => Bs.err()),
                Dt()
              );
            if ("100002" === s) return Tt("jfail", { k: "full", code: s });
            if ("100003" === s) return Tt("jfail", { k: "ended" });
            if ("100004" === s || (f.kicked || []).includes(s))
              return Tt("jfail", { k: "kicked" });
            if ("100005" === s) return Tt("jmid", { code: s });
            const t = ["ddz", "mj", "dle", "sss"][e(4)],
              a =
                "mj" === t
                  ? ["gd", "sc"][e(2)]
                  : "ddz" === t
                    ? ["classic", "laizi"][e(2)]
                    : t,
              n = k(t, a, Kt(t, a), !1);
            ((n.code = s), Mt("preview", { room: n }));
          }, 350));
    }),
    (gs.jfail = () =>
      ({
        full: () =>
          fs(
            "房间已满",
            "房间已满员，可进入围观",
            '<button class="btn sec" data-a="closeO">返回</button><button class="btn" data-a="spectate">围观</button>',
          ),
        ended: () =>
          fs(
            "牌局已结束",
            "该房间牌局已结束或已解散",
            '<button class="btn" data-a="closeO">知道了</button>',
          ),
        kicked: () =>
          fs(
            "无法加入",
            "您已被房主移出该房间",
            '<button class="btn" data-a="closeO">知道了</button>',
          ),
        out: () =>
          fs(
            "您已被移出房间",
            "可返回大厅创建或加入其他房间",
            '<button class="btn" data-a="closeO">返回大厅</button>',
          ),
        gone: () =>
          fs(
            "房间已解散",
            h.auto ? "超过 30 分钟未开局，房间已自动解散" : "房主已解散房间",
            '<button class="btn" data-a="closeO">返回大厅</button>',
          ),
      })[h.k]()));
  const ge = Jt.create;
  function ye(t) {
    (!1 !== f.net) !== t && ((f.net = t), Dt(), t && Ut("网络已恢复"));
  }
  ((Jt.create = () => {
    if (f.failCreate) return ((f.failCreate = !1), Ut("创建失败，请稍后重试"));
    ge();
  }),
    (Jt.spectate = () => {
      const t = (h && h.code) || "100002",
        s = ["ddz", "dle", "mj", "sss"][e(4)],
        a = "mj" === s ? ["gd", "sc"][e(2)] : "ddz" === s ? "classic" : s,
        n = Kt(s, a);
      ((n.rounds = 8), (n.spectate = !0));
      const l = k(s, a, n, !1),
        o = ae(l),
        r = o[e(o.length)] || p[1];
      ((l.seats[0] = {
        name: r[0],
        ava: r[1],
        me: !1,
        ready: !0,
        in: !0,
        score: 0,
      }),
        (l.code = t),
        (l.spec = !0),
        (l.auto = !0),
        (l.started = !0),
        (l.t0 = Date.now()),
        (l.round = 2));
      const i = l.seats.length;
      ((l.hist = [0, 1].map(() => {
        const t = Array(i)
            .fill(0)
            .map(() => e(13) - 6),
          s = t.reduce((t, s) => t + s, 0);
        return ((t[0] -= s), t);
      })),
        l.hist.forEach((t) => t.forEach((t, s) => (l.seats[s].score += t))),
        (function (t) {
          (t.seats.forEach((t, s) => (t.pid = s)),
            (t.people = t.seats.slice()),
            (t.pidN = t.seats.length),
            (t.histWho = t.hist.map(() => t.seats.map((t) => t.pid))));
        })(l),
        (f.room = l),
        (h = null),
        (u = { n: "table" }),
        I(),
        Ut("围观中，仅可查看公开信息"));
    }),
    (Jt.specLeave = () => {
      (c(), (f.room = null), Mt("home"));
    }));
  const we = () =>
      !1 === f.net
        ? ("table" === u.n ? '<div class="mask netm"></div>' : "") +
          '<div class="netp">网络已断开，正在重连</div>'
        : "",
    xe = {
      net: () => {
        (ye(!1), setTimeout(() => ye(!0), 3200));
      },
      createFail: () => {
        ((f.failCreate = !0), Ut("下一次创建房间将失败一次"));
      },
      offline: () => {
        const t = f.room;
        if (!t || t.started || 0 !== t.host)
          return Ut("请先创建房间并停留在等候房");
        const s = t.seats.filter((t, s) => s && t.in);
        if (!s.length) return Ut("请等待成员加入后重试");
        const a = s[e(s.length)];
        ((a.off = Date.now() + 6e4), Dt());
        const n = setInterval(() => {
          if (f.room !== t || !a.off) return clearInterval(n);
          Dt();
        }, 1e3);
        setTimeout(() => {
          f.room === t &&
            a.off &&
            ((a.off = 0), Dt(), Ut(`${a.name}已重新连接`));
        }, 9e3);
      },
      kicked: () => {
        const t = f.room;
        if (!t || t.started || 0 === t.host)
          return Ut("请先加入他人房间并停留在等候房");
        ((f.kicked = (f.kicked || []).concat([t.code])),
          c(),
          (f.room = null),
          Mt("home"),
          Tt("jfail", { k: "out" }));
      },
      gone: () => {
        const t = f.room;
        if (!t || t.started || 0 === t.host)
          return Ut("请先加入他人房间并停留在等候房");
        (c(), (f.room = null), Mt("home"), Tt("jfail", { k: "gone" }));
      },
      botVote: () => {
        const t = f.room;
        if (!t || !t.started || t.over || t.spec)
          return Ut("请在牌局进行中触发");
        if (t.endAfter) return Ut("本场已同意解散");
        const s = t.seats
          .map((t, s) => s)
          .filter((s) => s && !t.seats[s].gone && !t.seats[s].vac);
        if (!s.length) return Ut("暂无可发起解散的玩家");
        (Mt("table"), ue(s[e(s.length)]));
      },
      voidRound: () => {
        const t = f.room;
        if (!t || !t.started || t.over || t.spec || t.res)
          return Ut("请在出牌阶段触发");
        (c(), Mt("table"), Tt("voidRound"));
      },
      recFail: () => {
        ((f.recFail = !0), Mt("recs", { tab: "list" }));
      },
      reset: () => {
        try {
          localStorage.removeItem(le);
        } catch (t) {}
        location.reload();
      },
    };
  function ke(t) {
    const s = t.dataset.sl,
      e = +t.value,
      a = t.parentNode;
    ((u.rules[s] = e),
      t.style.setProperty("--p", ((e - t.min) / (t.max - t.min)) * 100 + "%"));
    const n = a.querySelector("b");
    (n && (n.textContent = e + (t.dataset.u || "")),
      a
        .querySelectorAll(".tk i")
        .forEach(
          (s, a) => (s.className = +t.min + a * +t.step <= e ? "on" : ""),
        ));
  }
  if (
    ((Jt.guide = () => {
      const t = h && "guide" !== h.n ? h : null;
      ((h = { n: "guide", fresh: !0, prev: t }), Dt());
    }),
    (Jt.guideX = () => {
      const t = h && h.prev;
      ((h = t && f.room ? Object.assign(t, { fresh: !1 }) : null), Dt());
    }),
    (Jt.demo = (t) => {
      ((h = null), Dt(), xe[t.k]());
    }),
    (Jt.recRetry = () => {
      ((f.recFail = !1), Dt());
    }),
    (gs.guide = () => {
      const t = (t, s, e) =>
        `<button data-a="demo" data-k="${t}"><b>${s}</b><span>${e}</span>${wt("arrow", 14)}</button>`;
      return `<div class="mask ${h.fresh ? "in" : ""}" data-a="guideX" style="z-index:40"></div><div class="sheet gsheet ${h.fresh ? "in" : ""}" style="height:640px;z-index:41"><h3 class="sht">演示指南</h3><button class="shx" data-a="guideX">${wt("close", 24)}</button><div class="gscroll">\n  <p class="gt">对手由电脑扮演；钻石、战绩、资料保存在这台设备的浏览器里，进行中的牌局刷新后不保留。</p>\n  <h4>用房号进房</h4><div class="gk"><div><b>任意 6 位</b><span>进一个好友的房间</span></div><div><b>100001</b><span>房号不存在</span></div><div><b>100002</b><span>房间已满，可进入围观</span></div><div><b>100003</b><span>牌局已结束</span></div><div><b>100004</b><span>已被房主移出</span></div><div><b>100005</b><span>牌局中有空位，补位入座</span></div><div><b>原房号</b><span>中途退出后 60 秒内输入可返回牌局（首页亦有入口）</span></div></div>\n  <h4>储值卡</h4><div class="gk"><div><b>任意 16 位字母数字</b><span>兑换成功，同一卡密限用 1 次</span></div></div>\n  <h4>触发异常状态</h4><div class="gl">${t("net", "模拟断网 3 秒", "大厅和牌桌的重连提示")}${t("createFail", "下一次建房失败", "建房页轻提示，规则保留")}${t("offline", "好友掉线", "自己建房，在等候房触发")}${t("kicked", "我被房主移出", "加入他人房间后，在等候房触发")}${t("gone", "房主解散房间", "加入他人房间后，在等候房触发")}${t("botVote", "对手申请解散", "在牌桌里触发，弹出投票")}${t("botLeave", "好友中途退出", "牌桌里触发：本局代打，局间有人补位；围观时触发，可点击空位入座")}${t("noFill", "退出后无人补位", "同上，10 秒未补齐按已完成局数结算")}${t("voidRound", "本局作废", "在牌桌里触发，牌局到此结束")}${t("recFail", "战绩加载失败", "跳到战绩页并显示重试")}</div>\n  <h4>数据</h4><div class="gl">${t("reset", "重置演示数据", "清空钻石、战绩和资料，恢复初始状态")}</div></div><div class="hbar dk" style="top:627px"></div></div>`;
    }),
    (Jt.upAva = () => {
      const t = document.createElement("input");
      ((t.type = "file"),
        (t.accept = "image/jpeg,image/png,image/webp"),
        (t.onchange = () => {
          const s = t.files && t.files[0];
          if (!s) return;
          if (!/^image\/(jpeg|png|webp)$/.test(s.type))
            return Ut("仅支持 JPG、PNG、WebP 格式");
          if (s.size > 2097152) return Ut("图片大小不可超过 2MB");
          const e = new Image(),
            a = URL.createObjectURL(s);
          ((e.onload = () => {
            const t = document.createElement("canvas"),
              s = Math.min(e.width, e.height);
            ((t.width = t.height = 160),
              t
                .getContext("2d")
                .drawImage(
                  e,
                  (e.width - s) / 2,
                  (e.height - s) / 2,
                  s,
                  s,
                  0,
                  0,
                  160,
                  160,
                ),
              URL.revokeObjectURL(a),
              (f.custom = f.custom || []));
            let n = f.custom.length;
            (n >= 5
              ? ((n = (f.customAt || 0) % 5),
                (f.customAt = n + 1),
                (f.custom[n] = t.toDataURL("image/jpeg", 0.86)))
              : f.custom.push(t.toDataURL("image/jpeg", 0.86)),
              h && "profile" === h.n && (h.ava = "c:" + n),
              Dt());
          }),
            (e.onerror = () => Ut("图片无法读取，请更换")),
            (e.src = a));
        }),
        t.click());
    }),
    (gs.agree = () =>
      ps(
        "用户协议与隐私政策",
        '<div class="gscroll" style="top:62px"><p class="gt">演示版没有接入正式文本。上线前由运营方提供《用户协议》和《隐私政策》的地址，点这一行直接打开对应页面。</p><h4>需要包含的要点</h4><p class="gt">1. 钻石只用于房费和快捷语音，与牌局输赢无关，不能兑换现金或实物。<br>2. 计分牌只记录牌局得分，不代表任何财产权益。<br>3. 充值由客服人工处理，储值卡由运营方发放。<br>4. 头像、昵称需遵守社区规范。</p></div>',
        420,
        "gsheet",
      )),
    s)
  ) {
    (!(function () {
      if (s && !de)
        try {
          const t = JSON.parse(localStorage.getItem(le) || "null");
          (t &&
            "number" == typeof t.dia &&
            oe.forEach((s) => {
              void 0 !== t[s] && (f[s] = t[s]);
            }),
            (f.recs || []).forEach((t) => {
              t.pend && De(t);
            }));
        } catch (t) {}
    })(),
      window.addEventListener("offline", () => ye(!1)),
      window.addEventListener("online", () => ye(!0)),
      window.addEventListener("pagehide", ie),
      document.addEventListener("input", (t) => {
        t.target.dataset &&
          t.target.dataset.sl &&
          "create" === u.n &&
          (ke(t.target), ne(() => Bs.tap()));
      }),
      document.addEventListener("change", (t) => {
        t.target.dataset &&
          t.target.dataset.sl &&
          "create" === u.n &&
          (ke(t.target), Dt());
      }));
    const t = document.getElementById("stage"),
      e = document.createElement("button");
    ((e.id = "demoTab"),
      (e.textContent = "演示"),
      e.addEventListener("click", (t) => {
        (t.stopPropagation(), Jt.guide());
      }),
      t.appendChild(e),
      Dt());
  }
  function ze(t) {
    const s = t.people;
    if (
      !s ||
      (s.length === t.seats.length && s.every((s, e) => s === t.seats[e]))
    )
      return { seats: t.seats, hist: t.hist };
    const e = t.histWho || [];
    return {
      seats: s,
      hist: t.hist.map((t, a) =>
        s.map((s) => {
          const n = e[a] ? e[a].indexOf(s.pid) : -1;
          return n < 0 ? null : t[n];
        }),
      ),
    };
  }
  function Pe(t) {
    const s = t.map((t, s) => s).sort((s, e) => t[e].score - t[s].score);
    let e = 1;
    (t.forEach((t) => (t.rank = 0)),
      s.forEach((a, n) => {
        (n > 0 && t[a].score < t[s[n - 1]].score && (e = n + 1),
          (t[a].rank = e));
      }));
  }
  const Ie = (t) => ({
    name: t.name,
    ava: t.ava,
    me: !!t.me,
    score: t.score,
    rank: t.rank,
    left: t.left || 0,
    from: t.from || 0,
  });
  function Be(t, a) {
    const n = t.seats[a],
      l = t.seats.length;
    if (
      ((n.left = t.hist.length),
      (n.gone = !1),
      (t.seats[a] = {
        name: "",
        ava: 0,
        me: !1,
        in: !1,
        ready: !1,
        score: 0,
        vac: !0,
        pid: -1,
      }),
      t.host === a)
    )
      for (let s = 1; s < l; s++) {
        const e = (a + s) % l;
        if (!t.seats[e].vac) {
          ((t.host = e),
            d(() => {
              f.room !== t ||
                t.over ||
                Ut(
                  0 === e
                    ? "原房主已退出，您成为新房主"
                    : `原房主已退出，${t.seats[e].name}成为新房主`,
                );
            }, 2100));
          break;
        }
      }
    t.noFill
      ? ((t.readyEnd = Date.now() + 1e4),
        d(() => {
          f.room === t &&
            t.res &&
            !t.over &&
            t.seats.some((t) => t.vac) &&
            ((h = { n: "early", fresh: !0 }), Dt());
        }, 1e4))
      : d(
          () =>
            (function (t, a) {
              if (f.room !== t || t.over || !t.res || !t.seats[a].vac) return;
              const n = t.people.map((t) => t.name),
                l = p.filter((t) => t[0] !== f.name && !n.includes(t[0])),
                o = l[e(l.length)] || ["新朋友", 3],
                r = {
                  name: o[0],
                  ava: o[1],
                  me: !1,
                  in: !0,
                  ready: !0,
                  score: 0,
                  pid: t.pidN++,
                  from: t.round + 1,
                  joinT: Date.now(),
                };
              ((t.seats[a] = r),
                t.people.push(r),
                ne(() => {
                  (jt("in" + a), Bs.tap());
                }),
                Ut(`${r.name}已加入，从 0 分起计`),
                Dt(),
                s &&
                  setTimeout(() => {
                    f.room === t && t.res && (ne(() => Bs.ready()), Dt());
                  }, 950));
            })(t, a),
          t.spec ? 12e3 : 2600 + e(1400),
        );
  }
  function je(t) {
    const s = t.round >= t.rules.rounds || t.endAfter;
    t.seats.forEach((e, a) => {
      (delete e.joinT,
        e.gone && (s ? ((e.gone = !1), (e.left = t.hist.length)) : Be(t, a)));
    });
  }
  const Qe = 6e4,
    Xe = () => ({
      name: "",
      ava: 0,
      me: !1,
      in: !1,
      ready: !1,
      score: 0,
      vac: !0,
      pid: -1,
    });
  function De(t) {
    if (!t.pend) return 0;
    const s = t.seats,
      a = s.map((t) => t.name),
      n = s.map((t, s) => s).filter((t) => !s[t].left);
    for (; n.length < t.n;) {
      const l = p.filter((t) => t[0] !== f.name && !a.includes(t[0])),
        o = l[e(l.length)] || ["新朋友", 3];
      (a.push(o[0]),
        s.push({
          name: o[0],
          ava: o[1],
          me: !1,
          score: 0,
          rank: 0,
          left: 0,
          from: t.hist.length + 1,
        }),
        t.hist.forEach((t) => t.push(null)),
        n.push(s.length - 1));
    }
    const l = t.hist
      .map((t) => t.filter((t) => null != t))
      .filter((s) => s.length === t.n);
    for (let a = t.hist.length; a < t.total && l.length; a++) {
      const a = l[e(l.length)].slice().sort(() => Math.random() - 0.5),
        o = s.map(() => null);
      (n.forEach((t, e) => {
        ((o[t] = a[e]), (s[t].score += a[e]));
      }),
        t.hist.push(o));
    }
    return (
      Pe(s),
      (t.done = t.hist.length),
      (t.pend = !1),
      s.find((t) => t.me).rank
    );
  }
  function Se() {
    const t = f.away;
    if (!t) return;
    (clearTimeout(t.t), (f.away = null), (t.r.over = !0));
    const s = f.recs.find((s) => s.rid === t.rid && s.pend);
    if (!s) return;
    const e = De(s);
    (ce(), Ut(`房间 ${t.code} 牌局已结束，最终排名第 ${e}`, !0), Dt());
  }
  function Me(t) {
    const e = t.seats[0],
      a = t.round >= t.rules.rounds || !!t.endAfter,
      n = t.seats.length;
    ((e.left = t.hist.length), (t.leaving = !1), c(), f.away && Se());
    const o = ze(t);
    Pe(o.seats);
    const r = t.code + "-" + (t.t0 || 0),
      i = o.seats.indexOf(e),
      d = !a && t.hist.length > 0;
    if (
      (t.hist.length &&
        f.recs.unshift({
          ts: Date.now(),
          game: t.game,
          name: z(t),
          code: t.code,
          t: t.t,
          done: t.hist.length,
          total: t.rules.rounds,
          n: t.rules.players,
          host: 0 === t.host,
          hn: (t.seats[t.host] || {}).name,
          fee: t.fee,
          reason: "中途退出",
          pend: d,
          rid: r,
          mineN: o.hist.filter((t) => null !== t[i] && void 0 !== t[i]).length,
          seats: o.seats.map(Ie),
          hist: o.hist.map((t) => t.slice()),
          rules: t.rules,
          tpl: t.tpl,
          stat: t.stat || {},
          dur: Math.max(
            1,
            Math.round((Date.now() - (t.t0 || Date.now())) / 6e4),
          ),
        }),
      d)
    ) {
      if (((t.seats[0] = Xe()), 0 === t.host))
        for (let s = 1; s < n; s++)
          if (!t.seats[s].vac) {
            t.host = s;
            break;
          }
      ((t.meReady = !1),
        (f.away = {
          r: t,
          rid: r,
          code: t.code,
          t: s ? setTimeout(Se, Qe) : 0,
        }));
    } else t.over = !0;
    ((f.room = null),
      ("table" !== u.n && "wait" !== u.n && "final" !== u.n) ||
        ((u = { n: "home" }), (h = null)),
      ce(),
      Dt(),
      Ut(
        t.hist.length
          ? d
            ? `已退出，当前 ${l(e.score)} 分`
            : `已退出，${l(e.score)} 分已计入战绩`
          : "已退出房间",
      ));
  }
  ((Jt.backAsk = () => {
    f.away && Tt("jback", { code: f.away.code });
  }),
    (gs.jback = () => {
      const t = f.away;
      if (!t) return "";
      const s = t.r.people.find((t) => t.me);
      return fs(
        "返回牌局？",
        `当前 ${l(s.score)} 分，返回后继续累计`,
        '<button class="btn sec" data-a="closeO">取消</button><button class="btn" data-a="joinBack">返回牌局</button>',
        "ok",
      );
    }),
    (Jt.joinBack = () => {
      const t = f.away;
      if (!t) return ((h = null), Dt(), Ut("牌局已结束或座位已被占用", !0));
      if (f.room && !f.room.over) return Tt("inroom");
      (clearTimeout(t.t), (f.away = null));
      const s = t.r,
        e = s.people.find((t) => t.me),
        a = f.recs.findIndex((s) => s.rid === t.rid && s.pend);
      (a >= 0 && f.recs.splice(a, 1),
        (e.left = 0),
        (e.back = s.round + 1),
        (e.ready = !1),
        (e.in = !0),
        (s.seats[0] = e),
        (s.over = !1),
        (s.auto = !1),
        (s.started = !1),
        (s.mid = !0),
        (s.backIn = !0),
        (s.res = null),
        (s.g = null),
        (f.room = s),
        (h = null),
        ce(),
        Mt("wait"),
        Ut(`已返回牌局，准备后开始第 ${s.round + 1} 局`));
    }),
    (Jt.sit = (t) => {
      const s = f.room;
      if (!s || !s.spec || !s.res || s.over) return;
      const e = +t.i;
      if (!s.seats[e] || !s.seats[e].vac) return Ut("该座位已被占用");
      Tt("sit", { i: e });
    }),
    (gs.sit = () =>
      fs(
        "入座该空位？",
        "下一局起参与，从 0 分起计",
        '<button class="btn sec" data-a="closeO">取消</button><button class="btn" data-a="sitGo">入座</button>',
        "ok",
      )),
    (Jt.sitGo = () => {
      const t = f.room,
        s = h && h.i;
      if (!t || !t.spec || !t.res || void 0 === s) return;
      if (!t.seats[s].vac)
        return ((h = { n: "round" }), Dt(), Ut("该座位已被占用"));
      if (0 !== s)
        return ((h = { n: "round" }), Dt(), Ut("演示版仅支持入座下方座位"));
      const e = {
        name: f.name,
        ava: f.ava,
        me: !0,
        in: !0,
        ready: !1,
        score: 0,
        pid: t.pidN++,
        from: t.round + 1,
      };
      ((t.seats[0] = e),
        t.people.push(e),
        (t.spec = !1),
        (t.auto = !1),
        (t.meReady = !1),
        (t.readyEnd = t.readyEnd || (t.resAt || Date.now()) + 18e4),
        d(
          () => {
            f.room === t &&
              t.res &&
              !t.over &&
              ((h = { n: "early", fresh: !0 }), Dt());
          },
          Math.max(0, t.readyEnd - Date.now()),
        ),
        (h = { n: "round" }),
        ne(() => {
          (jt("in0"), Bs.ready());
        }),
        Ut(`已入座，准备后开始第 ${t.round + 1} 局`),
        Dt());
    }),
    (Jt.askLeave = () => {
      const t = f.room;
      t && t.started && !t.over && !t.spec && Tt("askLeave");
    }),
    (gs.askLeave = () => {
      const t = f.room,
        s = !t.res,
        e = t.seats.length;
      let a = "";
      if (0 === t.host)
        for (let s = 1; s < e; s++)
          if (!t.seats[s].vac && !t.seats[s].gone) {
            a = t.seats[s].name;
            break;
          }
      return fs(
        "退出房间？",
        s
          ? a
            ? `本局由系统代打并计分，房主移交给${a}`
            : "本局由系统代打并计分，结算后空出座位"
          : a
            ? `房主移交给${a}，座位空缺期间可返回`
            : "座位空缺期间可返回，分数继续累计",
        '<button class="btn sec" data-a="closeO">取消</button><button class="btn" data-a="leaveGo">退出</button>',
      );
    }),
    (Jt.leaveGo = () => {
      const t = f.room;
      if (t && t.started && !t.over && !t.spec) {
        if (((h = null), t.res)) return Me(t);
        (Ut("已退出，本局由系统代打"),
          (t.auto = !0),
          (t.leaving = !0),
          Mt("home"),
          d(() => {
            f.room === t &&
              t.leaving &&
              ("sss" === t.game && t.g && "show" === t.g.ph
                ? x.sss.finish(t)
                : ee());
          }, 30),
          s &&
            setTimeout(() => {
              f.room === t && t.leaving && Me(t);
            }, 2e4));
      }
    }),
    (Jt.closeO = () => {
      const t = f.room;
      if (
        t &&
        t.res &&
        !t.over &&
        "table" === u.n &&
        h &&
        ("askLeave" === h.n || "askDissolve" === h.n || "sit" === h.n)
      )
        return ((h = { n: "round" }), Dt());
      Yt();
    }),
    (gs.jmid = () =>
      fs(
        "第 2 局已结束，缺 1 人开第 3 局",
        "入座后从第 3 局起参与，从 0 分起计",
        '<button class="btn sec" data-a="closeO">取消</button><button class="btn" data-a="joinMid">入座</button>',
        "ok",
      )),
    (Jt.joinMid = () => {
      const t = (h && h.code) || "100005",
        s = ["ddz", "mj", "dle", "sss"][e(4)],
        a = "mj" === s ? ["gd", "sc"][e(2)] : "ddz" === s ? "classic" : s,
        n = Kt(s, a);
      n.rounds = 8;
      const l = k(s, a, n, !1),
        o = l.seats.length,
        r = ae(l),
        i = r[e(r.length)] || p[1],
        d = {
          name: i[0],
          ava: i[1],
          me: !1,
          in: !1,
          score: 0,
          pid: 90,
          left: 2,
        };
      ((l.code = t),
        (l.round = 2),
        (l.mid = !0),
        (l.hist = [0, 1].map(() => {
          const t = Array(o)
              .fill(0)
              .map(() => e(13) - 6),
            s = t.reduce((t, s) => t + s, 0);
          return ((t[0] -= s), t);
        })),
        (l.histWho = l.hist.map(() => l.seats.map((t, s) => (s ? t.pid : 90)))),
        l.hist.forEach((t) =>
          t.forEach((t, s) => ((s ? l.seats[s] : d).score += t)),
        ),
        (l.seats[0].from = 3),
        (l.people = [d].concat(l.seats.slice(1), [l.seats[0]])),
        (l.pidN = 91),
        (f.room = l),
        (h = null),
        Mt("wait"),
        Ut("已入座，准备后开始第 3 局"));
    }));
  const Te = (t) => () => {
    const s = f.room;
    if (!s || !s.started || s.over) return Ut("请在牌局进行中触发");
    const a = s.spec
      ? t
        ? []
        : [0].filter((t) => !s.seats[t].vac && !s.seats[t].gone)
      : s.seats
          .map((t, s) => s)
          .filter(
            (t) => t && !s.seats[t].vac && !s.seats[t].gone && !s.seats[t].left,
          );
    if (!a.length)
      return Ut(
        s.spec
          ? "围观时只能触发「好友中途退出」，且同时只留一个空位"
          : "其他玩家均已退出",
      );
    ((s.noFill = t),
      Mt("table"),
      s.res && (h = { n: "round" }),
      (function (t, s) {
        const e = t.seats[s];
        !e ||
          e.me ||
          e.vac ||
          e.gone ||
          e.left ||
          (t.res && !t.over
            ? t.round >= t.rules.rounds || t.endAfter
              ? ((e.left = t.hist.length), Ut(`${e.name}已退出房间`))
              : (Ut(`${e.name}已退出，等待新玩家补位`), Be(t, s))
            : ((e.gone = !0), Ut(`${e.name}已退出，本局由系统代打`)),
          ne(() => Bs.pass()),
          Dt());
      })(s, a[e(a.length)]));
  };
  ((xe.botLeave = Te(!1)), (xe.noFill = Te(!0)));
})();
