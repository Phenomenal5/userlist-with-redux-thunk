import { useState } from 'react'
import './App.css'
import UsersList from './component/UsersList'

function App() {

  return (
    <div className='w-full h-screen flex flex-col justify-center items-center gap-4'>
      <UsersList />
    </div>
  )
}

export default App
