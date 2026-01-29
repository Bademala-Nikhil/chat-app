const emojis = ["😀", "😂", "😍", "👍", "❤️"];

export default function EmojiPicker({ onSelect }) {
  return (
    <div className="emoji-picker">
      {emojis.map(e => (
        <span key={e} onClick={() => onSelect(e)}>{e}</span>
      ))}
    </div>
  );
}
