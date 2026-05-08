import React, { useContext, useEffect , useState } from 'react'

import Login from './components/Auth/login'
import  EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'


import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { AuthContext } from './context/AuthProvider'

const App = () => { 
  
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const authData = useContext(AuthContext)
   
  
    useEffect(()=>{
      
     if(authData){
       const loggedInUser = localStorage.getItem('loggedInUser');
       if(loggedInUser){
         const userData = JSON.parse(loggedInUser);
         setUser(loggedInUser.role);
         setLoggedInUserData(userData.data);
       }
     }

    },[authData]);

  

   const handleLogin = (email,password)=>{
     if(email == 'admin@me.com' && password == '123'){
        setUser('admin')
        localStorage.setItem('loggedInUser', JSON.stringify({role:'admin'}))
     }
     else if(authData  ){
        
      const employee = authData.employees.find((e)=>email == e.email && password == e.password);
        if(employee){
            setUser('employee')
            setLoggedInUserData(employee)
            localStorage.setItem('loggedInUser', JSON.stringify({role:'employee'}))
 
        }
        
     }
     else{
       alert('Invalid data');
     }
   }

   
  /*useEffect (()=>{
    //setLocalStorage();
    getLocalStorage();
  },)*/

  return (
    <div className='bg-black h-screen'>
      
       {!user?<Login handleLogin={handleLogin}/>:''}

       {user == 'admin' ? <AdminDashboard changeUser={setUser} />: user == 'employee'?<EmployeeDashboard  changeUser={setUser} data={loggedInUserData} />:''}
    
     
     
      {/*
      <EmployeeDashboard/>
      <AdminDashboard/>
      */}


    </div>
  )
}

export default App