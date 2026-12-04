"use client";

import SectionContainer from "@/components/layout/SectionContainer";
import { BlogPost } from "@/lib/blog";
import BackLink from "@/components/sketch/BackLink";
import SectionHeading from "@/components/sketch/SectionHeading";
import BlogCard from "./BlogCard";

interface BlogListProps {
  blogPosts: BlogPost[];
}

export default function BlogList({ blogPosts }: BlogListProps) {
  return (
    <div className="min-h-screen">
      <BackLink href="/">HOME</BackLink>

      <SectionContainer className="pt-32 pb-8" noBorderBottom>
        <SectionHeading
          as="h1"
          label="thoughts & notes"
          title="BLOG"
          doodle="note"
          seed={14}
          description="Technical articles, development updates, and random thoughts about software engineering."
        />
      </SectionContainer>

      <SectionContainer className="pt-0" noBorderBottom>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
          {blogPosts.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index} showTags />
          ))}
        </div>
      </SectionContainer>
    </div>
  );
}
