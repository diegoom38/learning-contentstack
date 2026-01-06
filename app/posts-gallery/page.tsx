"use client";

import { useEffect, useState } from 'react';
import GalleryReact from '@/components/gallery';
import { usePathname } from 'next/navigation';
import { getAllPosts } from '@/helper';

export default function PostsGalleryPage() {
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    const entryUrl = usePathname();
    let mounted = true;

    async function fetchPosts() {
      try {
        const res = await getAllPosts(entryUrl);
        const entries = res?.[0] ?? [];
        if (mounted) setPosts(entries);
      } catch (err) {
        console.error('Error fetching posts_gallery_page:', err);
      }
    }

    fetchPosts();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="container">
      {(!posts || posts.length === 0) ? (
        <p>Sem posts disponíveis.</p>
      ) : (
        <GalleryReact data={posts} heading="Posts" description={undefined} showFilter showDescription={false} />
      )}
    </div>
  );
}
