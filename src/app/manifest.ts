import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "배움복원 AI",
    short_name: "배움복원",
    description: "나라가 바뀌어도 아이의 배움을 0으로 만들지 않는 서비스",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f2ea",
    theme_color: "#164f45",
    lang: "ko",
  };
}
