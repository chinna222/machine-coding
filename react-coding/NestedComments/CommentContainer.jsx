import { useState, createContext } from "react";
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
export const CommentsContext = createContext(null);

function NestedComments() {
  const [comments, setComments] = useState(intialComments);

  fun;

  const addReply = (reply, id) => {
    console.log("check add Reply", reply, id);
  };
  const editReply = (id) => {};
  const deleteReply = (id) => {};
  return (
    <div className={styles.page}>
      <div className={styles.commentsContainer}>
        <CommentsContext value={{ comments, addReply, editReply, deleteReply }}>
          {comments?.map((comment) => {
            return <Comment key={comment.id} comment={comment} depth={1} />;
          })}
        </CommentsContext>
      </div>
    </div>
  );
}

export default NestedComments;
