import { getTossShareLink, share } from "@apps-in-toss/web-framework";

import { isInTossApp } from "../lib/tossEnv";

// apps-in-toss.config.ts 의 appName / brand.icon 과 맞춰야 해요.
// "/" 를 넘기면 링크가 만들어지지 않아 공유를 받은 사람이 앱으로 못 들어와요.
const DEEP_LINK = "intoss://face-reading-bruni";
const OG_IMAGE =
  "https://static.toss.im/appsintoss/13203/34d69db6-2742-4ded-abed-f8a5d40de70a.png";

/**
 * 오늘의 관상 결과(동물상)를 공유해요. (토스 공유 링크 + 메시지)
 * 공유 시트가 정상적으로 뜨고 끝나면 true. 브라우저(둘러보기)에서는 개발 편의상 통과(true).
 */
export async function shareResult(animalLabel: string): Promise<boolean> {
  const text = `내 얼굴 관상은 "${animalLabel}" 🪞 너는 무슨 동물상이야?\n[관상 셀프 분석]에서 얼굴 부위만 고르면 바로 나와요.`;
  if (!isInTossApp()) return true; // 브라우저 개발 환경
  try {
    let link = "";
    try {
      link = await getTossShareLink(DEEP_LINK, OG_IMAGE);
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
