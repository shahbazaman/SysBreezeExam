import { useEffect, useState } from 'react';
import axios from 'axios';
export default function Notes() {
const [notes, setNotes] = useState([]);
const [text, setText] = useState("");
const token = localStorage.getItem('token');
const api = axios.create({
        baseURL: 'http://localhost:5000/api/notes',
        headers: { Authorization: `Bearer ${token}` }
    });
    const getNotes = async () => {
        const res = await api.get('/');
        setNotes(res.data);
    };
    const addNote = async (e) => {
        e.preventDefault();
        await api.post('/', { content: text });
        setText("");
        getNotes();
    };
    const delNote = async (id) => {
        await api.delete(`/${id}`);
        getNotes();
    };
useEffect(() => { getNotes(); }, []);
return (
<div>
    <h2 style={{textAlign:'center',fontWeight:"bolder"}}>Add Notes</h2>
    <div style={{display:"block",margin:"auto",textAlign:"center"}}>
    <form onSubmit={addNote} style={{justifyContent:"center",alignItems:"center",margin:"auto"}}>
        <input value={text} placeholder='enter notes' onChange={e => setText(e.target.value)} required style={{width:"400px",height:"50px",marginRight:"10px"}} />
        <button onClick={addNote} style={{width:"100px",height:"50px"}} >add note</button>
    </form>
    <table style={{border:"1px solid black",margin:"20px auto",width:"500px"}}>
        <thead>
            <th style={{textAlign:"center",margin:"auto",border:"1px solid black"}}>
                <td>notes</td>
            </th>
            <th style={{textAlign:"center",margin:"auto",border:"1px solid black"}}>
                <td>delete</td>
            </th>
        </thead>            
           {notes.map((n, key) => (
        <tbody key={key}>
            <tr style={{ border: "1px solid black",textAlign:"center",margin:"auto" }}>
                <td style={{ border: "1px solid black" }}>{n.content}</td>
            <td key={n._id} style={{ border: "1px solid black" }}>
                <button onClick={() => delNote(n._id)} style={{ width: "100px", height: "30px", marginLeft: "auto", marginRight: "auto",display: "block"}}> delete note</button>
            </td>
            </tr>
        </tbody>
))}

        
    </table>
    
    </div>
</div>
);
}