import { describe, it, expect } from 'vitest'
import { Status } from '../src/types/task'

describe('Task status', () => {
  it('should have three statuses', () => {
    expect(Object.values(Status)).toEqual([
      'to do',
      'in progress',
      'done',
    ])
  })
})