export type Role = 'SUPER' | 'MANAGER' | 'PDP' | 'USER'

/** Signed-in person kept in Zustand after login or refresh. */
export type SessionUser = {
  id: string
  username: string
  name: string
  role: Role
  /** True until this person replaces a temporary password. */
  mustChangePassword: boolean
}

/** Payload from login and token refresh. */
export type AuthResponse = {
  accessToken: string
  refreshToken: string
  expiresIn: string
  user: SessionUser
}
