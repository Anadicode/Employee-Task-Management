import React from 'react'

const header = (props) => {


  
  const logOutUser = ()=>{
    localStorage.setItem('loggedInUser','');
    props.changeUser('');
    //window.location.reload(); // this method reload the page
  }

  return (
    <div className='flex items-center justify-between '>
        <h1 className='text-white text-3xl font-bold'>Hello <br />userName</h1>
        <button onClick={logOutUser} className='text-2xl text-white font-semibold cursor-pointer rounded-2xl bg-amber-600 p-5'>Log out</button>
    </div>
  )
}

export default header