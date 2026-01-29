import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

export default function ChatWindow({ selectedChat }) {
  if (!selectedChat) {
    return <div className="chat-window empty">Select a chat</div>;
  }

  return (
    <div className="chat-window">
      {/* HEADER */}
      <div className="chat-header">
        <div>
          <strong>{selectedChat.name}</strong>
          <div className="status">
            {selectedChat.online ? "Online" : "Offline"}
          </div>
        </div>

        <div className="call-actions">
          📞 🎥
        </div>
      </div>

      {/* MESSAGES */}
      <MessageList />

      {/* INPUT + EMOJI */}
      <MessageInput />
    </div>
  );
}
