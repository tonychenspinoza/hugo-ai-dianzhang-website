import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the bilingual Hugo AI Store Manager website", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>雨果AI 店长/);
  assert.match(html, /卖家版 Codex/);
  assert.match(html, /学习雷达/);
  assert.match(html, /知识大脑/);
  assert.match(html, /插件与 MCP/);
  assert.match(html, /Seller Harness/);
  assert.match(html, /问题交给谁/);
  assert.match(html, /点赞与收藏自动进入/);
  assert.match(html, /\/product\/office-3d\.png/);
  assert.match(html, /Amazon US/i);
  assert.match(html, /Amazon 卖家后台/);
  assert.match(html, /买家前台/);
  assert.match(html, /同一店铺上下文/);
  assert.match(html, /browser-workspace\.png/);
  assert.match(html, /amazon-storefront-real\.png/);
  assert.match(html, /amazon-seller-central-real\.png/);
  assert.match(html, /HUGO WEB SIDECAR/);
  assert.match(html, /经营浏览器侧栏/);
  assert.match(html, /领星 ERP/);
  assert.match(html, /每日经营闭环/);
  assert.match(html, /经营学习雷达/);
  assert.match(html, /点赞与收藏自动进入/);
  assert.match(html, /SELLER MCP HUB/);
  assert.match(html, /href="\/en"/);
  assert.match(html, /href="\/login"/);
  assert.doesNotMatch(html, /codex-preview|Building your site|react-loading-skeleton/);
});

test("server-renders the English marketing route", async () => {
  const response = await render("/en");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Codex for sellers/);
  assert.match(html, /Learning radar/i);
  assert.match(html, /Not a wrapper/);
  assert.match(html, /See who owns the problem/);
  assert.match(html, /Likes and saves arrive/);
  assert.match(html, /Seller backend/);
  assert.match(html, /Buyer storefront/);
  assert.match(html, /One store context/);
  assert.match(html, /TWO LIVE PAGES/);
  assert.match(html, /amazon-storefront-real\.png/);
  assert.match(html, /amazon-seller-central-real\.png/);
  assert.match(html, /Operations browser sidecar/);
  assert.match(html, /DAILY OPS LOOP/);
  assert.match(html, /Operating Learning Radar/);
  assert.match(html, /SELLER MCP HUB/);
  assert.match(html, /href="\/en\/login"/);
});

test("server-renders the bilingual account entry routes", async () => {
  const [zhResponse, enResponse] = await Promise.all([render("/login"), render("/en/login")]);
  assert.equal(zhResponse.status, 200);
  assert.equal(enResponse.status, 200);
  const [zh, en] = await Promise.all([zhResponse.text(), enResponse.text()]);
  for (const html of [zh, en]) {
    assert.match(html, /ChatGPT/);
    assert.match(html, /Google/);
    assert.match(html, /GitHub/);
    assert.match(html, /signin-with-chatgpt/);
  }
  assert.match(zh, /手机号/);
  assert.match(en, /Phone/);
});
