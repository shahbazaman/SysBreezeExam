import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
export default function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/register', { email, password });
            alert("account creaated");
            navigate('/login');
        } catch (err) {
            alert("handle register failed");
        }
    };
    return (
        <div style={{ maxWidth: '300px', margin: '50px auto',marginTop:"200px",border:"1px solid black",padding:"20px",borderRadius:"20px"}}>
            <h2 style={{textAlign:"center"}}>Create Account</h2>
            <form onSubmit={handleRegister}>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ display: 'block', width: '100%', marginBottom: '10px' }} required />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ display: 'block', width: '100%', marginBottom: '10px' }}required />
                <button type="submit" style={{ width: '100%',borderRadius:"20px" }}>sign up</button>
            </form>
            <p style={{textAlign:"center"}}>Already have an account? <Link to="/login">login</Link></p>
        </div>
    );
}