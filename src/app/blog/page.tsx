import BlogInfiniteList from "@/components/blog/BlogInfiniteList";

export default function BlogPage() {
  const itemsPerPage = 6;

  return (
    <main className="min-h-screen py-5 flex justify-center">
      <div className="max-w-[1200px] w-full px-3 sm:px-4">
        <BlogInfiniteList itemsPerPage={itemsPerPage} />
      </div>
    </main>
  );
}
