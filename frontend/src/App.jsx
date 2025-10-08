import React, { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from "./pages/Login"
import Home from "./pages/Home"
import Register from "./pages/Register"
import './App.css'
import useAuthStore from './store/useAuthStore'
import Loader from './components/Loader'

const App = () => {
  const {user, fetchUser, isFetching} = useAuthStore();
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);
  
  return (
    isFetching? (<Loader />): 
    (<div>
      <Routes>
        <Route path='/' element={user? <Home />: <Navigate to='/login' />} />
        <Route path='/login' element={user? <Navigate to='/'/>: <Login />} />
        <Route path='/register' element={user? <Navigate to='/'/>: <Register />} />
      </Routes>
    </div>
    )
  )
}

export default App