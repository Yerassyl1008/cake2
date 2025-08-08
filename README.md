## Todos (Next.js 15, TypeScript, FSD)

Легкий пример приложения на Next.js (App Router) c FSD-архитектурой: список задач с пагинацией, React Query для данных, axios для API, Tailwind v4 и shadcn/ui для UI.

### Стек

- **Framework**: Next.js 15 (App Router), React 19, TypeScript
- **Стили**: Tailwind CSS v4
- **UI**: shadcn/ui (Radix UI)
- **Данные**: TanStack Query v5
- **HTTP**: axios
- **Валидация/формы**: Zod, React Hook Form (подключены в deps)
- **Состояние**: Zustand (в deps)
- **Архитектура**: FSD (Feature-Sliced Design)
- **Иконки**: lucide-react

### Быстрый старт

1. Установите зависимости:

```bash
npm i
# или pnpm i / yarn / bun
```

2. Настройте переменные окружения (`.env.local`):

```bash
NEXT_PUBLIC_API_URL=https://dummyjson.com/todos
# Пример: публичный JSON API для todos.
# Важно: это значение используется как baseURL для axios.
```

3. Запуск:

```bash
npm run dev
```

Откройте `http://localhost:3000`.

4. Сборка/production:

```bash
npm run build
npm start
```

### Скрипты

- **dev**: запуск dev-сервера (Turbopack)
- **build**: сборка
- **start**: запуск в production-режиме
- **lint**: линтинг

### Структура проекта (FSD)

```text
src/
  app/                 # App Router: layout, страницы, провайдеры
    layout.tsx
    page.tsx
    providers.tsx
    todo/[id]/page.tsx
  components/ui/       # shadcn/ui компоненты
  entities/            # Базовые сущности домена
    todo/
      types.ts
      mapper.ts
  features/            # Фичи (готовые блоки с логикой и UI)
    todo/
      model/todos-api.ts
      ui/
        index.tsx
        todo-item.tsx
  hooks/               # Общие хуки
  lib/                 # Утилиты (напр. cn)
  shared/
    api/               # Клиент API: axios instance, endpoints, types, query-client
      api.config.ts
      api.instance.ts
      generated.ts
      query-client.ts
      types.ts
    constants/
      endpoints.ts
  views/               # Компоновки страниц/сцен
    home/home.tsx
    todo-item/todo-item.tsx
```

### Архитектура и ключевые модули

- **Провайдер данных**: TanStack Query подключён глобально через `QueryProvider`:

```startLine:endLine:filepath
1:13:src/app/providers.tsx
'use client'

import { queryClient } from "@/shared/api/query-client";
import { QueryClientProvider } from "@tanstack/react-query";

export function QueryProvider({ children }: { children: React.ReactNode }) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
```

- **Глобальное подключение провайдера**:

```startLine:endLine:filepath
21:33:src/app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="...">
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  )
}
```

- **Фича Todos**:
  - `useGetTodosQuery(limit, skip)` — загрузка списка с пагинацией.
  - `ShowTodos` — вывод и пагинация, `TodoItem` — строка задачи.

### API и данные

- **Базовый URL** берётся из `NEXT_PUBLIC_API_URL`:

```startLine:endLine:filepath
3:9:src/shared/api/api.instance.ts
export const apiInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { "Content-Type": "application/json" },
});
```

- **Endpoints** и вызовы:

```startLine:endLine:filepath
1:9:src/shared/constants/endpoints.ts
export const API_ENDPOINTS = {
  TODOS: {
    GET: (limit: number, skip: number) => `?limit=${limit}&skip=${skip}`,
    GET_BY_ID: (id: number) => `/${id}`,
    CREATE: '/add',
    EDIT: (id: number) => `/${id}`,
    DELETE: (id: number) => `/${id}`,
  }
}
```

```startLine:endLine:filepath
5:10:src/shared/api/generated.ts
export const getTodos = (limit: number, skip: number) => {
  return createInstance<TodosResponse>({
    url: API_ENDPOINTS.TODOS.GET(limit, skip),
    method: "get",
  });
}
```
