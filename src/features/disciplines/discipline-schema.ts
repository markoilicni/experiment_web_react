import { z } from 'zod'

/**
 * Checks create and edit discipline forms.
 * Name and description are both required by the API create DTO.
 */
export const disciplineSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  description: z.string().trim().min(1, 'Description is required'),
})

/** Values collected by the discipline form. */
export type DisciplineFormValues = z.infer<typeof disciplineSchema>
