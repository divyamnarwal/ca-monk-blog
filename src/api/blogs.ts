const BASE_URL = 'http://localhost:3001/blogs'

export interface Blog {
  id: number
  title: string
  content: string
  author: string
  createdAt?: string
  updatedAt?: string
}

export interface CreateBlogInput {
  title: string
  content: string
  author: string
}

async function handleResponse(response: Response) {
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }
  return response.json()
}

export async function fetchBlogs(): Promise<Blog[]> {
  const response = await fetch(BASE_URL)
  return handleResponse(response)
}

export async function fetchBlogById(id: number): Promise<Blog> {
  const response = await fetch(`${BASE_URL}/${id}`)
  return handleResponse(response)
}

export async function createBlog(blog: CreateBlogInput): Promise<Blog> {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(blog),
  })
  return handleResponse(response)
}
