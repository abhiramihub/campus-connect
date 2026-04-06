import { useState } from "react";
import "./App.css";

function App() {
  const [groups, setGroups] = useState([]);
  const [groupName, setGroupName] = useState("");
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState({});
  const [fileName, setFileName] = useState("");

  // Create Group
  const createGroup = () => {
    if (groupName.trim() === "") return;
    setGroups([...groups, groupName]);
    setGroupName("");
  };

  // Select Group
  const selectGroup = (group) => {
    setSelectedGroup(group);
  };

  // Send Message
  const sendMessage = () => {
    if (!message.trim()) return;

    const groupMessages = messages[selectedGroup] || [];
    const updatedMessages = {
      ...messages,
      [selectedGroup]: [...groupMessages, message],
    };

    setMessages(updatedMessages);
    setMessage("");
  };

  // File Upload
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) setFileName(file.name);
  };

  return (
    <div className="container">
      <h1>Campus Connect</h1>

      <div className="main">
        
        {/* LEFT PANEL */}
        <div className="left">
          <h2>Create Group</h2>

          <input
            type="text"
            placeholder="Enter group name"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
          />

          <button onClick={createGroup}>Create</button>

          <h3>Groups</h3>

          {groups.length === 0 && <p>No groups yet</p>}

          {groups.map((group, index) => (
            <div
              key={index}
              className="group"
              onClick={() => selectGroup(group)}
            >
              📚 {group}
            </div>
          ))}
        </div>

        {/* RIGHT PANEL */}
        <div className="right">
          {selectedGroup ? (
            <>
              <h2>💬 {selectedGroup}</h2>

              <div className="chatBox">
                {(messages[selectedGroup] || []).map((msg, i) => (
                  <p key={i}>💬 {msg}</p>
                ))}
              </div>

              <input
                type="text"
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />

              <button onClick={sendMessage}>Send</button>

              <h3>📎 Upload File</h3>

              <input type="file" onChange={handleFile} />

              {fileName && <p>Uploaded: {fileName}</p>}
            </>
          ) : (
            <div style={{ marginTop: "50px" }}>
              <h3>Select a group to start chatting</h3>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;