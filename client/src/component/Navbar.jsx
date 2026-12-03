import React from 'react'

const Navbar = () => {
  return (
    <div>
      <div className='bg-gray-400 w-full h-20 flex justify-between p-3 items-center '>
        <h1 className='font-bold text-4xl m-5'>CHATROOM</h1>
        <div className='flex gap-5 m-3  '>
            <button >0</button>
            <h1 className='font-medium' > Avtive User </h1>
        </div>
      </div>
    </div>
  )
}

export default Navbar
