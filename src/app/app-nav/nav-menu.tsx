import Button from '@mui/material/Button'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { useId, useState } from 'react'
import { Link } from 'react-router'
import type { NavGroup } from '@/app/app-nav/nav-items'

type NavMenuProps = {
  /** One top-level group with its destinations. */
  group: NavGroup
}

/**
 * Dropdown for one app-bar menu group.
 * @param props - The group to render.
 * @returns The bar button and its linked menu items.
 */
export function NavMenu({ group }: NavMenuProps) {
  // Ties the button to the menu for accessibility.
  const menuId = useId()
  // Anchor for the open dropdown. Null means closed.
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
  // True while this group's menu is open.
  const open = anchorEl !== null

  return (
    <>
      <Button
        color="inherit"
        aria-controls={open ? menuId : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={(event) => setAnchorEl(event.currentTarget)}
      >
        {group.label}
      </Button>
      <Menu
        id={menuId}
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
      >
        {group.items.map((item) => (
          <MenuItem
            key={item.to}
            component={Link}
            to={item.to}
            onClick={() => setAnchorEl(null)}
          >
            {item.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}
