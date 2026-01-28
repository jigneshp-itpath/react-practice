import '../App.css';
import { useSelector } from 'react-redux';

function Home() {
  const loginUser= useSelector((state) => state.auth.user);

  return (
    loginUser ? (
      <h2>Welcome, {loginUser.name}!</h2>
    ) : (
      <h2>Welcome to the Home Page!</h2>
    )
  );
}

export default Home;