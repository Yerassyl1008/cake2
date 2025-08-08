export const API_ENDPOINTS = {
    TODOS: {
        GET: (limit: number, skip: number) => `?limit=${limit}&skip=${skip}`,
        GET_BY_ID: (id: number) => `/${id}`,
        CREATE: '/add',
        EDIT: (id: number) => `/${id}`, 
        DELETE: (id: number) => `/${id}`,
    }
}
