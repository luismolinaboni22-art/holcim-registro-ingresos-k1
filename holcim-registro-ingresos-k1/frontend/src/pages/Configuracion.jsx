import React, {useState, useEffect} from 'react';
import api from '../api';

export default function Configuracion(){
  const [users,setUsers]=useState([]);
  const [form,setForm]=useState({email:'',password:'',role:'user'});

  const fetch = async ()=> {
    const rows = await api.listUsers();
    setUsers(rows);
  };
  useEffect(()=>{ fetch(); },[]);

  const crear = async ()=>{
    await api.createUser(form);
    setForm({email:'',password:'',role:'user'});
    fetch();
  };

  return (
    <div>
      <h3>Configuración</h3>
      <div className="card" style={{marginBottom:12}}>
        <h4>Crear usuario</h4>
        <label>Email</label>
        <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <label>Contraseña</label>
        <input value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        <label>Rol</label>
        <select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option value="user">user</option><option value="admin">admin</option></select>
        <div style={{textAlign:'right', marginTop:8}}>
          <button className="button btn-primary" onClick={crear}>Crear</button>
        </div>
      </div>

      <div className="card">
        <h4>Usuarios existentes</h4>
        <table className="table">
          <thead><tr><th>Email</th><th>Rol</th></tr></thead>
          <tbody>
            {users.map(u=>(
              <tr key={u.id}><td>{u.email}</td><td>{u.role}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
