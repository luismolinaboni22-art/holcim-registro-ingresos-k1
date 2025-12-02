import React, {useState} from 'react';
import api from '../api';

export default function Login({onLogin}){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [loading,setLoading]=useState(false);

  const submit = async () => {
    setLoading(true);
    const res = await api.login({email,password});
    setLoading(false);
    if(res.token){
      onLogin(res.token, res.user);
    } else {
      alert(res.msg || 'Error de credenciales');
    }
  };

  return (
    <div>
      <div className="header"><div style={{fontWeight:700}}>Holcim CR · Registro</div></div>
      <div className="container">
        <div className="login-box">
          <h3 style={{color:'var(--holcim-blue)'}}>Ingreso</h3>
          <input placeholder="Correo" value={email} onChange={e=>setEmail(e.target.value)} />
          <input placeholder="Contraseña" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <div style={{textAlign:'right'}}><button className="button btn-primary" onClick={submit}>{loading? 'Ingresando...':'Ingresar'}</button></div>
        </div>
      </div>
    </div>
  );
}
