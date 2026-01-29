import { useState } from "react";

const emojis = ["😀", "😂", "❤️", "👍"];

export default function MessageInput({ chatId }) {
  const [text, setText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);

  const sendMessage = () => {
    if (!text.trim()) return;

    const messages =
      JSON.parse(localStorage.getItem(chatId)) || [];

    messages.push({
      text,
      reaction: null
    });

    localStorage.setItem(chatId, JSON.stringify(messages));
    setText("");
  };

  return (
    <div className="input-box">
      <button onClick={() => setShowEmoji(!showEmoji)}>😊</button>

      {showEmoji && (
        <div className="emoji-picker">
          {emojis.map((e) => (
            <span key={e} onClick={() => setText(text + e)}>
              {e}
            </span>
          ))}
        </div>
      )}

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message"
      />

      <button onClick={sendMessage}>➤</button>
    </div>
  );
}
