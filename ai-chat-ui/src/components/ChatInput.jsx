import { useState } from "react";

function ChatInput({ onSend, loading }) {
  const [input, setInput] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!input.trim() || loading) {
      return;
    }

    await onSend(input);

    setInput("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSubmit(event);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        placeholder="Type your message..."
        onChange={(event) => setInput(event.target.value)}
        onKeyDown={handleKeyDown}
        disabled={loading}
      />

      <button type="submit" disabled={loading || !input.trim()}>
        {loading ? "Sending..." : "Send"}
      </button>
    </form>
  );
}

export default ChatInput;