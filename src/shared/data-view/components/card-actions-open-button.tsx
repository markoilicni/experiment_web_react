import MoreVertIcon from '@mui/icons-material/MoreVert'
import IconButton from '@mui/material/IconButton'

type CardActionsOpenButtonProps = {
  /** Accessible name that includes the row label when available. */
  label: string
  /** Opens this card’s full-card action overlay. */
  onOpen: () => void
}

/**
 * Phone affordance that opens the full-card actions overlay on first touch.
 * @param props - Label and open handler.
 * @returns A trailing more button for the card chrome.
 */
export function CardActionsOpenButton({
  label,
  onOpen,
}: CardActionsOpenButtonProps) {
  return (
    <IconButton
      size="small"
      aria-label={label}
      aria-haspopup="dialog"
      onClick={(event) => {
        // Keep the card’s “close other overlays” handler from firing first.
        event.stopPropagation()
        onOpen()
      }}
    >
      <MoreVertIcon fontSize="small" />
    </IconButton>
  )
}
