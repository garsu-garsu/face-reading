import { useCallback, useState } from "react";

import { isConsecutive, dayBefore } from "../lib/dateKey";

export interface HistoryEntry {
  dateKey: string;
  animalId: number;
}

export interface FaceState {
  collected: number[]; // 수집한 동물상 id
  history: HistoryEntry[]; // 최근 결과 기록
  streak: { count: number; lastDateKey: string };
  daily: { dateKey: string; doneCount: number }; // 오늘 분석 횟수
}

const KEY = "face:state";

const EMPTY: FaceState = {
  collected: [],
  history: [],
  streak: { count: 0, lastDateKey: "" },
  daily: { dateKey: "", doneCount: 0 },
};

function load(): FaceState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<FaceState>;
    return {
      collected: parsed.collected ?? [],
      history: parsed.history ?? [],
      streak: parsed.streak ?? { count: 0, lastDateKey: "" },
      daily: parsed.daily ?? { dateKey: "", doneCount: 0 },
    };
  } catch {
    return EMPTY;
  }
}

function save(state: FaceState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* 저장 실패 무시(시크릿 모드 등) */
  }
}

export interface CompleteResult {
  isNew: boolean; // 도감에 처음 추가된 동물상인지
  collectedCount: number;
  streakCount: number;
}

export function useFaceState() {
  const [state, setState] = useState<FaceState>(() => load());

  const update = useCallback((next: FaceState) => {
    save(next);
    setState(next);
  }, []);

  /** 오늘의 관상 분석을 완료하고 결과를 기록해요. 첫 분석이면 연속 기록을 갱신. */
  const completeReading = useCallback(
    (today: string, animalId: number): CompleteResult => {
      const firstToday = state.daily.dateKey !== today;
      const isNew = !state.collected.includes(animalId);

      let streak = state.streak;
      if (firstToday) {
        const count = isConsecutive(streak.lastDateKey, today)
          ? streak.count + 1
          : 1;
        streak = { count, lastDateKey: today };
      }

      const daily = firstToday
        ? { dateKey: today, doneCount: 1 }
        : { dateKey: today, doneCount: state.daily.doneCount + 1 };

      const next: FaceState = {
        ...state,
        collected: isNew ? [...state.collected, animalId] : state.collected,
        history: [{ dateKey: today, animalId }, ...state.history].slice(0, 60),
        streak,
        daily,
      };
      update(next);
      return {
        isNew,
        collectedCount: next.collected.length,
        streakCount: streak.count,
      };
    },
    [state, update],
  );

  /** 연속 기록 끊김이 위험한 상태인지 (마지막 기록이 어제도 오늘도 아님 + 기록 있음) */
  const streakAtRisk = useCallback(
    (today: string): boolean => {
      const last = state.streak.lastDateKey;
      if (!last || state.streak.count <= 0) return false;
      if (last === today) return false;
      return !isConsecutive(last, today); // 어제가 아니면 위험
    },
    [state.streak],
  );

  /** 연속 기록 지키기(광고 보상 후): 마지막 기록일을 어제로 당겨 오늘 완료 시 이어지게 함 */
  const keepStreak = useCallback(
    (today: string) => {
      update({
        ...state,
        streak: { ...state.streak, lastDateKey: dayBefore(today) },
      });
    },
    [state, update],
  );

  return {
    state,
    completeReading,
    streakAtRisk,
    keepStreak,
  };
}
