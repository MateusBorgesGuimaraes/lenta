import OrigensPage from "@/components/pages/Origens/Origens";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/origens")({
  component: OrigensPage,
});
