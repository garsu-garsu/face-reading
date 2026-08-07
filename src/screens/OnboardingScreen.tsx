import { Button, Top } from "@toss/tds-mobile";

import { ANIMALS, todayTip } from "../data/face";

interface Props {
  today: string;
  onStart: () => void;
}

const TEXT = "#3A2E22";
const SUB = "#7A6A55";

/**
 * 첫 실행에 한 번만 보여주는 소개 화면.
 * 설명을 읽히기 전에 "오늘의 인상 한마디"와 나올 수 있는 동물상을 먼저 보여줘요 —
 * 아무것도 안 해도 3초 안에 얻는 게 있어야 첫 화면에서 나가지 않아요.
 */
export function OnboardingScreen({ today, onStart }: Props) {
  return (
    <div style={{ paddingBottom: 32 }}>
        {/* 앱 이름은 토스 상단 바가 이미 보여줘요 — 여기서 또 쓰면 헤더가 겹쳐 보여요. */}
      <Top
        title={<Top.TitleParagraph size={26}>얼굴 관상 보기</Top.TitleParagraph>}
        subtitleBottom={
          <Top.SubtitleParagraph size={15}>
            얼굴 부위만 고르면 나오는 무료 관상 · 내 얼굴은 무슨 동물상?
          </Top.SubtitleParagraph>
        }
      />

      <div style={{ padding: "8px 20px 0" }}>
        {/* 오늘의 인상 한마디 — 관상을 보기 전에도 읽을 거리 하나 */}
        <div
          style={{
            background: "linear-gradient(160deg, #FFF1DC 0%, #FCE3C7 100%)",
            borderRadius: 16,
            padding: "18px 20px",
          }}
        >
          <div style={{ fontSize: 13, color: "#A0763A", fontWeight: 700 }}>
            🪞 오늘의 인상 한마디
          </div>
          <div
            style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: TEXT,
              marginTop: 6,
            }}
          >
            {todayTip(today)}
          </div>
        </div>

        {/* 어떤 결과가 나오는지 미리 보여줘요 */}
        <div
          style={{
            marginTop: 14,
            background: "#FBF3E7",
            borderRadius: 16,
            padding: "16px 18px",
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 800, color: TEXT }}>
            이 중에 내 동물상이 있어요
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              justifyContent: "center",
              fontSize: 26,
              marginTop: 10,
            }}
          >
            {ANIMALS.map((a) => (
              <span key={a.id}>{a.emoji}</span>
            ))}
          </div>
          <div
            style={{
              fontSize: 14,
              lineHeight: 1.6,
              color: SUB,
              marginTop: 10,
              textAlign: "center",
            }}
          >
            얼굴형·눈·눈썹·코·입 5가지만 고르면 30초 만에 결과가 나와요.
            <br />
            고른 조합에 따라 결과가 정해져요(랜덤 아님).
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <Button size="xlarge" display="full" onClick={onStart}>
            내 얼굴 관상 보기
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
