import type { Metadata } from "next";
import { Provider } from "@/components/provider";
import "./global.css";

export const metadata: Metadata = {
  title: {
    template: "%s | ARTEX 가이드",
    default: "ARTEX 가이드",
  },
  description: "AI 에이전트 기반 침투 테스트 플랫폼 ARTEX의 한국어 사용 가이드",
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
