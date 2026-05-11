import { useState } from 'react';
import ChatHeader from './components/ChatHeader';
import MessageList from './components/MessageList';
import ChatInput from './components/ChatInput';

function App() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Welcome to the course chat!' },
    { id: 2, text: 'React is actually kinda fun 😭' }
  ]);

  const addMessage = (text) => {
    const newMessage = {
      id: messages.length + 1,
      text
    };

    setMessages([...messages, newMessage]);
  };

  return (
    <div
      style={{
        maxWidth: '700px',
        margin: '50px auto',
        backgroundColor: '#BAD797',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        paddingBottom: '20px'
      }}
    >
      <ChatHeader />

      <div style={{ padding: '20px' }}>
        <MessageList messages={messages} />

        <ChatInput addMessage={addMessage} />
      </div>
    </div>
  );
}

export default App;