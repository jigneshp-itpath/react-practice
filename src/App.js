import {BrowserRouter, Route, Routes} from 'react-router-dom';
import Home from './pages/home';  
import Users from './pages/users';
import Login from './pages/login';
import Todo from './pages/todo';
import { Header } from '../src/components/header';
import { Footer } from '../src/components/footer';

function App() {
  return (
    <BrowserRouter>
     <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/login" element={<Login />} />
        <Route path="/todo" element={<Todo />} />
        
      </Routes>
      <Footer />
    </BrowserRouter> 
  );
}

export default App;
