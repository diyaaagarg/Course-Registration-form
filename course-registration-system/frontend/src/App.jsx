import React, {useState, useEffect} from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Courses from './pages/Courses';
import MyRegs from './pages/MyRegs';
import { getAuthUser, setAuthUser, logout } from './utils/auth';

export default function App(){
  const [user, setUser] = useState(getAuthUser());
  const nav = useNavigate();
  useEffect(()=>{ setUser(getAuthUser()); }, []);
  const handleLogout = ()=>{ logout(); setUser(null); nav('/login'); };

  return (
    <div className="container">
      <header className="header">
        <h1><Link to="/">Course Registration</Link></h1>
        <nav>
          {user ? <>
            <span>Hello {user.name}</span>
            <Link to="/courses">Courses</Link>
            <Link to="/my">My Registrations</Link>
            <button onClick={handleLogout}>Logout</button>
          </> : <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>}
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Courses />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/login" element={<Login onAuth={u=>{ setAuthUser(u); setUser(u); nav('/courses'); }} />} />
          <Route path="/register" element={<Register onAuth={u=>{ setAuthUser(u); setUser(u); nav('/courses'); }} />} />
          <Route path="/my" element={<MyRegs />} />
        </Routes>
      </main>
    </div>
  );
}
