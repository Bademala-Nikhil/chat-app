import { useState } from "react";

export default function MessageInput() {
  const [text, setText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);

  const emojis = ["😀", "😂", "😍", "👍", "🔥"];

  return (
    <div className="message-input">
      <button onClick={() => setShowEmoji(!showEmoji)}>😊</button>

      {showEmoji && (
        <div className="emoji-popup">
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

      <button>Send</button>
    </div>
  );
}
