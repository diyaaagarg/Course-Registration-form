import React, {useState, useEffect} from 'react';
import { getAuthUser } from '../utils/auth';
import { API_BASE } from '../config';

export default function MyRegs(){
  const [regs, setRegs] = useState([]);
  const [err, setErr] = useState('');
  useEffect(()=>{ load(); }, []);
  async function load(){
    const user = getAuthUser();
    if(!user) { setErr('Login required'); return; }
    const res = await fetch(`${API_BASE}/registrations/me`, { headers:{ 'Authorization':'Bearer '+user.token }});
    const data = await res.json();
    if(!res.ok) setErr(data.message||'Error');
    else setRegs(data);
  }
  return (
    <div>
      <h2>My Registrations</h2>
      {err && <p>{err}</p>}
      <ul>
        {regs.map(r=>(
          <li key={r._id}>{r.course.code} - {r.course.title} ({r.status})</li>
        ))}
      </ul>
    </div>
  );
}
