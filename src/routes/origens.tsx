import OrigensPage from "@/components/pages/Origens/OrigensPage";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/origens")({
  component: OrigensPage,
});
