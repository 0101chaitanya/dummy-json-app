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
    // getUser
}


export default userEndpoints
