import Message from "./Message";

function ChatWindow({ messages }) {
  return (
    <div>
      {messages.map((message, index) => (
        <Message
          key={index}
          role={message.role}
          content={message.content}
        />
      ))}
    </div>
  );
}

export default ChatWindow;