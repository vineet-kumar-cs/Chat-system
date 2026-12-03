import React from 'react'
import Login from './Login'
import {useLocation} from 'react-router-dom'

const User = (props) => {

  // const location = useLocation();
  // const username = location.state?.UserName;

  return (
    <div className="bg-gray-800 text-amber-50 uppercase m-2 rounded-2xl w-[80%] h-10 p-2 ">
      <h1>{props.text}</h1>
      
    </div>
  );
}

export default User
