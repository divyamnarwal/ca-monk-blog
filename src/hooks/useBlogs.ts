import { useMutation, useQuery, useQueryClient, type UseMutationResult } from '@tanstack/react-query'
import { fetchBlogs, fetchBlogById, createBlog, type Blog, type CreateBlogInput } from '../api/blogs'

export const blogKeys = {
  all: ['blogs'] as const,
  detail: (id: number) => ['blogs', id] as const,
}

export function useBlogs() {
  return useQuery({
    queryKey: blogKeys.all,
    queryFn: fetchBlogs,
  })
}

export function useBlog(id: number) {
  return useQuery({
    queryKey: blogKeys.detail(id),
    queryFn: () => fetchBlogById(id),
    enabled: !!id,
  })
}

export function useCreateBlog(): UseMutationResult<Blog, Error, CreateBlogInput> {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: blogKeys.all })
    },
  })
}
