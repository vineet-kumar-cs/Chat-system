import { useEffect, useState } from "react";
import User from "./User";
import Message from "./Message";
import Navbar from "./Navbar";
import { io } from "socket.io-client";
import {useLocation} from 'react-router-dom';

const socket = io("http://localhost:2000/");

const Hero = () => {

  const location = useLocation();
  const CurrentUser = location.state?.UserName || sessionStorage.getItem("Username") || "Anonymous";

  const [msg, setmsg] = useState("");
  const [messages, setMessages] = useState([]);
  const [Users, setUsers] = useState([]);

  useEffect(() => {
    
    socket.emit('newUser', CurrentUser);

    socket.on('AllSaveUsers',(AllUsers)=>{
      setUsers(AllUsers)
    })

    socket.on("bcmess", (incomMess) => {
      setMessages((prev) => [...prev, incomMess]);
    });

    return () => {
      socket.off("bcmess");
      socket.off("AllSaveUsers");
    };
  }, []);

  const SendMess = () => {
    if (!msg.trim()) return;

    socket.emit("msgss", {sender: CurrentUser, text: msg});
    setmsg("");
  };

  return (
    <div className="h-screen bg-amber-600 flex flex-col">
      <Navbar />
      <div className=" main h-screen bg-blue-200 flex ">
        <div className="left bg-gray-500 w-[30%] rounded-2xl flex flex-col m-3 p-2 items-center overflow-auto ">
          <h1 className=" font-bold uppercase   ">users ({Users.length}) </h1>
          {/* <User /> */}

          {Users.map((user, index)=>(
            <User key={index} text={user.saveuser} />
          ))}

        </div>
        <div className="right  w-[70%] flex flex-col p-3 justify-between ">
          <div className="bg-gray-500 h-[88%] p-6 overflow-auto rounded-2xl ">
            <h1 className="items-center flex justify-center">chats</h1>

            {messages.map((item, index) => (
              <Message key={index} text={item.text} sender={item.sender} />
            ))}

          </div>
          <div className="bg-gray-500 h-[10%] flex justify-between gap-2 rounded-2xl p-3">
            <input
              onChange={(e) => {
                setmsg(e.target.value);
              }}
              value={msg}
              className="bg-amber-50 w-[80%] rounded-2xl p-5 "
              type="text"
              placeholder="enter msg"
            />
            <button
              onClick={SendMess}
              className="bg-gray-800 text-amber-50 rounded-2xl w-[20%] active:scale-95"
            >
              send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
