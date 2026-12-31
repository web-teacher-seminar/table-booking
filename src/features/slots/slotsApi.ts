import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const slotsApi = createApi({
  reducerPath: 'slotsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL ?? `${window.location.origin}/`,
  }),
  endpoints: (builder) => ({
    getSlots: builder.query<string[], string>({
      query: (date) => `slots.json?date=${date}`,
    }),
  }),
})

export const { useGetSlotsQuery } = slotsApi
