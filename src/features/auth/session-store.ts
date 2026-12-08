import { create } from 'zustand'
import { setSessionRefreshedHandler } from '@/shared/api/client'
import { queryClient } from '@/shared/api/query-client'
import type { AuthResponse, SessionUser } from '@/shared/auth/types'
import { clearTokens, saveTokens } from '@/shared/auth/tokens'
import { setUnauthorizedHandler } from '@/shared/auth/unauthorized'

/** Auth session held in memory for the current browser tab. */
type SessionState = {
  /** Signed-in person, or null when logged out. */
  user: SessionUser | null
  /** Stores tokens and the user summary from login or refresh. */
  setSession: (response: AuthResponse) => void
  /** Clears the temporary-password gate after a successful own-password change. */
  markPasswordChanged: () => void
  /** Drops tokens and the signed-in user. */
  clearSession: () => void
}

/**
 * Copies the fields the shell and guards need from an auth response user.
 * Missing `mustChangePassword` is treated as false so older payloads stay usable.
 * @param user - User object from login or refresh.
 * @returns The session user stored in Zustand.
 */
function toSessionUser(user: AuthResponse['user']): SessionUser {
  return {
    id: user.id,
    username: user.username,
    name: user.name,
    role: user.role,
    mustChangePassword: Boolean(user.mustChangePassword),
  }
}

export const useSessionStore = create<SessionState>((set) => ({
  user: null,
  setSession: (response) => {
    saveTokens(response.accessToken, response.refreshToken)
    set({ user: toSessionUser(response.user) })
  },
  markPasswordChanged: () => {
    set((state) => {
      if (!state.user) {
        return state
      }
      return {
        user: { ...state.user, mustChangePassword: false },
      }
    })
  },
  clearSession: () => {
    clearTokens()
    set({ user: null })
  },
}))

setUnauthorizedHandler(() => {
  // A failed refresh must not leave the previous user's rows in the cache.
  queryClient.clear()
  useSessionStore.getState().clearSession()
})

setSessionRefreshedHandler((response) => {
  useSessionStore.getState().setSession(response)
})
