import { useState, useEffect } from 'react'
import { type User } from '@/types/types'
import { getUsers } from '@/services/UserServices'

function App() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const usersData = await getUsers();
        setUsers([...usersData]);        
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
  }, []);

  return (
    <>
      {users.length === 0 ?
        <h3>No users data</h3> : 
        (users.map((u) => {
          return <p key={u.login.uuid}>{`${u.name.title} ${u.name.first} ${u.name.last}`}</p>
        }))
      }
    </>
  )
}

export default App
