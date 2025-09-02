
import React, {useEffect, useState} from 'react';
import api from '../services/api';

export default function Results(){
  const [results,setResults]=useState([]);
  const [loading,setLoading]=useState(true);

  useEffect(()=>{
    async function fetch(){
      try{
        const res = await api.get('/results');
        setResults(res.data || []);
      }catch(err){ console.error(err); }
      finally{ setLoading(false); }
    }
    fetch();
  },[]);

  return (
    <div className="card">
      <h2>Election Results</h2>
      {loading ? <div>Loading...</div> : (
        <div>
          {results.length===0 && <div className="muted">No results yet.</div>}
          {results.map(r => (
            <div key={r.candidateId} className="row" style={{marginTop:8}}>
              <div style={{flex:1}}><strong>{r.candidateName}</strong></div>
              <div>{r.votes} votes</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
