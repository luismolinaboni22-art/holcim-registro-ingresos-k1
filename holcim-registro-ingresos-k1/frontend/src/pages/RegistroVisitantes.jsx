import React, {useState, useEffect} from 'react';
import api from '../api';

export default function RegistroVisitantes({token, refreshCount}){
  const [form, setForm] = useState({
    cedula:'', nombre:'', empresa:'', visita_a:'', placa:'', motivo:'', induccion:'No', carnet:'', hora_ingreso:'', hora_salida:''});
  const [list, setList] = useState([]);

  const fetchList = async ()=> {
    const rows = await api.listVisitors();
    setList(rows);
  };

  useEffect(()=>{ fetchList(); },[]);

  const submit = async ()=>{
    const data = {...form, hora_ingreso: new Date().toISOString()};
    const res = await api.addVisitor(data, token);
    setForm({cedula:'', nombre:'', empresa:'', visita_a:'', placa:'', motivo:'', induccion:'No', carnet:'', hora_ingreso:'', hora_salida:''});
    fetchList(); refreshCount();
  };

  const checkout = async (id)=>{
    await api.checkout(id, new Date().toISOString());
    fetchList(); refreshCount();
  };

  return (
    <div>
      <h3>Registro de visitantes</h3>
      <div style={{display:'flex',gap:16}}>
        <div style={{flex:1}}>
          <div className="card">
            <label>Cédula</label>
            <input value={form.cedula} onChange={e=>setForm({...form, cedula:e.target.value})} />
            <label>Nombre</label>
            <input value={form.nombre} onChange={e=>setForm({...form, nombre:e.target.value})} />
            <label>Empresa</label>
            <input value={form.empresa} onChange={e=>setForm({...form, empresa:e.target.value})} />
            <label>Persona que visita</label>
            <input value={form.visita_a} onChange={e=>setForm({...form, visita_a:e.target.value})} />
            <label>Placa</label>
            <input value={form.placa} onChange={e=>setForm({...form, placa:e.target.value})} />
            <label>Motivo</label>
            <input value={form.motivo} onChange={e=>setForm({...form, motivo:e.target.value})} />
            <label>Ha recibido inducción Holcim?</label>
            <select value={form.induccion} onChange={e=>setForm({...form, induccion:e.target.value})}><option>No</option><option>Si</option></select>
            <label>Número de carnet</label>
            <input value={form.carnet} onChange={e=>setForm({...form, carnet:e.target.value})} />
            <div style={{textAlign:'right',marginTop:8}}>
              <button className="button btn-primary" onClick={submit}>Registrar ingreso</button>
            </div>
          </div>
        </div>

        <div style={{width:420}}>
          <div className="card">
            <h4>Visitantes recientes</h4>
            <table className="table">
              <thead><tr><th>Nombre</th><th>Empresa</th><th>Ingreso</th><th>Salida</th><th></th></tr></thead>
              <tbody>
                {list.map(r=>(
                  <tr key={r.id}>
                    <td>{r.nombre}</td>
                    <td>{r.empresa}</td>
                    <td>{r.hora_ingreso ? new Date(r.hora_ingreso).toLocaleString() : ''}</td>
                    <td>{r.hora_salida ? new Date(r.hora_salida).toLocaleString() : ''}</td>
                    <td>{!r.hora_salida && <button onClick={()=>checkout(r.id)}>Marcar salida</button>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
