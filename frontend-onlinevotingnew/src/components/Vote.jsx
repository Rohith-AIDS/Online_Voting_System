
import React, {useEffect, useState} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Vote.css';

export default function Vote(){
  const { candidateId } = useParams();
  const [candidate,setCandidate]=useState(null);
  const [loading,setLoading]=useState(true);
  const [message,setMessage]=useState('');
  const navigate = useNavigate();

  useEffect(()=>{
    async function fetch(){
      try{
        const res = await api.get(`/candidates/${candidateId}`);
        setCandidate(res.data);
      }catch(err){
        console.error(err);
      }finally{ setLoading(false); }
    }
    fetch();
  },[candidateId]);

  async function handleVote(){
    try{
      await api.post(`/votes`, { candidateId: candidate.id });
      setMessage('Vote submitted successfully.');
      // optionally redirect to results or dashboard
      setTimeout(()=> navigate('/results'), 800);
    }catch(err){
      setMessage(err?.response?.data?.message || 'Failed to submit vote');
    }
  }

  if(loading) return <div className="card">Loading...</div>;
  if(!candidate) return <div className="card muted">Candidate not found.</div>;

  return (
    <div className="card">
      <h2>Vote for {candidate.name}</h2>
      <p className="muted">Party: {candidate.party}</p>
      <div style={{marginTop:12}}>
        <button onClick={handleVote}>Confirm Vote</button>
      </div>
      {message && <div style={{marginTop:12}} className="muted">{message}</div>}
    </div>
  );
}
