import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  appName: "face-reading-bruni",
  brand: {
    displayName: "관상 셀프 분석", // 화면에 노출될 한글 앱 이름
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
  navigationBar: { withBackButton: true, withHomeButton: false },
});
