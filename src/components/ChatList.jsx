const chats = [
  { id: 1, name: "Rahul", online: true },
  { id: 2, name: "Nikhil", lastSeen: "10:30 AM" },
  { id: 3, name: "Nani", online: true },
];

export default function ChatList({ onSelectChat }) {
  return (
    <div className="chat-list">
      <h3>Chats</h3>

      {chats.map((chat) => (
        <div
          key={chat.id}
          className="chat-item"
          onClick={() => onSelectChat(chat)}
        >
          <div className="avatar">{chat.name[0]}</div>

          <div className="chat-info">
            <div className="chat-name">{chat.name}</div>
            <div className="chat-status">
              {chat.online ? "Online" : `Last seen ${chat.lastSeen}`}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
