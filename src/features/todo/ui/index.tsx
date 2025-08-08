'use client'

import React, { useState } from 'react'
import { useGetTodosQuery } from '../model/todos-api'
import TodoItem from './todo-item'

const ShowTodos = () => {
  const [limit] = useState(10)
  const [page, setPage] = useState(1)

  const skip = (page - 1) * limit
  const { data, isLoading, isError } = useGetTodosQuery(limit, skip)
  const todos = data?.todos ?? []
  const total = data?.total ?? 0
  const maxPages = Math.ceil(total / limit)

  return (
    <div>
      {isLoading && <p>Загрузка...</p>}
      {isError && <p>Ошибка загрузки данных</p>}
      {!isLoading && !isError && todos.map((todo) => (
        <TodoItem key={todo.id} {...todo} />
      ))}

      <div className='flex gap-4 items-center justify-center mt-4'>
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
          className='px-3 py-1 bg-gray-200 rounded disabled:opacity-50'
        >
          Prev
        </button>

        <span>Страница {page} из {maxPages}</span>

        <button
          onClick={() => setPage((prev) => Math.min(prev + 1, maxPages))}
          disabled={page === maxPages}
          className='px-3 py-1 bg-gray-200 rounded disabled:opacity-50'
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default ShowTodos
