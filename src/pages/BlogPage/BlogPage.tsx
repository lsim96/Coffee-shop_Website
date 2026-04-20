import { comments } from "../../data/data.json";
import CommentsList from "../../components/Comments/Comments";

function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto mt-2 flex justify-between">
      <h1 className="text-2xl m-6 font-mono">Blog Post</h1>
      <div className="m-8">
        <CommentsList comments={comments} />
      </div>
    </div>
  );
}

export default BlogPage;
