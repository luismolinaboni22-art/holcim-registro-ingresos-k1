import React, {useState} from 'react';
import api from '../api';

export default function Reportes(){
  const [filters,setFilters]=useState({nombre:'',empresa:'',desde:'',hasta:''});
  const [results,setResults]=useState([]);

  const buscar = async ()=>{
    const rows = await api.searchReports(filters);
    setResults(rows);
  };

  return (
    <div>
      <h3>Reportes</h3>
      <div className="card" style={{marginBottom:12}}>
        <label>Nombre</label>
        <input value={filters.nombre} onChange={e=>setFilters({...filters,nombre:e.target.value})} />
        <label>Empresa</label>
        <input value={filters.empresa} onChange={e=>setFilters({...filters,empresa:e.target.value})} />
        <label>Desde (ISO)</label>
        <input value={filters.desde} onChange={e=>setFilters({...filters,desde:e.target.value})} placeholder="2025-01-01T00:00:00Z"/>
        <label>Hasta (ISO)</label>
        <input value={filters.hasta} onChange={e=>setFilters({...filters,hasta:e.target.value})} placeholder="2025-12-31T23:59:59Z"/>
        <div style={{textAlign:'right',marginTop:8}}>
          <button className="button btn-primary" onClick={buscar}>Buscar</button>
        </div>
      </div>

      <div className="card">
        <h4>Resultados</h4>
        <table className="table">
          <thead><tr><th>Nombre</th><th>Empresa</th><th>Ingreso</th><th>Salida</th></tr></thead>
          <tbody>
            {results.map(r=>(
              <tr key={r.id}>
                <td>{r.nombre}</td>
                <td>{r.empresa}</td>
                <td>{r.hora_ingreso}</td>
                <td>{r.hora_salida}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
