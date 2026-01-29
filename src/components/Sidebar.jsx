export default function Sidebar({ tab, setTab }) {
  return (
    <div className="sidebar">
      <h2>CM</h2>
      <button onClick={() => setTab("chats")} className={tab === "chats" ? "active" : ""}>Chats</button>
      <button onClick={() => setTab("calls")} className={tab === "calls" ? "active" : ""}>Calls</button>
    </div>
  );
}
