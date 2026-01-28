import api from "../index.js";

const userEndpoints = {
    getAllUsers: (params) => {

        return api.get(`/users`, {
            params
        });
    },
    login: (data, params) => {
        return api.post('/users/login', {
            ...data, expiresInMins: 30
        }, {
            params
        });
    },
    getAuthenticatedUser: (params) => api.get('users/me', {params}),
    getUserById: (id, params) => api.get(`users/${id}`, {
        params
    }),
    getUsersBySearchQuery: (params) => api.get(
        `users/search`

        , {params}),
    filterByKeyAndValue: (params) => {
        // ?key=hair.color&value=Brown
        return api.get(`users/filter`, {
            params
        });
    },
    sortAndOrderUsers: (params) => {
        // ?key=hair.color&value=Brown
        return api.get(`users`, {
            params
        });
    },
    getCartsById: (id, params) => {
        // ?key=hair.color&value=Brown
        return api.get(`users/${id}/carts`, {
            params
        });
    },
    getPostsById: (id, params) => {
        // ?key=hair.color&value=Brown
        return api.get(`users/${id}/posts`, {
            params
        });
    },
    getTodosById: (id, params) => {
        // ?key=hair.color&value=Brown
        return api.get(`users/${id}/todos`, {
            params
        });
    },
    addNewUserToDatabase: (data, params) => {
        return api.post(`/users/add`, data
            , {
                params
            })
    },
    updateAnUser: (id, data, params) => {
        return api.put(`/users/${id}`, data, {params})
    },
    deleteAnUser: (id, params) => {
        return api.delete(`/users/${id}`, {params})
    }
}


export default userEndpoints
