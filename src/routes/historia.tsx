import HistoriaPage from "@/components/pages/historia/HistoriaPage";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/historia")({
  component: HistoriaPage,
});
