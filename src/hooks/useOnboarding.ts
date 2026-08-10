import { useCallback, useState } from "react";

import { trackScreen } from "../lib/analytics";

const KEY = "face:coachmark";

/** 코치마크를 봤는지. 저장 자체가 막힌 환경(프라이빗 모드 등)에서는 매번 뜨는 걸 막기 위해
 * 읽기 실패를 "이미 봤음"으로 처리해요. */
function isOnboarded(): boolean {
  try {
    return localStorage.getItem(KEY) != null;
  } catch {
    return true;
  }
}

function markOnboarded(): void {
  try {
    localStorage.setItem(KEY, "1");
  } catch {
    /* noop */
  }
  trackScreen("onboarding_done");
}

/** 첫 실행에만 도는 코치마크 투어. total 단계를 순서대로 진행하고, 다 보거나 건너뛰면
 * 다시 뜨지 않아요. */
export function useOnboarding(total: number) {
  const [index, setIndex] = useState(() => (isOnboarded() ? -1 : 0));

  const next = useCallback(() => {
    setIndex((prev) => {
      if (prev < 0) return prev;
      const nextIndex = prev + 1;
      if (nextIndex >= total) {
        markOnboarded();
        return -1;
      }
      return nextIndex;
    });
  }, [total]);

  const skip = useCallback(() => {
    markOnboarded();
    setIndex(-1);
  }, []);

  return { index, next, skip };
}
