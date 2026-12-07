import { useState } from "react";
import Comment from "./Comment";

const intialComments = [
  {
    id: "1",
    author: "Alex",
    text: "Learning React",
    replies: [
      {
        id: "2",
        author: "John",
        text: "React hooks are interesting",
        replies: [],
      },
    ],
  },
];

function NestedComments() {
  const [comments, setComments] = useState(intialComments);
  return (
    <div>
      {comments?.map((comment) => {
        return <Comment key={comment.id} comment={comment} depth={1} />;
      })}
    </div>
  );
}

export default NestedComments;
