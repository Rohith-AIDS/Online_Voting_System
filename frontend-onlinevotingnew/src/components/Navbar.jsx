
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar(){
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  function logout(){
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  }

  return (
    <nav style={{background:'#fff', padding:'12px 16px', borderBottom:'1px solid #eef2f7'}}>
      <div className="container space-between">
        <div>
          <Link to="/dashboard" style={{textDecoration:'none', color:'#0b5cff', fontWeight:700}}>Online Voting</Link>
          <span style={{marginLeft:12}} className="muted">React + Spring Boot</span>
        </div>
        <div>
          <Link to="/results" style={{marginRight:12}}>Results</Link>
          {token ? (
            <>
              {user?.role === 'ADMIN' && <Link to="/admin" style={{marginRight:12}}>Admin</Link>}
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={{marginRight:12}}>Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
