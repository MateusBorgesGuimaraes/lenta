import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/cafes/$slug')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/cafes/$slug"!</div>
}
