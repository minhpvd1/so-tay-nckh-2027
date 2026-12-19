/* FSRS-5 (Free Spaced Repetition Scheduler) — 100% offline deterministic JS
 * Reference: Open-Spaced-Repetition FSRS-5 (19 weights, DECAY=-0.5, FACTOR=19/81).
 * Works in both Browser (window.NCKHFSRS) and Node.js (module.exports) for unit testing.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.NCKHFSRS = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
  "use strict";

  const DECAY = -0.5;
  const FACTOR = 19 / 81; // (0.9^(1/-0.5) - 1) = (100/81 - 1) = 19/81
  const DEFAULT_RETENTION = 0.9;
  const MAX_INTERVAL = 36500;
  const MS_PER_DAY = 86400000;

  // Official FSRS-5 default 19 weights (w0 .. w18)
  const W = Object.freeze([
    0.40255, 1.18385, 3.173, 15.69105,
    7.1949, 0.5345, 1.4604, 0.0046,
    1.54575, 0.1192, 1.01925, 1.9395,
    0.11, 0.29605, 2.2698, 0.2315,
    2.9898, 0.51655, 0.6621,
  ]);

  const Rating = Object.freeze({
    Again: 1,
    Hard: 2,
    Good: 3,
    Easy: 4,
  });

  const State = Object.freeze({
    New: "new",
    Learning: "learning",
    Review: "review",
    Relearning: "relearning",
  });

  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function newCard(nowMs) {
    const t = Number.isFinite(nowMs) ? nowMs : Date.now();
    return {
      state: State.New,
      difficulty: 0,
      stability: 0,
      reps: 0,
      lapses: 0,
      lastReview: null,
      due: t,
      lastGrade: null,
    };
  }

  function initStability(grade, w) {
    const weights = w || W;
    return Math.max(0.1, weights[clamp(grade - 1, 0, 3)]);
  }

  function initDifficulty(grade, w) {
    const weights = w || W;
    const d = weights[4] - Math.exp(weights[5] * (grade - 1)) + 1;
    return clamp(d, 1, 10);
  }

  function retrievability(elapsedDays, stability) {
    if (!stability || stability <= 0) return 0;
    const t = Math.max(0, elapsedDays);
    return Math.pow(1 + (FACTOR * t) / stability, DECAY);
  }

  function nextInterval(stability, desiredRetention) {
    const r = clamp(desiredRetention || DEFAULT_RETENTION, 0.7, 0.98);
    const ivl = (stability / FACTOR) * (Math.pow(r, 1 / DECAY) - 1);
    return clamp(Math.round(ivl), 1, MAX_INTERVAL);
  }

  function nextDifficulty(d, grade, w) {
    const weights = w || W;
    const d0Easy = initDifficulty(Rating.Easy, weights);
    const deltaD = -weights[6] * (grade - 3);
    const dPrime = d + deltaD * ((10 - d) / 9);
    const reverted = weights[7] * d0Easy + (1 - weights[7]) * dPrime;
    return clamp(reverted, 1, 10);
  }

  function shortTermStability(s, grade, w) {
    const weights = w || W;
    return Math.max(0.05, s * Math.exp(weights[17] * (grade - 3 + weights[18])));
  }

  function nextRecallStability(d, s, r, grade, w) {
    const weights = w || W;
    const hardPenalty = grade === Rating.Hard ? weights[15] : 1;
    const easyBonus = grade === Rating.Easy ? weights[16] : 1;
    const factor =
      Math.exp(weights[8]) *
      (11 - d) *
      Math.pow(s, -weights[9]) *
      (Math.exp((1 - r) * weights[10]) - 1) *
      hardPenalty *
      easyBonus;
    return Math.max(0.1, s * (1 + factor));
  }

  function nextForgetStability(d, s, r, w) {
    const weights = w || W;
    const sf =
      weights[11] *
      Math.pow(d, -weights[12]) *
      (Math.pow(s + 1, weights[13]) - 1) *
      Math.exp((1 - r) * weights[14]);
    return clamp(sf, 0.05, s);
  }

  function minutesFromNow(nowMs, mins) {
    return nowMs + mins * 60000;
  }

  function daysFromNow(nowMs, days) {
    return nowMs + days * MS_PER_DAY;
  }

  /**
   * Review a card with FSRS-5.
   * Returns { card: updatedCard, log: reviewEvent, intervalLabel: string }
   */
  function reviewCard(prevCard, grade, nowMs, opts) {
    const options = opts || {};
    const weights = options.weights || W;
    const desiredRetention = options.desiredRetention || DEFAULT_RETENTION;
    const t = Number.isFinite(nowMs) ? nowMs : Date.now();
    const g = clamp(Math.round(grade), 1, 4);
    const card = prevCard ? { ...prevCard } : newCard(t);

    const prevState = card.state || State.New;
    const elapsedDays = card.lastReview ? Math.max(0, (t - card.lastReview) / MS_PER_DAY) : 0;
    const isSameDay = card.lastReview !== null && elapsedDays < 1.0;

    let s = card.stability || 0;
    let d = card.difficulty || 0;
    let r = prevState === State.New ? 0 : retrievability(elapsedDays, s);
    let nextState = State.Review;
    let due = t;
    let intervalDays = 0;

    if (prevState === State.New || s <= 0) {
      d = initDifficulty(g, weights);
      s = initStability(g, weights);
      if (g === Rating.Again) {
        nextState = State.Learning;
        due = minutesFromNow(t, 2);
        intervalDays = 0;
      } else if (g === Rating.Hard) {
        nextState = State.Learning;
        due = minutesFromNow(t, 10);
        intervalDays = 0;
      } else if (g === Rating.Good) {
        intervalDays = nextInterval(s, desiredRetention);
        nextState = State.Review;
        due = daysFromNow(t, intervalDays);
      } else {
        intervalDays = nextInterval(s, desiredRetention);
        nextState = State.Review;
        due = daysFromNow(t, intervalDays);
      }
    } else {
      const nextD = nextDifficulty(d, g, weights);
      let nextS;
      if (isSameDay) {
        nextS = shortTermStability(s, g, weights);
      } else if (g === Rating.Again) {
        nextS = nextForgetStability(d, s, r, weights);
      } else {
        nextS = nextRecallStability(d, s, r, g, weights);
      }
      d = nextD;
      s = nextS;

      if (g === Rating.Again) {
        card.lapses = (card.lapses || 0) + 1;
        nextState = State.Relearning;
        due = minutesFromNow(t, 2);
        intervalDays = 0;
      } else if (g === Rating.Hard && prevState === State.Learning) {
        nextState = State.Learning;
        due = minutesFromNow(t, 15);
        intervalDays = 0;
      } else {
        intervalDays = nextInterval(s, desiredRetention);
        if (g === Rating.Good && intervalDays < 1) intervalDays = 1;
        if (g === Rating.Easy && intervalDays < 2) intervalDays = 2;
        nextState = State.Review;
        due = daysFromNow(t, intervalDays);
      }
    }

    const updated = {
      state: nextState,
      difficulty: Number(d.toFixed(4)),
      stability: Number(s.toFixed(4)),
      reps: (card.reps || 0) + 1,
      lapses: card.lapses || 0,
      lastReview: t,
      due,
      lastGrade: g,
    };

    const log = {
      ts: t,
      grade: g,
      prevState,
      nextState,
      elapsedDays: Number(elapsedDays.toFixed(4)),
      stability: updated.stability,
      difficulty: updated.difficulty,
      scheduledDays: intervalDays,
    };

    return {
      card: updated,
      log,
      intervalLabel: formatDueDelta(due - t),
    };
  }

  function previewRatings(card, nowMs, opts) {
    const t = Number.isFinite(nowMs) ? nowMs : Date.now();
    return {
      1: reviewCard(card, Rating.Again, t, opts),
      2: reviewCard(card, Rating.Hard, t, opts),
      3: reviewCard(card, Rating.Good, t, opts),
      4: reviewCard(card, Rating.Easy, t, opts),
    };
  }

  function formatDueDelta(deltaMs) {
    if (deltaMs <= 60000) return "< 1 phút";
    const mins = Math.round(deltaMs / 60000);
    if (mins < 60) return `${mins} phút`;
    const hours = Math.round(mins / 60);
    if (hours < 24) return `${hours} giờ`;
    const days = Math.round(deltaMs / MS_PER_DAY);
    if (days < 30) return `${days} ngày`;
    const months = (days / 30).toFixed(1).replace(".", ",");
    return `${months} tháng`;
  }

  function currentRetrievability(card, nowMs) {
    if (!card || card.state === State.New || !card.lastReview || !card.stability) return null;
    const t = Number.isFinite(nowMs) ? nowMs : Date.now();
    const elapsed = Math.max(0, (t - card.lastReview) / MS_PER_DAY);
    return retrievability(elapsed, card.stability);
  }

  return {
    W,
    DECAY,
    FACTOR,
    DEFAULT_RETENTION,
    Rating,
    State,
    newCard,
    initStability,
    initDifficulty,
    retrievability,
    nextInterval,
    nextDifficulty,
    shortTermStability,
    nextRecallStability,
    nextForgetStability,
    reviewCard,
    previewRatings,
    formatDueDelta,
    currentRetrievability,
  };
});
