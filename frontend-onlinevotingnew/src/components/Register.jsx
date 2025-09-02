
import React, {useState} from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import './Register.css';

export default function Register(){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const navigate = useNavigate();

  async function handleSubmit(e){
    e.preventDefault();
    setError('');
    try{
      await api.post('http:localhost:8083/api/auth/register',{name,email,password});
      navigate('/login');
    }catch(err){
      setError(err?.response?.data?.message || 'Registration failed');
    }
  }

  return (
    <div className="card" style={{maxWidth:600, margin:'24px auto'}}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>Full name</label>
          <input type="text" value={name} onChange={e=>setName(e.target.value)} required />
        </div>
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
          <button type="submit">Register</button>
        </div>
      </form>
    </div>
  );
}
