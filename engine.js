const DURATION = 240 * 60000,
  BREAK = 10 * 60000;
const idsFor = (exam) => BANK.exams[exam].map((_, i) => i);
function createSession(exam, timed, ids = idsFor(exam), now = Date.now()) {
  return {
    exam,
    timed,
    ids,
    at: 0,
    part: 0,
    answers: {},
    flags: {},
    elapsed: 0,
    since: now,
    revision: ids.length !== 180,
  };
}
function elapsed(s, now = Date.now()) {
  if (s.done || s.rest || s.since === null) return s.elapsed;
  return s.elapsed + Math.max(0, now - s.since);
}
function startBreak(s, now = Date.now()) {
  s.elapsed = elapsed(s, now);
  s.rest = now + BREAK;
  s.part++;
  s.at = s.part * 60;
}
function resumeSession(s, now = Date.now()) {
  s.since = s.rest && s.timed ? Math.min(now, s.rest) : now;
  delete s.rest;
}
function complete(q, a = []) {
  return a.filter(Boolean).length === q.correct.length;
}
function good(q, a = []) {
  return complete(q, a) && q.correct.every((v, i) => a[i] === v);
}
function stats(s) {
  const groups = {},
    domains = {},
    errors = [],
    skipped = [],
    wrong = [];
  for (const id of s.ids) {
    const q = BANK.exams[s.exam][id],
      task = BANK.tasks[q.code],
      a = s.answers[id];
    const right = good(q, a);
    if (!right) {
      errors.push(id);
      (complete(q, a) ? wrong : skipped).push(id);
    }
    for (const [dict, k] of [
      [groups, q.code],
      [domains, task.domain],
    ]) {
      const item = (dict[k] ??= {
        name: k,
        total: 0,
        ok: 0,
        miss: 0,
        wrong: 0,
        skipped: 0,
      });
      item.total++;
      if (right) item.ok++;
      else {
        item.miss++;
        if (complete(q, a)) item.wrong++;
        else item.skipped++;
      }
    }
  }
  const total = s.ids.length,
    score = total - errors.length;
  return {
    total,
    score,
    percent: Math.round((score / total) * 100),
    errors,
    skipped,
    wrong,
    domains: Object.values(domains),
    groups: Object.values(groups).sort(
      (a, b) => b.wrong - a.wrong || a.ok - b.ok || b.skipped - a.skipped,
    ),
  };
}
