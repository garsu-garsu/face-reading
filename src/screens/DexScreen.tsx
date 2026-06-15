import { TextButton, Top } from "@toss/tds-mobile";
import { useState } from "react";

import { BannerAd } from "../components/BannerAd";
import { ANIMALS, TOTAL_ANIMALS, rankOf } from "../data/face";

interface Props {
  collected: number[];
  onBack: () => void;
}

const PRIMARY = "#E0913A";
const TEXT = "#3A2E22";

export function DexScreen({ collected, onBack }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const collectedSet = new Set(collected);
  const rank = rankOf(collected.length);

  return (
    <div style={{ paddingBottom: 32 }}>
      <Top
        title={<Top.TitleParagraph size={22}>동물상 도감</Top.TitleParagraph>}
        subtitleBottom={
          <Top.SubtitleParagraph size={15}>
            {`${rank.emoji} ${rank.label} · ${collected.length}/${TOTAL_ANIMALS} 수집`}
          </Top.SubtitleParagraph>
        }
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 10,
          padding: "16px 20px 0",
        }}
      >
        {ANIMALS.map((a) => {
          const has = collectedSet.has(a.id);
          return (
            <button
              key={a.id}
              onClick={() => has && setOpen(open === a.id ? null : a.id)}
              style={{
                aspectRatio: "1 / 1",
                borderRadius: 14,
                border: "none",
                background: has ? "#FBF0DD" : "#F3F1ED",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
                cursor: has ? "pointer" : "default",
                outline:
                  open === a.id ? `2px solid ${PRIMARY}` : "2px solid transparent",
              }}
            >
              <span style={{ fontSize: 26, filter: has ? "none" : "grayscale(1)" }}>
                {has ? a.emoji : "❓"}
              </span>
              <span
                style={{
                  fontSize: 10,
                  color: has ? TEXT : "#B6AB99",
                  fontWeight: 600,
                  textAlign: "center",
                  lineHeight: 1.1,
                  padding: "0 2px",
                }}
              >
                {has ? a.name : "잠금"}
              </span>
            </button>
          );
        })}
      </div>

      {/* 선택한 동물상 상세 */}
      {open != null && (
        <div style={{ padding: "16px 20px 0" }}>
          <div
            style={{
              background: "#FBF3E7",
              borderRadius: 16,
              padding: "18px",
            }}
          >
            <div style={{ fontSize: 17, fontWeight: 800, color: TEXT }}>
              {ANIMALS[open].emoji} {ANIMALS[open].name}
            </div>
            <div
              style={{
                fontSize: 14,
                lineHeight: 1.7,
                color: TEXT,
                marginTop: 8,
              }}
            >
              {ANIMALS[open].summary}
            </div>
            <div
              style={{
                marginTop: 12,
                fontSize: 14,
                lineHeight: 1.7,
                color: TEXT,
              }}
            >
              <b>💼 직업·성공운</b>
              <br />
              {ANIMALS[open].career}
            </div>
            <div
              style={{
                marginTop: 12,
                fontSize: 14,
                lineHeight: 1.7,
                color: TEXT,
              }}
            >
              <b>🍀 올해의 행운 포인트</b>
              <br />
              {ANIMALS[open].luck}
            </div>
          </div>
        </div>
      )}

      <div style={{ textAlign: "center", marginTop: 20 }}>
        <TextButton size="medium" onClick={onBack}>
          홈으로
        </TextButton>
      </div>

      <div style={{ marginTop: 16 }}>
        <BannerAd slot="dex" />
      </div>
    </div>
  );
}
