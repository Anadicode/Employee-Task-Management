import React from 'react'

const TaskListNumber = ({data}) => {
  return (
    <div className='flex gap-[3%] justify-center my-6'>
        <div className='p-6 my-6 w-[15%] bg-red-600 rounded-xl text-2xl font-bold  flex flex-col items-center justify-center'>
            <h1 className=' '>0</h1>
            <h1>CompleteTask</h1>
        </div>

         <div className='p-6 my-6 w-[15%] bg-red-600 rounded-xl text-2xl font-bold  flex flex-col items-center justify-center'>
            <h1 className=' '>0</h1>
            <h1>CompleteTask</h1>
        </div>

         <div className='p-6 my-6 w-[15%] bg-red-600 rounded-xl text-2xl font-bold  flex flex-col items-center justify-center'>
            <h1 className=' '>0</h1>
            <h1>CompleteTask</h1>
        </div>

         <div className='p-6 my-6 w-[15%] bg-red-600 rounded-xl text-2xl font-bold  flex flex-col items-center justify-center'>
            <h1 className=' '>0</h1>
            <h1>CompleteTask</h1>
        </div>
    </div>
  )
}

export default TaskListNumber