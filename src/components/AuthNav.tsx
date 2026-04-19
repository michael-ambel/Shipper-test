import { Link } from '@tanstack/react-router'
import { useSession, signOutUser } from '@/lib/auth-client'
import { useState } from 'react'

export function AuthNav() {
  const { data: session, isPending } = useSession()
  const [open, setOpen] = useState(false)

  if (isPending) {
    return (
      <div className="fixed top-4 right-4 z-50">
        <div className="h-10 w-24 rounded-full bg-white/10 backdrop-blur-md animate-pulse" />
      </div>
    )
  }

  if (!session) {
    return (
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
        <Link
          to="/signin"
          className="px-4 py-2 rounded-full text-sm font-medium text-white bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all"
        >
          Sign in
        </Link>
        <Link
          to="/signup"
          className="px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 hover:shadow-lg hover:shadow-indigo-500/30 transition-all"
        >
          Sign up
        </Link>
      </div>
    )
  }

  const user = session.user
  const initial = (user?.name ?? user?.email ?? '?').charAt(0).toUpperCase()

  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
          {initial}
        </div>
        <span className="text-sm text-white font-medium max-w-[120px] truncate">
          {user?.name ?? user?.email}
        </span>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-64 rounded-xl bg-slate-900/95 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-white/10">
            <div className="text-sm font-semibold text-white truncate">{user?.name ?? 'Member'}</div>
            <div className="text-xs text-slate-400 truncate">{user?.email}</div>
          </div>
          <button
            onClick={async () => {
              await signOutUser()
              setOpen(false)
            }}
            className="w-full text-left px-4 py-3 text-sm text-slate-200 hover:bg-white/5 transition-colors"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}
