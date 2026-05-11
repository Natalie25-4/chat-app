import { useState } from 'react';

function ChatInput({ addMessage }) {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim() === '') return;

    addMessage(input);
    setInput('');
  };

  return (
    <div
      style={{
        display: 'flex',
        gap: '10px',
        marginTop: '20px'
      }}
    >
      <input
        type="text"
        placeholder="Type a message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          flex: 1,
          padding: '12px',
          borderRadius: '10px',
          border: '2px solid #670626'
        }}
      />

      <button
        onClick={handleSend}
        style={{
          backgroundColor: '#670626',
          color: 'white',
          border: 'none',
          padding: '12px 20px',
          borderRadius: '10px',
          cursor: 'pointer'
        }}
      >
        Send
      </button>
    </div>
  );
}

export default ChatInput;