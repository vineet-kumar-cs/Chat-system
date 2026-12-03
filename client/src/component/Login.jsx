import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = () => {

  const navigate = useNavigate();
  const [UserName, setUserName] = useState('');

  const HandleChange =()=>{
    if (!UserName.trim()) return;
    sessionStorage.setItem("Username", UserName);
    navigate('/Hero', {state: {UserName}});
  }

  return (
    <div className="h-screen flex justify-center items-center bg-black">
      <div className="bg-gray-400 h-[50%] w-[50%] flex flex-col rounded-2xl justify-center-safe p-4 gap-8 ">
        <div className="flex justify-center items-center ">
          <h1 className="font-extrabold text-3xl">
            welcome to <br /> chatroom
          </h1>
        </div>
        <div className="flex flex-col">
          <input
            value={UserName}
            className="bg-amber-50 p-2 m-2 rounded-2xl"
            type="text"
            placeholder="enter name"
            onChange={(e)=>{setUserName(e.target.value) }}
          />
          <button
            onClick={HandleChange}
            className="bg-gray-800 text-amber-50 m-2 p-2 rounded-2xl"
          >
          enter
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;

