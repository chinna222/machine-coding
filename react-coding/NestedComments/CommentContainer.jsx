import { useState } from "react";
import Comment from "./Comment";
import styles from "./styles.module.css";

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
    <div className={styles.page}>
      <div className={styles.commentsContainer}>
        {comments?.map((comment) => {
          return <Comment key={comment.id} comment={comment} depth={1} />;
        })}
      </div>
    </div>
  );
}

export default NestedComments;
