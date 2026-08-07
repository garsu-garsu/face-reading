// 관상 셀프 분석 — 전체 화면 스크린샷 (Playwright)
// 사전조건: vite dev 서버(http://localhost:5173) 실행. 광고/서버 키 없이도 흐름이 돌아가요.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:5173/";
const OUT = "screenshots";
mkdirSync(OUT, { recursive: true });

// 토스 콘솔 세로 스크린샷 규격은 636x1048 정확히 — 리사이즈가 안 되니
// 배율 2배로 렌더해서 그 해상도로 바로 찍어요(318x524 @2x = 636x1048).
const VIEWPORT = { width: 318, height: 524 };
let n = 0;

async function shot(page, name) {
  n += 1;
  const file = `${OUT}/${String(n).padStart(2, "0")}-${name}.png`;
  await page.waitForTimeout(400);
  // 전체 페이지가 아니라 화면 한 컷만 — 스토어 규격이 636x1048 고정이에요.
  await page.screenshot({ path: file });
  console.log("📸", file);
}

/** 활성화된 버튼 중 idx 번째 클릭 (비활성 버튼 제외) */
async function tapButton(page, idx) {
  const btn = page.locator("button:not([disabled])").nth(idx);
  await btn.waitFor({ state: "visible", timeout: 10000 });
  await btn.click();
}

async function tapText(page, text) {
  // 버튼/텍스트버튼은 role=button 으로 정확히 잡아 클릭(상위 컨테이너 오클릭 방지)
  const byRole = page.getByRole("button", { name: text, exact: false }).first();
  if (await byRole.count()) {
    await byRole.click();
    return;
  }
  await page.getByText(text, { exact: false }).first().click();
}

async function waitText(page, text, timeout = 12000) {
  await page.getByText(text, { exact: false }).first().waitFor({ timeout });
}

/** 5개 부위를 sel 패턴(각 0~3)대로 선택 */
async function selectFeatures(page, sel) {
  for (let i = 0; i < sel.length; i++) {
    await page.waitForTimeout(260);
    await tapButton(page, sel[i]); // 0~3 = 부위 선택지
  }
}

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: VIEWPORT,
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
// 소개 화면은 첫 실행에만 떠요 — 투어는 본 화면부터 찍어야 하니 미리 본 것으로 표시해요.
await ctx.addInitScript((k) => localStorage.setItem(k, "1"), "face:onboarded");
const page = await ctx.newPage();

// 1) 홈 (신규)
await page.goto(BASE, { waitUntil: "networkidle" });
await waitText(page, "관상 셀프 분석");
await shot(page, "home-fresh");

// 2) 오늘의 관상 보기 → 부위 선택
await tapText(page, "오늘의 관상 보기");
await waitText(page, "얼굴형은");
await shot(page, "select");

// 3) 5부위 선택 완료 → 결과
await selectFeatures(page, [0, 0, 0, 0, 0]);
await waitText(page, "오늘의 관상이 나왔어요");
await shot(page, "result");

// 4) 해석 섹션 해금 (브라우저에선 광고가 즉시 통과) — 2개 열어 보여주기
await tapText(page, "광고 보고 해석 열기");
await page.waitForTimeout(500);
await tapText(page, "광고 보고 해석 열기");
await page.waitForTimeout(500);
await shot(page, "result-unlocked");

// 5) 도감을 채우기 위해 다양한 부위 조합으로 추가 분석 (여러 동물상 수집)
await tapText(page, "홈으로");
await waitText(page, "오늘 관상 한 번 더");

const patterns = [
  [0, 1, 0, 0, 0],
  [0, 2, 0, 0, 0],
  [1, 0, 0, 0, 0],
  [1, 1, 0, 0, 0],
  [1, 2, 0, 0, 0],
  [2, 0, 0, 0, 0],
  [2, 1, 0, 0, 0],
  [2, 2, 0, 0, 0],
  [3, 0, 0, 0, 0],
  [3, 1, 0, 0, 0],
  [3, 2, 0, 0, 0],
];
for (const sel of patterns) {
  await tapText(page, "오늘 관상 한 번 더");
  await waitText(page, "얼굴형은");
  await selectFeatures(page, sel);
  await waitText(page, "오늘의 관상이 나왔어요");
  await tapText(page, "홈으로");
  await waitText(page, "오늘 관상 한 번 더");
}

// 6) 홈 (기록 쌓인 상태)
await shot(page, "home-active");

// 7) 도감
await tapText(page, "동물상 도감 보기");
await waitText(page, "수집");
await shot(page, "dex");

// 8) 도감에서 동물상 상세 열기 (첫 수집 칸 클릭)
await tapButton(page, 0);
await page.waitForTimeout(400);
await shot(page, "dex-detail");

await browser.close();
console.log(`\n✅ ${n}장 캡처 완료 → ${OUT}/`);
