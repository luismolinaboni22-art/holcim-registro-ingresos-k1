import React from 'react';
export default function Sidebar({onNavigate}) {
  return (
    <div className="sidebar">
      <h2 style={{color:'var(--holcim-orange)'}}>Holcim</h2>
      <div style={{marginTop:12}}>
        <div className="menu-item" onClick={()=>onNavigate('registro')}>Registro de visitantes</div>
        <div className="menu-item" onClick={()=>onNavigate('reportes')}>Reportes</div>
        <div className="menu-item" onClick={()=>onNavigate('config')}>Configuración</div>
      </div>
    </div>
  );
}
