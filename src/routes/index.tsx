import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "../components/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kurma Siddartha — Full Stack Developer & DSA Enthusiast" },
      { name: "description", content: "Portfolio of Kurma Siddartha — Final year CSE student building scalable full-stack applications with Java, MERN, and strong DSA fundamentals." },
      { property: "og:title", content: "Kurma Siddartha — Full Stack Developer" },
      { property: "og:description", content: "Final year CSE student · Java · MERN · DSA. Explore projects, skills, and achievements." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Portfolio />;
}
