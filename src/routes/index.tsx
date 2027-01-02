import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "../components/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kurma Siddartha" },
      { name: "description", content: "Portfolio of Kurma Siddartha — Full-Stack Developer building scalable Java, Spring Boot, and MERN applications with LLM & AI API integrations." },
      { property: "og:title", content: "Kurma Siddartha" },
      { property: "og:description", content: "Full-Stack Developer · Java · Spring Boot · MERN · LLM & AI APIs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Portfolio />;
}
