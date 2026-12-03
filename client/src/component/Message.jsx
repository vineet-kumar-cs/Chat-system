import React from 'react'
import userImg from '../assets/user.jpg'
import {useLocation} from 'react-router-dom'

const Message = (props) => {

  return (
    <div className="flex border m-1 bg-gray-400 rounded-4xl">
      <img
        className="w-10 h-10 overflow-hidden m-2 rounded-full bg-gray-200"
        src={userImg}
        alt="logo"
      />
      <div className="flex flex-col ">
        <p >{props.sender}</p>
        <h1 className='text-[19px]'>{props.text}</h1>
      </div>
    </div>
  );
}

export default Message
