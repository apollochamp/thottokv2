import { createFileRoute } from "@tanstack/react-router";
import { ThottokGame } from "@/components/ThottokGame";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <ThottokGame />;
}
