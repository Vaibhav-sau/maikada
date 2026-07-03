import Hero from "@/components/hero/Hero";
import FeaturedBlog from "@/components/featured/FeaturedBlog";
import LatestBlogs from "@/components/blog/LatestBlogs";

import {
  getFeaturedBlog,
  getLatestBlogs,
} from "@/services/blog.service";

export default async function HomePage() {

  const [
    featuredResponse,
    latestResponse,
  ] = await Promise.all([
    getFeaturedBlog(),
    getLatestBlogs(),
  ]);

  const featured =
    featuredResponse.data.blogs[0];

  const latest =
    latestResponse.data.blogs;

  return (
    <>
      <Hero />

      {featured && (
        <FeaturedBlog
          blog={featured}
        />
      )}

      <LatestBlogs
        blogs={latest}
      />
    </>
  );
}