import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";

function App() {
  const [selectedChat, setSelectedChat] = useState(null);

  return (
    <div className="app-container">
      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* CHAT LIST */}
      <ChatList onSelectChat={setSelectedChat} />

      {/* CHAT WINDOW */}
      <ChatWindow selectedChat={selectedChat} />
    </div>
  );
}

export default App;
