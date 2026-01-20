import { Card, CardHeader, CardFooter } from './ui/card'
import { Skeleton } from './ui/skeleton'
import { useBlogs } from '../hooks/useBlogs'
import { BlogCard } from './BlogCard'
import { Button } from './ui/button'

interface BlogListProps {
  onViewBlog: (id: number) => void
  onCreateBlog: () => void
}

function BlogCardSkeleton() {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2 mt-2" />
      </CardHeader>
      <div className="flex-1 px-6 space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
      <CardFooter>
        <Skeleton className="h-10 w-full" />
      </CardFooter>
    </Card>
  )
}

export function BlogList({ onViewBlog, onCreateBlog }: BlogListProps) {
  const { data: blogs, isLoading, error, refetch } = useBlogs()

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Blogs</h2>
          <Skeleton className="h-10 w-28" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <BlogCardSkeleton />
          <BlogCardSkeleton />
          <BlogCardSkeleton />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-4">
        <p className="text-destructive font-medium">Failed to load blogs</p>
        <p className="text-sm text-muted-foreground">Please check your connection and try again</p>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    )
  }

  if (!blogs || blogs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4 border rounded-lg bg-muted/20">
        <p className="text-muted-foreground text-lg">No blogs yet</p>
        <p className="text-sm text-muted-foreground">Create your first blog to get started</p>
        <Button onClick={onCreateBlog}>Create Blog</Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Blogs</h2>
        <Button onClick={onCreateBlog} size="sm">
          Create Blog
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} onView={onViewBlog} />
        ))}
      </div>
    </div>
  )
}
