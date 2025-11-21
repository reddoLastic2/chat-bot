import { useState } from "react";
import { randomId } from "./Utils";
import "./App.css";

function ChatInput() {
  return (
    <div>
      <input
        type="text"
        min={1}
        maxLength={500}
        placeholder="Ask a question ?"
      />
      <button> Send</button>
    </div>
  );
}
function Chat() {
  return (
    <div className="chat-container">
      {chatMessanges.map((chatMessage) => {
        return (
          <div
            className={chatMessage.sender + "-chat-box chat-box"}
            key={chatMessage.id}
          >
            {chatMessage.sender === "user" && (
              <span className={`${chatMessage}-icon sender-icon`}>
                <img src="/vite.svg" alt="user image" />
              </span>
            )}
            {chatMessage.sender === "robot" && (
              <span className={`${chatMessage}-icon sender-icon`}>
                <img src="/react.svg" alt="robot image" />
              </span>
            )}

            <div className={chatMessage.sender + "-text-message text-message"}>
              {chatMessage.message}
            </div>
          </div>
        );
      })}
    </div>
  );
}

let idLength = 16;
let chatMessanges = [
  { message: "Hello chatbot", sender: "user", id: randomId(idLength) },
  {
    message: "Hi how can i help you ?",
    sender: "robot",
    id: randomId(idLength),
  },
  {
    message: "Can you tell me the weather ?",
    sender: "user",
    id: randomId(idLength),
  },
  {
    message:
      "Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather ",
    sender: "robot",
    id: randomId(idLength),
  },
  {
    message:
      "bright weather  Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather Okay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weatherOkay !, today is a sunny and bright weather ",
    sender: "user",
    id: randomId(idLength),
  },
  {
    message: "No problem , happy to help",
    sender: "user",
    id: randomId(idLength),
  },
  { message: "Hello chatbot", sender: "user", id: randomId(idLength) },
  {
    message: "Hi how can i help you ?",
    sender: "robot",
    id: randomId(idLength),
  },
  {
    message: "Can you tell me the weather ?",
    sender: "user",
    id: randomId(idLength),
  },
  {
    message: "Okay !, today is a sunny and bright weather ",
    sender: "robot",
    id: randomId(idLength),
  },
  { message: "Okay thankyou", sender: "user", id: randomId(idLength) },
  {
    message: "No problem , happy to help",
    sender: "robot",
    id: randomId(idLength),
  },
  { message: "Hello chatbot", sender: "user", id: randomId(idLength) },
  {
    message: "Hi how can i help you ?",
    sender: "robot",
    id: randomId(idLength),
  },
  {
    message: "Can you tell me the weather ?",
    sender: "user",
    id: randomId(idLength),
  },
  {
    message: "Okay !, today is a sunny and bright weather ",
    sender: "robot",
    id: randomId(idLength),
  },
  { message: "Okay thankyou", sender: "user", id: randomId(idLength) },
  {
    message: "No problem , happy to help",
    sender: "robot",
    id: randomId(idLength),
  },
];

function App() {
  return (
    <>
      <ChatInput />
      <Chat />
    </>
  );
}

export default App;
