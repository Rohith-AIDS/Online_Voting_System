
import React, {useState} from 'react';
import api from '../services/api';

export default function CandidateForm({onAdded}){
  const [name,setName]=useState('');
  const [party,setParty]=useState('');
  const [error,setError]=useState('');

  async function handleSubmit(e){
    e.preventDefault();
    setError('');
    try{
      await api.post('/candidates',{name,party});
      setName(''); setParty('');
      if(onAdded) onAdded();
    }catch(err){
      setError(err?.response?.data?.message || 'Failed to add candidate');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card" style={{marginTop:12}}>
      <h4>Add candidate</h4>
      <div className="field">
        <label>Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} required />
      </div>
      <div className="field">
        <label>Party</label>
        <input value={party} onChange={e=>setParty(e.target.value)} />
      </div>
      {error && <div style={{color:'crimson'}}>{error}</div>}
      <div style={{marginTop:8}}>
        <button type="submit">Add</button>
      </div>
    </form>
  );
}
