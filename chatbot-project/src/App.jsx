import { useState } from 'react';
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import './App.css'

function App(){

  const [chatMessages, setChatMessages] = useState([
      {
      message: 'Hello there! Tell me to roll a dice or Flip a coin',
      sender : 'robot',
       id: 'id2'
  }
]);

// const chatMessages = array[0];
// const setChatMessages = array[1]

  return(
      <div className="app-container">           
          <ChatMessages
            chatMessages={chatMessages}
          />
          <ChatInput 
          chatMessages={chatMessages}
          setChatMessages={setChatMessages}
          />
      </div>     
  );
}

export default App
