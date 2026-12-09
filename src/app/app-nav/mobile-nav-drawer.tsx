import LogoutIcon from '@mui/icons-material/Logout'
import MenuIcon from '@mui/icons-material/Menu'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import ListSubheader from '@mui/material/ListSubheader'
import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { isNavItemActive } from '@/app/app-nav/nav-active'
import type { NavGroup } from '@/app/app-nav/nav-items'

type MobileNavDrawerProps = {
  /** Role-filtered groups already resolved for the bar. */
  groups: readonly NavGroup[]
  /** Ends the session; same handler as the desktop Log out button. */
  onLogout: () => void
  /** True while the logout request is in flight. */
  logoutPending: boolean
}

/**
 * Phone hamburger that opens a drawer of the same role menus as the desktop bar.
 * Log out sits after the nav groups so the mobile app bar stays brand + menu only.
 * @param props - Nav groups and logout controls.
 * @returns Hamburger control and temporary drawer (md:hidden).
 */
export function MobileNavDrawer({
  groups,
  onLogout,
  logoutPending,
}: MobileNavDrawerProps) {
  // Whether the drawer panel is open.
  const [open, setOpen] = useState(false)
  // Current path so active destinations can be highlighted.
  const location = useLocation()

  /**
   * Closes the drawer after a navigation or logout tap.
   */
  function closeDrawer() {
    setOpen(false)
  }

  return (
    <div className="md:hidden">
      <IconButton
        color="inherit"
        edge="end"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        onClick={() => setOpen(true)}
      >
        <MenuIcon />
      </IconButton>
      <Drawer
        id="mobile-nav-drawer"
        anchor="right"
        open={open}
        onClose={closeDrawer}
        ModalProps={{ keepMounted: true }}
      >
        <nav
          className="flex h-full w-[min(100vw-3rem,20rem)] flex-col"
          aria-label="Main"
        >
          <List disablePadding className="flex-1 py-2">
            {groups.flatMap((group) => [
              <ListSubheader
                key={`${group.id}-label`}
                component="div"
                className="bg-transparent px-4 py-2 text-xs font-semibold tracking-wide text-slate-500"
              >
                {group.label}
              </ListSubheader>,
              ...group.items.map((item) => {
                // Highlight list routes and their nested drill-downs.
                const selected = isNavItemActive(location.pathname, item.to)
                return (
                  <ListItemButton
                    key={item.to}
                    component={Link}
                    to={item.to}
                    selected={selected}
                    onClick={closeDrawer}
                    sx={{ minHeight: 48, px: 2.5, py: 1.25 }}
                  >
                    <ListItemText
                      primary={item.label}
                      slotProps={{
                        primary: {
                          sx: { fontSize: '1rem', lineHeight: 1.35 },
                        },
                      }}
                    />
                  </ListItemButton>
                )
              }),
            ])}
          </List>
          <Divider />
          <List disablePadding className="py-1">
            <ListItemButton
              disabled={logoutPending}
              onClick={() => {
                closeDrawer()
                onLogout()
              }}
              sx={{ minHeight: 48, px: 2.5, py: 1.25 }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary="Log out"
                slotProps={{
                  primary: {
                    sx: { fontSize: '1rem', lineHeight: 1.35 },
                  },
                }}
              />
            </ListItemButton>
          </List>
        </nav>
      </Drawer>
    </div>
  )
}
