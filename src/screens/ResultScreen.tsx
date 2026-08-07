import { Button, TextButton, Top, useToast } from "@toss/tds-mobile";

import { BannerAd } from "../components/BannerAd";
import { shareResult } from "../data/share";
import { EVENT, track } from "../lib/analytics";
import { ANIMALS, FEATURES, TOTAL_ANIMALS } from "../data/face";

interface Props {
  animalId: number;
  sel: number[];
  isNew: boolean;
  collectedCount: number;
  streakCount: number;
  unlocked: Set<string>; // 광고로 해금한 섹션 키
  onUnlock: (section: string) => void;
  onExtra: () => void; // 광고 보고 관상 하나 더
  onGoDex: () => void;
  onHome: () => void;
}

const PRIMARY = "#E0913A";
const TEXT = "#3A2E22";
const SUB = "#7A6A55";

interface Section {
  key: string;
  title: string;
  body: string;
}

export function ResultScreen({
  animalId,
  sel,
  isNew,
  collectedCount,
  streakCount,
  unlocked,
  onUnlock,
  onExtra,
  onGoDex,
  onHome,
}: Props) {
  const toast = useToast();
  const animal = ANIMALS[animalId];

  const faceReading = FEATURES[0].options[sel[0] ?? 0].reading;

  // 광고로 하나씩 해금하는 6개 섹션 (부위별 해석 4 + 운세 2)
  const sections: Section[] = [
    { key: "eye", title: FEATURES[1].resultTitle, body: FEATURES[1].options[sel[1] ?? 0].reading },
    { key: "brow", title: FEATURES[2].resultTitle, body: FEATURES[2].options[sel[2] ?? 0].reading },
    { key: "nose", title: FEATURES[3].resultTitle, body: FEATURES[3].options[sel[3] ?? 0].reading },
    { key: "mouth", title: FEATURES[4].resultTitle, body: FEATURES[4].options[sel[4] ?? 0].reading },
    { key: "career", title: "💼 직업·성공운", body: animal.career },
    { key: "luck", title: "🍀 올해의 행운 포인트", body: animal.luck },
  ];

  const unlockedCount = sections.filter((s) => unlocked.has(s.key)).length;

  const onShare = async () => {
    const ok = await shareResult(`${animal.emoji} ${animal.name}`);
    if (ok) {
      track(EVENT.shareCompleted, { context: "result" });
      toast.openToast("공유했어요!");
    }
  };

  return (
    <div style={{ paddingBottom: 32 }}>
      <Top
        title={
          <Top.TitleParagraph size={22}>
            내 얼굴 관상 결과가 나왔어요
          </Top.TitleParagraph>
        }
      />

      <div style={{ padding: "8px 20px 0" }}>
        {/* 결과 카드 */}
        <div
          style={{
            background: "linear-gradient(160deg, #FFF1DC 0%, #FCE3C7 100%)",
            borderRadius: 20,
            padding: "28px 20px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 72, lineHeight: 1.1 }}>{animal.emoji}</div>
          <div style={{ fontSize: 24, fontWeight: 800, marginTop: 8, color: TEXT }}>
            {animal.name}
          </div>
          <div style={{ fontSize: 15, color: SUB, marginTop: 8 }}>
            {animal.oneLiner}
          </div>
          {isNew && (
            <div
              style={{
                display: "inline-block",
                marginTop: 14,
                fontSize: 13,
                fontWeight: 700,
                color: PRIMARY,
                background: "#fff",
                borderRadius: 999,
                padding: "6px 12px",
              }}
            >
              ✨ 도감에 새로 추가! ({collectedCount}/{TOTAL_ANIMALS})
            </div>
          )}
        </div>

        {/* 공유 — 결과 카드 바로 아래. 아래로 스크롤하기 전에 자랑할 수 있게 앞으로 뺐어요. */}
        <div style={{ marginTop: 14 }}>
          <Button size="large" display="full" onClick={onShare}>
            🪞 친구에게 내 동물상 자랑하기
          </Button>
        </div>

        {/* 종합평 (무료) */}
        <div
          style={{
            marginTop: 16,
            background: "#FBF3E7",
            borderRadius: 16,
            padding: "16px 18px",
            fontSize: 15,
            lineHeight: 1.7,
            color: TEXT,
          }}
        >
          <div style={{ fontWeight: 700, marginBottom: 6 }}>총평</div>
          {animal.summary}
        </div>

        {/* 얼굴형 해석 (무료 맛보기) */}
        <div
          style={{
            marginTop: 12,
            background: "#FBF3E7",
            borderRadius: 16,
            padding: "16px 18px",
            fontSize: 15,
            lineHeight: 1.7,
            color: TEXT,
          }}
        >
          <div style={{ fontWeight: 700, marginBottom: 6 }}>
            {FEATURES[0].resultTitle}
          </div>
          {faceReading}
        </div>

        {/* 더 깊은 해석 — 광고로 하나씩 해금 */}
        <div
          style={{
            marginTop: 20,
            fontSize: 13,
            color: SUB,
            fontWeight: 700,
          }}
        >
          더 깊은 해석 ({unlockedCount}/{sections.length} 열림)
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            marginTop: 10,
          }}
        >
          {sections.map((s) => {
            const open = unlocked.has(s.key);
            return (
              <div
                key={s.key}
                style={{
                  background: open ? "#FFF8EE" : "#FBF3E7",
                  border: open ? `1px solid #F1DDBE` : "1px solid transparent",
                  borderRadius: 16,
                  padding: "16px 18px",
                }}
              >
                <div style={{ fontWeight: 700, color: TEXT, fontSize: 15 }}>
                  {s.title}
                </div>
                {open ? (
                  <div
                    style={{
                      marginTop: 8,
                      fontSize: 15,
                      lineHeight: 1.7,
                      color: TEXT,
                    }}
                  >
                    {s.body}
                  </div>
                ) : (
                  <div style={{ marginTop: 10 }}>
                    <Button
                      size="medium"
                      variant="weak"
                      display="full"
                      onClick={() => onUnlock(s.key)}
                    >
                      📺 광고 보고 해석 열기
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 연속 기록 */}
        <div
          style={{
            textAlign: "center",
            marginTop: 18,
            fontSize: 14,
            color: SUB,
          }}
        >
          🔥 연속 기록 {streakCount}일째
        </div>

        {/* 액션 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            marginTop: 16,
          }}
        >
          <Button variant="weak" display="full" onClick={onExtra}>
            📺 광고 보고 관상 하나 더
          </Button>
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <TextButton size="medium" onClick={onGoDex}>
                도감 보기
              </TextButton>
            </div>
            <div style={{ flex: 1, textAlign: "right" }}>
              <TextButton size="medium" onClick={onHome}>
                홈으로
              </TextButton>
            </div>
          </div>
        </div>

        {/* 면책 */}
        <div
          style={{
            textAlign: "center",
            marginTop: 18,
            fontSize: 12,
            color: "#A89A86",
            lineHeight: 1.6,
          }}
        >
          재미로 보는 관상 콘텐츠예요. 모든 보상은 앱 내 가상 보상이에요.
        </div>
      </div>

      <div style={{ marginTop: 20 }}>
        <BannerAd slot="result" />
      </div>
    </div>
  );
}
