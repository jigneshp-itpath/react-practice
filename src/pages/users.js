import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { useEffect } from 'react';
import { setUsers } from '../store/usersSlice';

function Users() {
    const dispatch = useDispatch();
    const users = useSelector((state) => state.users.list);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get('https://jsonplaceholder.typicode.com/users');
                dispatch(setUsers(response.data));
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        };

        fetchUsers();
    }, [dispatch]);


  return (
    <div>
      <h1>Users Page</h1>
      <table border="1">
        {
            users.map(user => (
                <tr key={user.id}>
                    <td><h2>{user.name}</h2></td>
                    <td><p>{user.email}</p></td>
                </tr>
            ))
        }
        </table>
    </div>
  );
}

export default Users;