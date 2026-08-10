import { useState } from "react";
import ChatWindow from "../components/ChatWindow";
import ChatInput from "../components/ChatInput";
import { sendMessage } from "../services/api";

function Chat() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendMessage = async (message) => {
    setError("");

    const userMessage = {
      role: "user",
      content: message,
    };

    setMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
    ]);

    setLoading(true);

    try {
      const data = await sendMessage(message);

      const assistantMessage = {
        role: "assistant",
        content: data.reply,
      };

      setMessages((previousMessages) => [
        ...previousMessages,
        assistantMessage,
      ]);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>AI Chat</h1>

      <ChatWindow messages={messages} />

      {error && <p>{error}</p>}

      <ChatInput
        onSend={handleSendMessage}
        loading={loading}
      />
    </div>
  );
}

export default Chat;