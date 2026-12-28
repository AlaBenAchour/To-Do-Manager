export enum Status {
  TODO = 'to do',
  IN_PROGRESS = 'in progress',
  DONE = 'done'
}

 
export interface Task {
  id: number | string
  title: string
  status: Status
}

export interface DropdownOption {
  label: string
  value: string | number
  disabled?: boolean
}

export type Option = string | DropdownOption

export type TaskPayload = {
  title: string
  status: Status
}

export type UpdateTaskPayload = TaskPayload & {
  id: number | string
}

export type Filter = 'all' | Status