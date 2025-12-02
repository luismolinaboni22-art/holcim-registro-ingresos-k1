import React, {useState, useEffect} from 'react';
import Sidebar from '../components/Sidebar';
import RegistroVisitantes from './RegistroVisitantes';
import Reportes from './Reportes';
import Configuracion from './Configuracion';
import api from '../api';

export default function Dashboard({token, user, onLogout}){
  const [route, setRoute] = useState('registro');
  const [activeCount, setActiveCount] = useState(0);

  const refreshCount = async ()=> {
    try {
      const res = await api.activeCount();
      setActiveCount(res.count || 0);
    } catch(e){}
  };

  useEffect(()=>{
    refreshCount();
    const t = setInterval(refreshCount, 15000);
    return ()=>clearInterval(t);
  },[]);

  return (
    <div>
      <div className="header">
        <div style={{fontWeight:700}}>Holcim CR · Registro</div>
        <div>
          <span style={{marginRight:12}}>{user?.email}</span>
          <button className="button" onClick={onLogout}>Salir</button>
        </div>
      </div>

      <div className="layout">
        <Sidebar onNavigate={setRoute} />
        <div className="content">
          {route==='registro' && <RegistroVisitantes token={token} refreshCount={refreshCount} />}
          {route==='reportes' && <Reportes />}
          {route==='config' && <Configuracion />}
        </div>
      </div>

      <div className="counter-box card">
        <div style={{fontSize:12}}>Visitantes dentro</div>
        <div style={{fontSize:28,fontWeight:700}}>{activeCount}</div>
      </div>
    </div>
  );
}
