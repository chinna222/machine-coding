import { useState } from "react";
function ReplyBox({ showReplyBox }) {
  const [reply, setReply] = useState("");
  if (!showReplyBox) return null;
  return (
    <div>
      <textarea value={reply} onChange={(e) => setReply(e.target.value)} />
      <div>
        <button>Cancel</button>
        <button>Submit</button>
      </div>
    </div>
  );
}

export default ReplyBox;
