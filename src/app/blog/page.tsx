'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import api from '@/lib/api';
import { Card, CardContent } from '@/components/ui/Card';

export default function BlogPage() {
  const [blogs, setBlogs] = useState<{ _id: string; title: string; slug: string; excerpt: string; category: string; coverImage?: string; createdAt: string; author?: { name: string } }[]>([]);

  useEffect(() => {
    api.get('/blogs').then(({ data }) => setBlogs(data.data || []));
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Blog & News</h1>
      <p className="text-muted-foreground mb-10">Latest insights on real estate and construction in Pakistan</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <Link key={blog._id} href={`/blog/${blog.slug}`}>
            <Card className="overflow-hidden h-full hover:border-secondary transition-colors">
              <div className="relative h-48">
                <Image src={blog.coverImage || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800'} alt={blog.title} fill className="object-cover" />
              </div>
              <CardContent className="pt-4">
                <span className="text-xs text-secondary font-medium">{blog.category}</span>
                <h2 className="font-semibold mt-1 line-clamp-2">{blog.title}</h2>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{blog.excerpt}</p>
                <p className="text-xs text-muted-foreground mt-3">{formatDate(blog.createdAt)} • {blog.author?.name}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
