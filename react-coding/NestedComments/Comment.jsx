import Avatar from "./Avatar";

export default function Comment({ comment, depth }) {
  return (
    <div style={{ paddingLeft: depth * 16 }}>
      <Avatar name={comment.author} />
      {comment.text}
      {comment.replies
        ? comment.replies.map((comment) => (
            <Comment key={comment.id} comment={comment} depth={depth + 1} />
          ))
        : null}
    </div>
  );
}
