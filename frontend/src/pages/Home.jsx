import React from 'react'
import useAuthStore from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const {logout} = useAuthStore();
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    logout();
    navigate("/login");
  }
  return (
    <div className='bg-gray-700 h-screen w-screen flex justify-center items-center'>
      <button className='cursor-pointer bg-blue-400 hover:bg-blue-800 text-white px-4 py-2' onClick={handleSubmit}>Logout</button>
    </div>
  )
}

export default Home