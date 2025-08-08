import { Checkbox } from '@/components/ui/checkbox'
import { TodoResponse } from '@/shared/api/types'
import React from 'react'

type Props = TodoResponse

const TodoItem = (props: Props) => {
  return (
    <div className="flex items-center gap-4 w-[500px] h-16 border p-3">
      <p className="w-10 shrink-0">ID: {props.id}</p>
      <Checkbox checked={props.completed} />
      <p className="truncate w-full">{props.todo}</p>
    </div>
  )
}

export default TodoItem
