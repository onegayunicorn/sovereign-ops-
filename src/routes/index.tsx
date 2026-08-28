import { createFileRoute } from "@tanstack/react-router";
import { SovereignOS } from "@/components/os/SovereignOS";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <SovereignOS />;
}
