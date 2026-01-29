export default function MessageItem({ message }) {
  return (
    <div className={`message ${message.sender}`}>
      <p>{message.text}</p>
      <span className="time">
        {message.time} {message.sender === "me" && "✓✓"}
      </span>
    </div>
  );
}
