import React from 'react'

import Header from '../other/header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'

const AdminDashboard = (props) => {
  return (
    <div className='h-full w-full p-10 text-white'>
      
      <Header changeUser={props.changeUser} />
      <CreateTask/>
      <AllTask/>
    </div>
  )
}

export default AdminDashboard