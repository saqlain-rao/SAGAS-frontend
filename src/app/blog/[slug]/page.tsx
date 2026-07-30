'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import api from '@/lib/api';

export default function BlogDetailPage() {
  const params = useParams();
  const [data, setData] = useState<{ blog: Record<string, unknown>; comments: Record<string, unknown>[] } | null>(null);

  useEffect(() => {
    api.get(`/blogs/${params.slug}`).then(({ data }) => setData(data.data));
  }, [params.slug]);

  if (!data) return <div className="p-10 text-center">Loading...</div>;
  const blog = data.blog;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
      {typeof blog.coverImage === 'string' && blog.coverImage && (
        <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden mb-8">
          <Image src={blog.coverImage as string} alt={blog.title as string} fill className="object-cover" />
        </div>
      )}
      <span className="text-secondary font-medium text-sm">{blog.category as string}</span>
      <h1 className="text-3xl md:text-4xl font-bold mt-2">{blog.title as string}</h1>
      <p className="text-muted-foreground mt-3">
        {formatDate(blog.createdAt as string)} • {(blog.author as Record<string, string>)?.name}
      </p>
      <div className="prose prose-lg mt-8 max-w-none" dangerouslySetInnerHTML={{ __html: blog.content as string }} />

      {data.comments.length > 0 && (
        <div className="mt-12 border-t border-border pt-8">
          <h2 className="text-xl font-semibold mb-4">Comments ({data.comments.length})</h2>
          {data.comments.map((c: Record<string, unknown>) => (
            <div key={c._id as string} className="mb-4 p-4 rounded-xl bg-muted/50">
              <p className="font-medium text-sm">{(c.user as Record<string, string>)?.name}</p>
              <p className="text-muted-foreground mt-1">{c.content as string}</p>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
