import React, { useState } from 'react'

const login = ({handleLogin}) => {
  
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');

    const submitHandler = (e)=>{
      e.preventDefault();
      // console.log('email:',email);
      // console.log('password:',password);
      console.log(handleLogin(email,password))
      setEmail('');
      setPassword('');

    }

  return (
    <div className='flex flext-col justify-center h-1/2 w-screen '>
         <div className=' border-2 border-amber-400  rounded-xl h-full w-1/3 my-40 p-20'>
            <form  
             onSubmit={(e)=>{
                    submitHandler(e);
             }}

            className='flex flex-col gap-2.5 items-center justify-center' 
            >

                <input 
                 onChange={(e)=>{
                    setEmail(e.target.value);
                 }}

                required 
                className="text-white p-5 w-90 border-2 border-amber-100 rounded-2xl" 
                type="email" 
                placeholder='Enter your Email'
                value={email}
                />


                <input
                 onChange={(e)=>{
                    setPassword(e.target.value);
                 }}

                required 
                className="text-white my-4 p-5 w-90 border-2 border-amber-100 rounded-2xl" 
                type="password" 
                placeholder='Enter your Password'
                value={password} 
                />

                <button 
                className=" text-amber-200  p-8 cursor-pointer "
                >Log in</button>
            </form>
         </div>
    </div>
  )
}

export default login