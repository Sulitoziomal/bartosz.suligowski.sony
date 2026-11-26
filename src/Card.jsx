import React, { useState } from 'react';

export default function Card({ produkt }) {
  const [nazwa, opis, kategoria, zdjecie] = produkt;
  const [blad, ustawBlad] = useState(false);
  return <div className="col">
    <article className="card h-100 product-card">
      {zdjecie && !blad ? <img className="card-img-top" src={zdjecie} alt={nazwa} loading="lazy" onError={() => ustawBlad(true)} /> : <div className="brak-zdjecia">Zdjęcie niedostępne</div>}
      <div className="card-body">
        <small className="category">{kategoria}</small>
        <h2 className="h5 mt-2">{nazwa}</h2>
        <p className="mb-0 text-body-secondary">{opis}</p>
      </div>
    </article>
  </div>;
}
