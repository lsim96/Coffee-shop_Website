import { useState } from "react";
import type { Comment } from "../../models/commentsModel";

interface CommentsProps {
  comments: Comment[];
}

function CommentsList({ comments }: CommentsProps) {
  return (
    <div className="border-l-2 mt-10 pl-4 border-gray-600">
      {comments.map((comment) => (
        <Comment comment={comment} key={comment.id} />
      ))}
    </div>
  );
}

function Comment({ comment }: { comment: Comment }) {
  const [isOpen, setIsOpen] = useState(false);
  const hasReplies = comment.replies && comment.replies.length > 0;

  return (
    <div className="p-2 mt-6">
      <div className="flex pl-4 bg-[#F3BE7A] rounded-2xl p-2 mt-2">
        {hasReplies && (
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="hover:cursor-pointer"
          >
            <i
              className={`fa-solid fa-chevron-right text-gray-500 ${isOpen ? "rotate-90" : ""}`}
            ></i>
          </button>
        )}
        <p className="font-semibold ml-2">{comment.author}: </p>
        <p className="italic text-sm ml-2 text-center text-gray-600 font-bold">
          {comment.text}
        </p>
      </div>

      {isOpen && hasReplies && (
        <div className="m-2 p-2">
          {comment.replies?.map((reply) => (
            <div className="border-l-2 pl-4 m-2 border-gray-600">
              <Comment comment={reply} key={reply.id} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CommentsList;
