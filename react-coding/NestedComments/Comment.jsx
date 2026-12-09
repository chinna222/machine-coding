import { useContext, useState } from "react";
import Avatar from "./Avatar";
import styles from "./styles.module.css";
import ReplyBox from "./ReplyBox";
import { CommentsContext } from "./CommentContainer";

export default function Comment({ comment, depth }) {
  const [showReplyBox, setShowReplyBox] = useState(false);
  const { addReply, editReply, deleteReply } = useContext(CommentsContext);
  return (
    <div className={styles.commentBox} style={{ paddingLeft: depth * 16 }}>
      <div className={styles.authorComment}>
        <Avatar name={comment.author} />
        <div>{comment.text}</div>
      </div>
      <div>
        <button onClick={() => setShowReplyBox(!showReplyBox)}>Reply</button>
      </div>
      <ReplyBox showReplyBox={showReplyBox} parentId={comment.id} />
      {comment.replies
        ? comment.replies.map((comment) => (
            <Comment key={comment.id} comment={comment} depth={depth + 1} />
          ))
        : null}
    </div>
  );
}
