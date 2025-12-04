import React, {useState} from 'react';
import { API_BASE } from '../config';

export default function Register({ onAuth }){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const [err,setErr]=useState('');
  async function submit(e){
    e.preventDefault(); setErr('');
    try{
      const res = await fetch(`${API_BASE}/auth/register`, {
        method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if(!res.ok) throw new Error(data.message || 'Register failed');
      onAuth(data);
    }catch(e){ setErr(e.message); }
  }
  return (
    <div className="card">
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button>Register</button>
      </form>
      {err && <p className="error">{err}</p>}
    </div>
  );
}
