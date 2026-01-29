import MessageItem from "./MessageItem";

const messages = [
  { id: 1, text: "Hello!", sender: "other", time: "10:30" },
  { id: 2, text: "Hi 👋", sender: "me", time: "10:31", seen: true },
];

export default function MessageList() {
  return (
    <div className="message-list">
      {messages.map((msg) => (
        <MessageItem key={msg.id} message={msg} />
      ))}
    </div>
  );
}
