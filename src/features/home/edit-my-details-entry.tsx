import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import CircularProgress from '@mui/material/CircularProgress'
import { useState } from 'react'
import { useSessionStore } from '@/features/auth/session-store'
import { EditUserForm } from '@/features/users/edit-user/edit-user-form'
import { canEditUser } from '@/features/users/edit-user/user-write-permissions'
import { useUserQuery } from '@/features/users'

/**
 * Opens the existing edit-user form for the signed-in person when allowed.
 * @returns The edit-details button and dialog, or nothing when edit is forbidden.
 */
export function EditMyDetailsEntry() {
  // Signed-in person used as the edit target.
  const sessionUser = useSessionStore((state) => state.user)
  // Dialog visibility.
  const [open, setOpen] = useState(false)
  // Full user row for the form (session lacks email/phone/address).
  const userQuery = useUserQuery(sessionUser?.id ?? '')
  // True when this person may edit their own profile under current rules.
  const allowed =
    sessionUser && userQuery.data
      ? canEditUser(sessionUser, userQuery.data)
      : false

  if (!sessionUser) {
    return null
  }

  if (!allowed && !userQuery.isLoading) {
    return null
  }

  return (
    <>
      <Button
        variant="outlined"
        onClick={() => setOpen(true)}
        disabled={userQuery.isLoading || !userQuery.data}
      >
        Edit my details
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Edit my details</DialogTitle>
        <DialogContent>
          {userQuery.isLoading ? (
            <div className="flex justify-center py-6">
              <CircularProgress />
            </div>
          ) : null}
          {userQuery.data ? (
            <EditUserForm
              key={userQuery.data.id}
              user={userQuery.data}
              onClose={() => setOpen(false)}
              onSaved={() => setOpen(false)}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  )
}
