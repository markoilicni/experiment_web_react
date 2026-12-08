/** Discipline returned by list, get, create, and update. */
export type Discipline = {
  id: string
  name: string
  description: string
  createdAt: string
  updatedAt: string
}

/** Body for `POST /api/v1/disciplines`. Both fields are required. */
export type CreateDisciplineInput = {
  name: string
  description: string
}

/** Body for `PATCH /api/v1/disciplines/:id`. Send only changed fields. */
export type UpdateDisciplineInput = {
  name?: string
  description?: string
}

/** Identifies the discipline and the patch to send. */
export type UpdateDisciplineVariables = {
  id: string
  input: UpdateDisciplineInput
}
