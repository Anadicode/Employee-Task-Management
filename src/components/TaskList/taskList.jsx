import React from 'react'
import AcceptTask from './AcceptTask'
import CompletedTask from './CompletedTask'
import FailedTask from './FailedTask'
import NewTask from './NewTask'

const taskList = ({data}) => {
  console.log(data.tasks);
  return (
    <div id='tasklist' className=' h-full w-full  pt-8 flex items-center justify-start flex-nowrap gap-5 overflow-x-auto '>

        {data.tasks.map((elem,idx)=>{

           if(elem.active){
            return <AcceptTask key={idx}  data={data} />
           }
           if(elem.completed){
             return <CompletedTask key={idx} data={data} />
           }
           if(elem.newTask){
            return <NewTask key={idx} data={data} />
           }
           if(elem.fail){
            return <FailedTask key={idx} data={data} />
           }

           
        })}
       
       
    </div>
  )
}

export default taskList