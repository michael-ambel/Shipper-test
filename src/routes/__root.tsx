import { createRootRoute, Outlet } from '@tanstack/react-router'
import { AuthNav } from '@/components/AuthNav'

export const Route = createRootRoute({
  component: () => (
    <>
      <AuthNav />
      <Outlet />
    </>
  ),
})
