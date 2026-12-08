import type { Discipline } from '@/features/disciplines'

/** One user–discipline assignment from the API. */
export type UserDisciplineAssignment = {
  id: string
  userId: string
  disciplineId: string
  isMain: boolean
  locked: boolean
  createdAt: string
  updatedAt: string
  discipline: Discipline
}

/** Body for assigning a discipline to a user. */
export type AssignDisciplineInput = {
  disciplineId: string
}

/** Body for marking a discipline as main (or updating lock later). */
export type UpdateUserDisciplineInput = {
  isMain?: true
  locked?: boolean
}

/** Identifies the user and discipline for assign. */
export type AssignDisciplineVariables = {
  userId: string
  input: AssignDisciplineInput
}

/** Identifies the user, discipline, and patch. */
export type UpdateUserDisciplineVariables = {
  userId: string
  disciplineId: string
  input: UpdateUserDisciplineInput
}

/** Identifies the user and discipline for remove. */
export type RemoveUserDisciplineVariables = {
  userId: string
  disciplineId: string
}
