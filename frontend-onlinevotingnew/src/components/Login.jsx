
import React, {useState} from 'react';
import api from '../services/api';
import './Login.css';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const navigate = useNavigate();

  async function handleSubmit(e){
    e.preventDefault();
    setError('');
    try{
      const res = await api.post('http:localhost:8083/api/auth/login',{email,password});
      // expecting { token, user }
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    }catch(err){
      setError(err?.response?.data?.message || 'Login failed');
    }
  }

  return (
    <div className="card" style={{maxWidth:480, margin:'24px auto'}}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>Email</label>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <div className="field">
          <label>Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        </div>
        {error && <div className="muted" style={{color:'crimson'}}>{error}</div>}
        <div style={{marginTop:12}}>
          <button type="submit">Login</button>
        </div>
      </form>
    </div>
  );
}
