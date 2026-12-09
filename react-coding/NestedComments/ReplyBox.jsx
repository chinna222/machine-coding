import { useContext, useState } from "react";
import { CommentsContext } from "./CommentContainer";

function ReplyBox({ showReplyBox, parentId }) {
  const [reply, setReply] = useState("");
  const { addReply, editReply, deleteReply } = useContext(CommentsContext);
  if (!showReplyBox) return null;
  return (
    <div>
      <textarea value={reply} onChange={(e) => setReply(e.target.value)} />
      <div>
        <button>Cancel</button>
        <button onClick={() => addReply(reply, parentId)}>Submit</button>
      </div>
    </div>
  );
}

export default ReplyBox;
