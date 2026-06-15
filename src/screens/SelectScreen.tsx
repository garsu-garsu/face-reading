import { Button, TextButton, Top } from "@toss/tds-mobile";
import { useState } from "react";

import { FEATURES } from "../data/face";

interface Props {
  onDone: (sel: number[]) => void;
  onBack: () => void;
}

/** 5개 부위(얼굴형·눈·눈썹·코·입)를 차례로 선택해요. 다 고르면 결정적으로 동물상이 정해져요. */
export function SelectScreen({ onDone, onBack }: Props) {
  const [step, setStep] = useState(0);
  const [sel, setSel] = useState<number[]>([]);

  const feature = FEATURES[step];

  const pick = (idx: number) => {
    const next = [...sel, idx];
    if (step + 1 >= FEATURES.length) {
      onDone(next);
      return;
    }
    setSel(next);
    setStep(step + 1);
  };

  return (
    <div style={{ paddingBottom: 32 }}>
      <Top
        title={
          <Top.TitleParagraph size={22}>
            {feature.selectTitle}
          </Top.TitleParagraph>
        }
        subtitleBottom={
          <Top.SubtitleParagraph size={15}>
            {`${step + 1} / ${FEATURES.length} · 가장 비슷한 걸 골라요`}
          </Top.SubtitleParagraph>
        }
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          padding: "20px 24px 0",
        }}
      >
        {feature.options.map((opt, idx) => (
          <Button
            key={idx}
            size="large"
            display="full"
            variant="weak"
            onClick={() => pick(idx)}
          >
            {opt.label}
          </Button>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 18 }}>
        <TextButton size="medium" onClick={onBack}>
          그만두기
        </TextButton>
      </div>
    </div>
  );
}
