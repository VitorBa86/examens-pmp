const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const url = require("node:url").pathToFileURL(
  require("node:path").resolve("index.html"),
).href;
let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROME });
});
after(async () => {
  await browser?.close();
});
async function setup(t, width = 1366) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  page.setDefaultTimeout(3500);
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  await page.goto(url);
  const click = (name) =>
    page
      .locator('[data-action="' + name + '"]')
      .first()
      .click();
  const shot = async (name) => {
    if (process.env.SHOTS)
      await page.screenshot({
        path: process.env.SHOTS + "/" + name + ".png",
        fullPage: true,
      });
  };
  return { page, click, shot };
}
test("720 questions et corrigés, 26 thèmes", async (t) => {
  const { page } = await setup(t);
  const counts = await page.evaluate(() =>
    BANK.exams.map((bank, i) => {
      const s = createSession(i, false);
      for (const [id, q] of bank.entries()) {
        if (
          !BANK.tasks[q.code] ||
          !q.explanation ||
          !q.prompt ||
          q.correct.some((l) => !q.options[letters.indexOf(l)])
        )
          throw Error(id);
        if (q.chart && !chart(q.chart).includes("illustratif"))
          throw Error("chart");
        s.answers[id] = q.correct;
      }
      return stats(s).score;
    }),
  );
  assert.deepEqual(counts, [180, 180, 180, 180]);
  assert.equal(await page.evaluate(() => Object.keys(BANK.tasks).length), 26);
});
test("mobile, choix simple, multiple, association, reprise et bilan", async (t) => {
  const { page, click, shot } = await setup(t, 390);
  await click("open:0");
  await page.check("input[value=free]");
  await click("start:0");
  await shot("exam");
  await click("pick:1");
  await click("flag");
  await click("grid");
  await click("go:22");
  await click("pick:1");
  await click("pick:2");
  assert.equal(await page.locator(".option.picked").count(), 2);
  await click("grid");
  await click("go:48");
  for (const [j, l] of [..."ABCD"].entries())
    await page.selectOption('[data-index="' + j + '"]', l);
  await page.reload();
  await click("open:0");
  assert.equal(await page.inputValue('[data-index="3"]'), "D");
  await click("finish");
  await click("submit");
  await shot("report");
  assert.ok(
    await page.evaluate(
      () => stats(session).score >= 2 && stats(session).skipped.length === 177,
    ),
  );
  assert.equal(
    await page.evaluate(() => document.documentElement.scrollWidth),
    390,
  );
  await page.selectOption("#filter", "flags");
  await page.locator(".solution summary").first().click();
  await page.getByText("Explication", { exact: true }).waitFor();
  await click("retry");
  assert.equal(await page.evaluate(() => session.revision), true);
  await click("leave");
  await click("exit:home");
  await click("history");
  await click("result:0");
  await page.locator(".priority").first().click();
  assert.ok(await page.locator(".solution").count());
});
test("chrono, pauses, parties verrouillées et expiration", async (t) => {
  const { page, click, shot } = await setup(t);
  await page.clock.install();
  await click("open:3");
  await click("start:3");
  await click("grid");
  await click("go:41");
  await shot("chart");
  await click("grid");
  await click("go:59");
  await click("next");
  await click("pause");
  await page.clock.fastForward(610000);
  await page.locator("[data-action=prev]").waitFor();
  assert.ok(await page.isDisabled("[data-action=prev]"));
  assert.equal(await page.evaluate(() => session.at), 60);
  await click("grid");
  await click("validate");
  await click("pause");
  await click("resume");
  assert.equal(await page.evaluate(() => session.at), 120);
  await page.clock.fastForward(14401000);
  await page.locator(".summary").waitFor();
  assert.equal(await page.evaluate(() => session.timeout), true);
  await shot("summary");
});
test("navigation des quatre examens sans débordement", async (t) => {
  const { page } = await setup(t);
  for (const width of [320, 375, 430, 540, 560, 768, 1024, 1180, 1440]) {
    await page.setViewportSize({ width, height: 820 });
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
  }
  for (let i = 0; i < 4; i++) {
    await page.locator(".exam").nth(i).click();
    assert.ok((await page.textContent("#modalTitle")).endsWith(String(i + 1)));
    await page.keyboard.press("Escape");
  }
});
test("parcours intégral des quatre examens, toutes les réponses et chaque pause", async (t) => {
  const { page } = await setup(t);
  const scores = await page.evaluate(() => {
    const click = (action) =>
      document.querySelector('[data-action="' + action + '"]').click();
    const scores = [];
    for (let i = 0; i < 4; i++) {
      click("open:" + i);
      click("start:" + i);
      for (const [index, q] of BANK.exams[i].entries()) {
        if (
          session.at !== index ||
          !document.querySelector(".prompt").textContent.includes(q.prompt)
        )
          throw Error("Énoncé " + index);
        if (q.items.length) {
          q.correct.forEach((l, j) => {
            const el = document.querySelector('[data-index="' + j + '"]');
            el.value = l;
            el.dispatchEvent(new Event("change", { bubbles: true }));
          });
        } else {
          for (const l of q.correct) click("pick:" + letters.indexOf(l));
        }
        click("next");
        if (index === 59 || index === 119) {
          click("pause");
          click("resume");
        }
      }
      click("submit");
      scores.push(document.querySelector(".summary strong").textContent);
      click("home");
    }
    return scores;
  });
  assert.deepEqual(scores, Array(4).fill("100 %"));
});
test("expiration sur la page d’accueil et classement des erreurs", async (t) => {
  const { page, click } = await setup(t);
  await page.clock.install();
  await click("open:0");
  await click("start:0");
  await click("pick:0");
  await click("leave");
  await click("exit:home");
  await page.clock.fastForward(14401000);
  await click("history");
  await click("result:0");
  assert.deepEqual(
    await page.evaluate(() => {
      const r = stats(session);
      return [r.wrong.length, r.skipped.length, r.groups[0].name];
    }),
    [1, 179, "R1"],
  );
});
