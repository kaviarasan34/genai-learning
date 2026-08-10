function Message({ role, content }) {
  return (
    <div>
      <strong>{role === "user" ? "You" : "AI"}:</strong>{" "}
      <span>{content}</span>
    </div>
  );
}

export default Message;