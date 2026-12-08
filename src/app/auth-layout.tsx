import { Outlet } from 'react-router'

/**
 * Centered card chrome for login and forced password change.
 * Page titles live on the route entry so each screen can name itself.
 * @returns The shared auth card with the nested page.
 */
export function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm rounded-lg bg-white p-6 shadow-sm">
        <Outlet />
      </div>
    </div>
  )
}
