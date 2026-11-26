import React from 'react';

export default function Header({ ciemny, zmienMotyw }) {
  return <header className="d-flex justify-content-between align-items-center py-3 border-bottom">
    <span className="logo">SONY <small> / BRAVIA</small></span>
    <button className="btn btn-outline-secondary" onClick={zmienMotyw}>{ciemny ? '☀ Jasny motyw' : '☾ Ciemny motyw'}</button>
  </header>;
}
