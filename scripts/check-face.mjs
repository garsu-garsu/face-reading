// 코어 로직 최소 검증: node scripts/check-face.mjs
// (Node 22+ 의 TypeScript 타입 스트리핑으로 .ts 를 그대로 불러와요)
import assert from "node:assert/strict";

import { DAILY_TIPS, TOTAL_ANIMALS, selectionToAnimalId, todayTip } from "../src/data/face.ts";

// 1) 부위 조합 → 동물상은 항상 12종 안에서 결정적으로 정해져요.
for (let a = 0; a < 4; a += 1)
  for (let b = 0; b < 4; b += 1)
    for (let c = 0; c < 4; c += 1)
      for (let d = 0; d < 4; d += 1)
        for (let e = 0; e < 4; e += 1) {
          const id = selectionToAnimalId([a, b, c, d, e]);
          assert.ok(id >= 0 && id < TOTAL_ANIMALS, `범위 밖 결과: ${id}`);
          assert.equal(id, selectionToAnimalId([a, b, c, d, e]), "같은 선택은 같은 결과여야 해요");
        }

// 2) 오늘의 인상 한마디 — 같은 날은 같은 문구, 다음 날은 다른 문구.
assert.equal(todayTip("2026-08-07"), todayTip("2026-08-07"));
assert.notEqual(todayTip("2026-08-07"), todayTip("2026-08-08"));
for (const key of ["2026-01-01", "2026-02-28", "2026-12-31"]) {
  assert.ok(DAILY_TIPS.includes(todayTip(key)), `문구가 목록에 없어요: ${key}`);
}

console.log("OK: 관상 매핑 1024종 + 오늘의 인상 한마디");
