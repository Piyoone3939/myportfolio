import Hero from "@/components/hero/TypeHero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import BlogPreview from "@/components/BlogPreview";
import ExperienceList from "@/components/ExperienceList";
import { getSortedPostsData } from "@/lib/blog";

export default function Home() {
const allPosts = getSortedPostsData();
const latestPosts = allPosts.slice(0, 3); // Top 3 latest posts

return (
<main className="min-h-screen">
<Hero />
<ExperienceList />
<Projects />
<Skills />
<BlogPreview posts={latestPosts} />
</main>
);
}