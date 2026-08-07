import { Button, TextButton, Top, useToast } from "@toss/tds-mobile";

import { BannerAd } from "../components/BannerAd";
import { canRequestNotifyConsent, requestNotifyConsent } from "../data/notify";
import { EVENT, track } from "../lib/analytics";
import { ANIMALS, TOTAL_ANIMALS, rankOf, todayTip } from "../data/face";
import type { FaceState } from "../hooks/useFaceState";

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

  const onNotify = async () => {
    const r = await requestNotifyConsent();
    if (r != null) {
      track(EVENT.notifyConsent, { result: r });
      if (r !== "agreementRejected") toast.openToast("매일 알림을 받아요!");
    }
  };

  return (
    <div style={{ paddingBottom: 32 }}>
      <Top
        {/* 앱 이름은 토스 상단 바가 이미 보여줘요. 여기서 또 쓰면 헤더가 겹쳐 보여
            "자체 헤더 중복"으로 심사 반려돼요. 대신 무엇을 얻는지를 적어요. */}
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
        <div style={{ marginTop: 20 }}>
          <Button size="large" display="full" onClick={onStart}>
            {doneToday ? "얼굴 관상 한 번 더 보기" : "내 얼굴 관상 보기"}
          </Button>
        </div>
        <div style={{ marginTop: 12 }}>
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

      <div style={{ marginTop: 20 }}>
        <BannerAd slot="home" />
      </div>
    </div>
  );
}
