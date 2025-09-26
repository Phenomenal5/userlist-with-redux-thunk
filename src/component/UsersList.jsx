import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers } from '../redux/action'

const UsersList = () => {
  const dispatch = useDispatch()
  const { users , loading , error } = useSelector(state => state)


  return (
    <div className='flex flex-col justify-center items-center gap-4'>
      <h1 className='text-2xl font-bold'>Users List</h1>
      <button onClick={() => dispatch(fetchUsers())} className='bg-blue-500 text-white px-4 py-2 rounded'>Fetch Users</button>
      {loading && <p>Loading ...</p>}
      {error && <p className='text-red-500'>Error: {error}</p>}

      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name} - {user.email}</li>
        ))}
      </ul>
    </div>
  )
}

export default UsersList