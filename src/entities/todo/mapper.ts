import { Todo } from "./types";

export const maptoTodos = (data: Todo[]) => {
    return data.map((item) => ({
        id: item.id,
        title: item.title,
        completed: item.completed
      }));
    
}