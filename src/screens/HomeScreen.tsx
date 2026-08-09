import { Button, TextButton, Top, useToast } from "@toss/tds-mobile";
import { useEffect, useRef } from "react";

import { CoachMark } from "../components/CoachMark";
import { canRequestNotifyConsent, requestNotifyConsent } from "../data/notify";
import { EVENT, track } from "../lib/analytics";
import { ANIMALS, TOTAL_ANIMALS, rankOf, todayTip } from "../data/face";
import type { FaceState } from "../hooks/useFaceState";
import { useOnboarding } from "../hooks/useOnboarding";

interface Props {
  today: string;
  state: FaceState;
  atRisk: boolean;
  onStart: () => void; // 오늘의 관상 / 한 번 더
  onKeepStreak: () => void; // 광고 보고 연속 기록 지키기
  onGoDex: () => void;
}

const PRIMARY = "#E0913A";
const TEXT = "#3A2E22";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ flex: 1, textAlign: "center" }}>
      <div style={{ fontSize: 20, fontWeight: 800, color: TEXT }}>{value}</div>
      <div style={{ fontSize: 12, color: "#A89A86", marginTop: 2 }}>{label}</div>
    </div>
  );
}

export function HomeScreen({
  today,
  state,
  atRisk,
  onStart,
  onKeepStreak,
  onGoDex,
}: Props) {
  const toast = useToast();
  const rank = rankOf(state.collected.length);
  const doneToday = state.daily.dateKey === today && state.daily.doneCount > 0;
  const todayEntry = state.history.find((h) => h.dateKey === today);
  const todayAnimal = todayEntry != null ? ANIMALS[todayEntry.animalId] : null;

  // 첫 실행에만 도는 코치마크 — 오늘의 한마디 → 도감 → 관상 보기 버튼 순서로 짚어줘요.
  const { index: tourIndex, next: tourNext, skip: tourSkip } = useOnboarding(3);
  const tipRef = useRef<HTMLDivElement>(null);
  const dexRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  // 강조된 요소는 코치마크 덮개에 가려 직접 눌리지 않아요. 화면 전체에서 클릭을 가로채
  // 어디를 눌러도 다음 단계로 넘어가게 합니다. 건너뛰기 버튼만 그대로 통과시켜요.
  useEffect(() => {
    if (tourIndex < 0) return;
    const onClick = (event: MouseEvent) => {
      if ((event.target as HTMLElement | null)?.closest("[data-tour-skip]") != null) return;
      event.preventDefault();
      event.stopPropagation();
      tourNext();
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [tourIndex, tourNext]);

  const onNotify = async () => {
    const r = await requestNotifyConsent();
    if (r != null) {
      track(EVENT.notifyConsent, { result: r });
      if (r !== "agreementRejected") toast.openToast("매일 알림을 받아요!");
    }
  };

  return (
    <div style={{ paddingBottom: 32 }}>
        {/* 앱 이름은 토스 상단 바가 이미 보여줘요. 여기서 또 쓰면 헤더가 겹쳐 보여
        "자체 헤더 중복"으로 심사 반려돼요. 대신 무엇을 얻는지를 적어요. */}
      <Top
        title={
          <Top.TitleParagraph size={28}>내 얼굴은 무슨 동물상?</Top.TitleParagraph>
        }
        subtitleBottom={
          <Top.SubtitleParagraph size={15}>
            눈·코·입만 고르면 바로 보는 무료 얼굴 관상
          </Top.SubtitleParagraph>
        }
      />

      <div style={{ padding: "8px 20px 0" }}>
        {/* 오늘의 인상 한마디 — 관상을 안 봐도 매일 바뀌는 읽을 거리 */}
        <div
          ref={tipRef}
          style={{
            background: "linear-gradient(160deg, #FFF1DC 0%, #FCE3C7 100%)",
            borderRadius: 16,
            padding: "16px 18px",
            marginBottom: 14,
          }}
        >
          <div style={{ fontSize: 13, color: "#A0763A", fontWeight: 700 }}>
            🪞 오늘의 인상 한마디
          </div>
          <div
            style={{ fontSize: 15, lineHeight: 1.7, color: TEXT, marginTop: 6 }}
          >
            {todayTip(today)}
          </div>
        </div>

        {/* 상태 요약 */}
        <div
          style={{
            display: "flex",
            background: "#FBF3E7",
            borderRadius: 16,
            padding: "16px 8px",
          }}
        >
          <Stat label="등급" value={`${rank.emoji}`} />
          <Stat label="연속 기록" value={`${state.streak.count}일`} />
          <Stat label="수집" value={`${state.collected.length}/${TOTAL_ANIMALS}`} />
        </div>
        <div
          style={{
            textAlign: "center",
            fontSize: 13,
            color: PRIMARY,
            fontWeight: 700,
            marginTop: 8,
          }}
        >
          {rank.label}
        </div>

        {/* 연속 기록 위기 → 광고 보고 지키기 */}
        {atRisk && (
          <div
            style={{
              marginTop: 16,
              background: "#FFF4E5",
              borderRadius: 14,
              padding: "14px 16px",
            }}
          >
            <div style={{ fontSize: 14, color: "#7A5B22", marginBottom: 10 }}>
              😢 연속 기록이 끊길 위기예요. 지금 지킬 수 있어요.
            </div>
            <Button variant="weak" display="full" onClick={onKeepStreak}>
              📺 광고 보고 연속 기록 지키기
            </Button>
          </div>
        )}

        {/* 오늘 결과 미리보기 */}
        {doneToday && todayAnimal && (
          <div
            style={{
              marginTop: 16,
              textAlign: "center",
              background: "linear-gradient(160deg, #FFF1DC 0%, #FCE3C7 100%)",
              borderRadius: 16,
              padding: "18px",
            }}
          >
            <div style={{ fontSize: 13, color: "#A89A86" }}>오늘의 동물상</div>
            <div style={{ fontSize: 40, marginTop: 4 }}>{todayAnimal.emoji}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: TEXT }}>
              {todayAnimal.name}
            </div>
          </div>
        )}

        {/* CTA */}
        <div ref={ctaRef} style={{ marginTop: 20 }}>
          <Button size="large" display="full" onClick={onStart}>
            {doneToday ? "얼굴 관상 한 번 더 보기" : "내 얼굴 관상 보기"}
          </Button>
        </div>
        <div ref={dexRef} style={{ marginTop: 12 }}>
          <Button variant="weak" size="large" display="full" onClick={onGoDex}>
            동물상 도감 보기
          </Button>
        </div>

        {canRequestNotifyConsent() && (
          <div style={{ textAlign: "center", marginTop: 14 }}>
            <TextButton size="medium" onClick={onNotify}>
              매일 알림 받기
            </TextButton>
          </div>
        )}
      </div>

      <CoachMark
        targetRef={tipRef}
        open={tourIndex === 0}
        message="오늘의 인상 한마디예요. 관상을 안 봐도 매일 바뀌어요."
        onSkip={tourSkip}
      />
      <CoachMark
        targetRef={dexRef}
        open={tourIndex === 1}
        message="지금까지 모은 동물상은 도감에서 모아 볼 수 있어요."
        onSkip={tourSkip}
      />
      <CoachMark
        targetRef={ctaRef}
        open={tourIndex === 2}
        message="눈·코·입만 고르면 30초 만에 내 얼굴 관상이 나와요."
        onSkip={tourSkip}
      />
    </div>
  );
}
