import axiosClient from './axiosClient';

// Ideally, define endpoints as constants to avoid magic strings
const ENDPOINTS = {
    POSTS: '/posts',
};

const postsApi = {
    // GET: Fetch all posts
    getAll: async () => {
        const response = await axiosClient.get(ENDPOINTS.POSTS);
        return response.data;
    },

    // GET: Fetch a single post by ID
    getById: async (id) => {
        const response = await axiosClient.get(`${ENDPOINTS.POSTS}/${id}`);
        return response.data;
    },

    // POST: Create a new post
    create: async (postData) => {
        const response = await axiosClient.post(ENDPOINTS.POSTS, postData);
        return response.data;
    },

    // PUT: Update an existing post (Full update)
    update: async (id, postData) => {
        const response = await axiosClient.put(`${ENDPOINTS.POSTS}/${id}`, postData);
        return response.data;
    },

    // DELETE: Delete a post
    delete: async (id) => {
        const response = await axiosClient.delete(`${ENDPOINTS.POSTS}/${id}`);
        return response.data;
    },
};

export default postsApi;
