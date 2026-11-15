import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/origens')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/origem"!</div>
}
