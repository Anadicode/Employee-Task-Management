import React from 'react'

import Header from '../other/header'
import TaskListNumber from '../other/TaskListNumber'
import TaskList from '../TaskList/taskList'

const EmployeeDashboard = (props) => {
  
  return (
    <div className='p-10 text-white h-[50%]'>
      <Header  changeUser={props.changeUser}  data={props.data}/>
      <TaskListNumber data={props.data} />
      <TaskList data={props.data} />
    </div>
  )
}

export default EmployeeDashboard