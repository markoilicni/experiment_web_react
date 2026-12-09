import CloseIcon from '@mui/icons-material/Close'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import { useEffect, useRef } from 'react'
import { chunkActionsForOverlay } from '@/shared/data-view/action-overlay-rows'
import type { ResolvedRowAction } from '@/shared/data-view/resolve-row-actions'
import type { ActionAppearance } from '@/shared/data-view/types'

type CardActionOverlayProps = {
  /** Permitted actions for this card. */
  actions: ResolvedRowAction[]
  /** Icon strip or labeled buttons, matching desktop appearance. */
  appearance: ActionAppearance
  /** Row label used in the dialog name. */
  rowLabel: string
  /** Hides the overlay without running an action. */
  onClose: () => void
}

/**
 * Absolute full-card phone overlay: action grid plus a smaller Close control.
 * Stays translucent so card content remains visible; does not grow the card.
 * Esc, Close, and taps outside action buttons dismiss without trapping focus.
 * @param props - Actions, appearance, label, and close handler.
 * @returns The overlay panel for one active card.
 */
export function CardActionOverlay({
  actions,
  appearance,
  rowLabel,
  onClose,
}: CardActionOverlayProps) {
  // Rows of action buttons sized for touch (Close stays outside this budget).
  const rows = chunkActionsForOverlay(actions)
  // Close control receives initial focus so Esc / screen readers land here.
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  useEffect(() => {
    /**
     * Dismisses the overlay when the user presses Escape.
     * @param event - Keyboard event from the document.
     */
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  // Shared look for mobile action controls: light grey edge, at least 1/3 of card height.
  const actionButtonClassName =
    'h-full min-h-[33cqh] !border !border-solid !border-slate-300 !bg-white/90'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Actions for ${rowLabel}`}
      className="absolute inset-0 z-20 flex [container-type:size] flex-col justify-center gap-2 rounded-lg bg-white/45 p-3 backdrop-blur-[1px]"
      onClick={(event) => {
        // Keep the card underneath from reopening; only empty overlay area toggles shut.
        event.stopPropagation()
        if ((event.target as HTMLElement).closest('button')) {
          return
        }
        onClose()
      }}
    >
      <div className="flex w-full flex-col gap-2">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex w-full items-stretch gap-2">
            {row.map((action) => (
              // Plain wrapper owns flex growth; MUI styles ignore Tailwind flex on the button.
              <div key={action.id} className="min-h-[33cqh] min-w-0 flex-1">
                {appearance === 'labeled' ? (
                  <Button
                    fullWidth
                    size="medium"
                    color={action.id === 'delete' ? 'error' : 'inherit'}
                    variant="contained"
                    disableElevation
                    startIcon={<span aria-hidden>{action.icon}</span>}
                    className={actionButtonClassName}
                    onClick={() => {
                      action.onClick()
                      onClose()
                    }}
                  >
                    {action.label}
                  </Button>
                ) : (
                  <IconButton
                    size="large"
                    color={action.id === 'delete' ? 'error' : 'default'}
                    aria-label={action.label}
                    className={`${actionButtonClassName} !w-full !rounded-md`}
                    onClick={() => {
                      action.onClick()
                      onClose()
                    }}
                  >
                    <span aria-hidden>{action.icon}</span>
                  </IconButton>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="flex justify-center">
        <IconButton
          ref={closeRef}
          size="small"
          aria-label="Close actions"
          className="min-h-9 min-w-9 !bg-white/80"
          onClick={onClose}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </div>
    </div>
  )
}
