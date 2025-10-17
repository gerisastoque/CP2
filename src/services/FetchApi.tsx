import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const CommentApi = createApi({
  reducerPath: "commentApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://jsonplaceholder.typicode.com/posts/1/comments" }),
  endpoints: (builder) => ({
    getPokeById: builder.query({
      query: (id) => `comment/${id}`,
    }),
  }),
});

export const { useGetPokeByIdQuery } = CommentApi;