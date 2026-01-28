import React from 'react';
import { Link } from 'react-router-dom';

export function Header() {
  return (
    
    <header style={{ padding: '15px', backgroundColor: '#f0f0f0' }}>
      <Link className="App-link" to="/">Home</Link>
      &nbsp; | &nbsp;
      <Link className="App-link" to="users">Users</Link>
      &nbsp; | &nbsp;
      <Link className="App-link" to="login">Login</Link>
      &nbsp; | &nbsp;
      <Link className="App-link" to="todo">Todo</Link>
    </header>
  );
}