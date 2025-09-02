
import React, {useEffect, useState} from 'react';
import api from '../services/api';
import CandidateForm from './CandidateForm';
import './AdminPanel.css';

export default function AdminPanel(){
  const [candidates,setCandidates]=useState([]);
  const [loading,setLoading]=useState(true);

  useEffect(()=>{
    fetchCandidates();
  },[]);

  async function fetchCandidates(){
    setLoading(true);
    try{
      const res = await api.get('/candidates');
      setCandidates(res.data || []);
    }catch(err){ console.error(err); }
    finally{ setLoading(false); }
  }

  async function deleteCandidate(id){
    if(!window.confirm('Delete candidate?')) return;
    try{
      await api.delete(`/candidates/${id}`);
      fetchCandidates();
    }catch(err){ console.error(err); }
  }

  return (
    <div className="card">
      <h2>Admin Panel</h2>
      <CandidateForm onAdded={fetchCandidates} />
      <h3 style={{marginTop:16}}>Candidates</h3>
      {loading ? <div>Loading...</div> : (
        <div className="candidates">
          {candidates.map(c=>(
            <div key={c.id} className="candidate card">
              <div className="row space-between">
                <div>
                  <strong>{c.name}</strong>
                  <div className="muted">{c.party}</div>
                </div>
                <div className="row">
                  <button onClick={()=>deleteCandidate(c.id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
