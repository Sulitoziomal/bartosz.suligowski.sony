import React, { useState } from 'react';

export default function ButtonMsg() {
  const [imie, ustawImie] = useState(localStorage.getItem('imie') || '');
  function przedstawSie() {
    const noweImie = prompt('Jak masz na imię?');
    if (noweImie && noweImie.trim()) {
      localStorage.setItem('imie', noweImie.trim());
      ustawImie(noweImie.trim());
    }
  }
  return <div className="d-flex flex-wrap align-items-center gap-3">
    <button className="btn btn-primary" onClick={przedstawSie}>Przedstaw się</button>
    {imie && <strong>Witaj ponownie, {imie}!</strong>}
  </div>;
}
