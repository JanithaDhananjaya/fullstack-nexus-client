import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import {navTo} from "../utils/navigation.js";

const baseQuery = fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL,
    prepareHeaders: (headers) => {
        const token = localStorage.getItem('token');
        if (token) {
            headers.set('Authorization', `Bearer ${token}`);
        }
        return headers;
    },
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
      console.log('Token expired or invalid, logging out...');

      localStorage.removeItem('token');
      localStorage.removeItem('user');

      navTo('/login');
  }
  return result;
};

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: baseQueryWithReauth,
    tagTypes: ['User', 'Post'],
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (credentials) => ({
                url: '/users/login',
                method: 'POST',
                body: credentials,
            }),
        }),

        getPosts: builder.query({
            query: () => '/posts',
            providesTags: ['Post'],
        }),

        createPost: builder.mutation({
            query: (newPost) => ({
                url: '/posts',
                method: 'POST',
                body: newPost,
            }),
            invalidatesTags: ['Post'],
        })
    }),
});

export const {useLoginMutation, useGetPostsQuery, useCreatePostMutation} = apiSlice;