import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  appName: "face-reading-bruni",
  brand: {
    displayName: "관상 동물상 테스트", // 화면에 노출될 한글 앱 이름
    primaryColor: "#E0913A", // 따뜻한 앰버·골드 (관상/운세 무드)
    icon: "https://static.toss.im/appsintoss/13203/34d69db6-2742-4ded-abed-f8a5d40de70a.png", // 배포 시 아이콘 이미지 주소
  },
  web: {
    host: "localhost",
    port: 5173,
    commands: {
      dev: "vite dev",
      build: "vite build",
    },
  },
  permissions: [],
  outdir: "dist",
  // 심사 반려(관상 셀프 분석): 네이티브 뒤로가기와 앱 자체 화면 이동이 겹쳐 보인다는
  // 지적을 받아 네이티브 뒤로가기를 껐어요. 화면 안의 버튼과 시스템 뒤로가기로 이동해요.
  navigationBar: {
    // 앱인토스 비게임 표준 내비게이션 바 — 좌측 뒤로가기는 모든 화면에서 동작해야 해요.
    // 끄면 "표준 내비게이션 바 미적용"으로 심사 반려돼요.
    withBackButton: true,
    withHomeButton: false,
  },
});
