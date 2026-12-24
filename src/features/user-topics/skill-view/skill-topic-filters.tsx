import Button from '@mui/material/Button'
import {
  emptySkillTopicFilter,
  isSkillTopicFilterActive,
  type SkillCheckedFilter,
  type SkillTopicFilter,
} from '@/features/user-topics/skill-view/skill-topic-filter'

type SkillTopicFiltersProps = {
  /** Current PDP and checked filter values. */
  value: SkillTopicFilter
  /**
   * Called when the user changes a filter button.
   * @param next - Filter to apply after the click.
   */
  onChange: (next: SkillTopicFilter) => void
}

/**
 * Filter buttons above the discipline skill accordion.
 * ALL clears every axis. PDP toggles. CHECKED and NOT CHECKED are exclusive.
 * @param props - Current filter and change handler.
 * @returns The filter button row.
 */
export function SkillTopicFilters({ value, onChange }: SkillTopicFiltersProps) {
  // True when ALL should look selected.
  const allActive = !isSkillTopicFilterActive(value)

  /**
   * Clears PDP and checked filters.
   */
  function clearFilters(): void {
    onChange(emptySkillTopicFilter())
  }

  /**
   * Turns the PDP-only axis on or off.
   */
  function togglePdp(): void {
    onChange({ ...value, pdpOnly: !value.pdpOnly })
  }

  /**
   * Selects CHECKED or NOT CHECKED, or clears that axis when it is already on.
   * @param next - Checked axis to apply.
   */
  function toggleChecked(next: Exclude<SkillCheckedFilter, 'all'>): void {
    onChange({
      ...value,
      checked: value.checked === next ? 'all' : next,
    })
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        size="small"
        variant={allActive ? 'contained' : 'outlined'}
        aria-pressed={allActive}
        onClick={clearFilters}
      >
        ALL
      </Button>
      <Button
        size="small"
        variant={value.pdpOnly ? 'contained' : 'outlined'}
        aria-pressed={value.pdpOnly}
        onClick={togglePdp}
      >
        PDP
      </Button>
      <Button
        size="small"
        variant={value.checked === 'checked' ? 'contained' : 'outlined'}
        aria-pressed={value.checked === 'checked'}
        onClick={() => toggleChecked('checked')}
      >
        CHECKED
      </Button>
      <Button
        size="small"
        variant={value.checked === 'unchecked' ? 'contained' : 'outlined'}
        aria-pressed={value.checked === 'unchecked'}
        onClick={() => toggleChecked('unchecked')}
      >
        NOT CHECKED
      </Button>
    </div>
  )
}
