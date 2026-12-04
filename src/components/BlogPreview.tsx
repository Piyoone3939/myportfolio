"use client";

import SectionContainer from "./layout/SectionContainer";
import { ArrowRight } from "lucide-react";
import { BlogPost } from "@/lib/blog";
import SectionHeading from "./sketch/SectionHeading";
import Btn from "./sketch/Btn";
import BlogCard from "./blog/BlogCard";

interface BlogPreviewProps {
  posts: BlogPost[];
}

export default function BlogPreview({ posts }: BlogPreviewProps) {
  return (
    <SectionContainer id="blog" className="max-w-full" noBorderBottom>
      <div className="md:px-10 lg:px-20">
        <SectionHeading
          label="thoughts"
          title="Latest Articles"
          doodle="note"
          seed={12}
          description="Web開発や日々の学習を通じて得た知見・技術的なトピックを共有しています。"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {posts.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Btn href="/blog" seed={13}>
            すべての記事を見る <ArrowRight className="w-4 h-4" />
          </Btn>
        </div>
      </div>
    </SectionContainer>
  );
}
