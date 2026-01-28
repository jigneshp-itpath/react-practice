import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { fetchUserData } from '../store/usersSlice';

function Users() {
    const dispatch = useDispatch();
    const users = useSelector((state) => state.users);

    useEffect(() => {
        dispatch(fetchUserData());
    }, [dispatch]);


  return (
    <div>
      <h1>Users Page</h1>
      <table border="1">
        {
            users.loading ? (
                <tr>
                    <td>Loading...</td>
                </tr>
            ) : users.error ? (
                <tr>
                    <td>Error: {users.error}</td>
                </tr>
            ) : 
            users.data &&
            users.data.map(user => (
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