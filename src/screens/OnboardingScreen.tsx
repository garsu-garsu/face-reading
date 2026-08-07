import { Button, Top } from "@toss/tds-mobile";

interface Props {
  onStart: () => void;
}

const TEXT = "#3A2E22";
const SUB = "#7A6A55";

const STEPS = [
  {
    emoji: "👤",
    title: "얼굴 부위 5가지를 골라요",
    body: "얼굴형·눈·눈썹·코·입을 차례로 고르면 돼요. 고른 조합에 따라 결과가 정해져요(랜덤 아님).",
  },
  {
    emoji: "🐶",
    title: "내 동물상이 나와요",
    body: "12가지 동물상 중 하나와 총평을 무료로 봐요. 광고를 보면 성격·재물운·직업운 같은 더 깊은 해석을 하나씩 열 수 있어요.",
  },
  {
    emoji: "📒",
    title: "도감을 채워요",
    body: "만난 동물상은 도감에 쌓여요. 매일 확인하면 연속 기록과 등급이 올라가요.",
  },
];

/** 첫 실행에 한 번만 보여주는 소개 화면. */
export function OnboardingScreen({ onStart }: Props) {
  return (
    <div style={{ paddingBottom: 32 }}>
      <Top
        title={<Top.TitleParagraph size={26}>관상 셀프 분석</Top.TitleParagraph>}
        subtitleBottom={
          <Top.SubtitleParagraph size={15}>
            내 얼굴은 무슨 동물상? 부위로 보는 오늘의 관상
          </Top.SubtitleParagraph>
        }
      />

      <div style={{ padding: "8px 20px 0" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {STEPS.map((s) => (
            <div
              key={s.title}
              style={{
                display: "flex",
                gap: 14,
                alignItems: "flex-start",
                background: "#FBF3E7",
                borderRadius: 16,
                padding: "16px 18px",
              }}
            >
              <div style={{ fontSize: 28, lineHeight: 1.2 }}>{s.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: TEXT }}>
                  {s.title}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    lineHeight: 1.6,
                    color: SUB,
                    marginTop: 4,
                  }}
                >
                  {s.body}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 22 }}>
          <Button size="xlarge" display="full" onClick={onStart}>
            시작하기
          </Button>
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: 18,
            fontSize: 12,
            color: "#A89A86",
            lineHeight: 1.6,
          }}
        >
          재미로 보는 관상 콘텐츠예요. 과학적 사실이나 단정적 진단이 아니에요.
          <br />
          모든 보상은 앱 내 가상 보상이에요.
        </div>
      </div>
    </div>
  );
}
