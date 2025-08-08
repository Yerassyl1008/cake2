import { getTodos } from "@/shared/api/generated";
import { useQuery } from "@tanstack/react-query";

export function useGetTodosQuery(limit = 3, skip = 10) {
  return useQuery({
    queryKey: ['todos', limit, skip],
    queryFn: () => getTodos(limit, skip),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  })
}
