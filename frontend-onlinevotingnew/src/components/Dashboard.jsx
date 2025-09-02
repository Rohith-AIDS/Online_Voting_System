
import React, {useEffect, useState} from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';
import './Dashboard.css';

export default function Dashboard(){
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    async function fetchCandidates(){
      try{
        const res = await api.get('/candidates');
        setCandidates(res.data || []);
      }catch(err){
        console.error(err);
      }finally{
        setLoading(false);
      }
    }
    fetchCandidates();
  },[]);

  return (
    <div className="card">
      <h2>Voter Dashboard</h2>
      <p className="muted">Select a candidate to view details and vote.</p>
      {loading ? <div>Loading...</div> : (
        <div className="candidates">
          {candidates.length===0 && <div className="muted">No candidates available.</div>}
          {candidates.map(c => (
            <div key={c.id} className="candidate card">
              <div className="row space-between">
                <div>
                  <strong>{c.name}</strong>
                  <div className="muted">{c.party}</div>
                </div>
                <div className="row">
                  <Link to={`/vote/${c.id}`}><button>Vote</button></Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
