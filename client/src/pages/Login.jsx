import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
export default function Login() {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const navigate = useNavigate();
    const handleLogin = async (e) => {
        e.preventDefault();
        try{
            const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            localStorage.setItem('token', res.data.token);
            navigate('/notes');
        }catch(err){alert("Handle login failed");}
    };
return (
    <div style={{ maxWidth: '300px', margin: '50px auto',marginTop:"200px",border:"1px solid black",padding:"20px",borderRadius:"20px"}}>
        <h2 style={{textAlign:"center",fontWeight:"bolder"}}>Login</h2>
        <form onSubmit={handleLogin}>
            <input type="email" placeholder="enter your mail" value={email} onChange={(e) => setEmail(e.target.value)} style={{ display: 'block', width: '100%', marginBottom: '10px' }} required/>
            <input type="password" placeholder="enter your password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ display: 'block', width: '100%', marginBottom: '10px' }} required  />
            <button type="submit" style={{ width: '100%',borderRadius:"20px",color:"#0ee932" }}>Login</button>
        </form>
        <p style={{textAlign:"center",textDecoration:"none"}}>new user ?  <Link to="/register" style={{textDecoration:"none"}}>click to register</Link></p>
    </div>
);
}