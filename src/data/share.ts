import { getTossShareLink, share } from "@apps-in-toss/web-framework";

import { isInTossApp } from "../lib/tossEnv";

/**
 * 오늘의 관상 결과(동물상)를 공유해요. (토스 공유 링크 + 메시지)
 * 공유 시트가 정상적으로 뜨고 끝나면 true. 브라우저(둘러보기)에서는 개발 편의상 통과(true).
 */
export async function shareResult(animalLabel: string): Promise<boolean> {
  const text = `내 관상은 "${animalLabel}" 🪞 너는 무슨 동물상이야? [관상 셀프 분석]`;
  if (!isInTossApp()) return true; // 브라우저 개발 환경
  try {
    let link = "";
    try {
      link = await getTossShareLink("/");
    } catch {
      /* 링크 실패해도 텍스트만으로 공유 진행 */
    }
    const message = link !== "" ? `${text}\n${link}` : text;
    await share({ message });
    return true;
  } catch {
    return false;
  }
}
