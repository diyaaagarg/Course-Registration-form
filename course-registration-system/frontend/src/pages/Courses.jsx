import React, {useState, useEffect} from 'react';
import { API_BASE } from '../config';
import { getAuthUser } from '../utils/auth';

export default function Courses(){
  const [courses,setCourses]=useState([]);
  const [msg,setMsg]=useState('');
  const user = getAuthUser();
  useEffect(()=>{ fetchCourses(); }, []);
  async function fetchCourses(){
    const res = await fetch(`${API_BASE}/courses`);
    const data = await res.json();
    setCourses(data);
  }
  async function registerCourse(id){
    if(!user) return setMsg('Login required');
    const token = user.token;
    const res = await fetch(`${API_BASE}/registrations/${id}/register`, {
      method:'POST', headers:{ 'Authorization':'Bearer '+token }
    });
    const data = await res.json();
    if(!res.ok) setMsg(data.message||'Error');
    else { setMsg('Registered'); fetchCourses(); }
  }
  return (
    <div>
      <h2>Available courses</h2>
      {msg && <p>{msg}</p>}
      <ul className="course-list">
        {courses.map(c=>(
          <li key={c._id} className="course">
            <h3>{c.code} - {c.title}</h3>
            <p>{c.description}</p>
            <p>Seats: {c.seatsTaken}/{c.capacity}</p>
            <button onClick={()=>registerCourse(c._id)}>Register</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
