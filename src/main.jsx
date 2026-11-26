import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';
import Header from './Header.jsx';
import Card from './Card.jsx';
import ButtonMsg from './ButtonMsg.jsx';

// Każdy produkt: [nazwa, opis, kategoria, adres zdjęcia].
const produkty = [
  ['BRAVIA 2 II', 'Telewizor LED 4K do codziennego oglądania.', 'Telewizory', "/images/produkt-1.webp"],
  ['BRAVIA 3 II', 'LED 4K z Google TV.', 'Telewizory', "/images/produkt-2.webp"],
  ['BRAVIA 6', 'OLED 4K z głęboką czernią.', 'Telewizory', "/images/produkt-3.webp"],
  ['BRAVIA 7 II', 'True RGB LED 4K.', 'Telewizory', "/images/produkt-4.webp"],
  ['BRAVIA 8 II', 'Telewizor QD-OLED 4K.', 'Telewizory', "/images/produkt-5.webp"],
  ['BRAVIA 9 II', 'Flagowy telewizor RGB LED 4K.', 'Telewizory', "/images/produkt-6.webp"],
  ['BRAVIA 8', 'OLED 4K z procesorem XR.', 'Telewizory', "/images/produkt-7.webp"],
  ['HT-SF150', 'Prosty soundbar 2.0.', 'Soundbary', "/images/produkt-8.webp"],
  ['HT-S20R', 'Zestaw kina domowego 5.1.', 'Soundbary', "/images/produkt-9.webp"],
  ['HT-S40R', 'Zestaw 5.1 z głośnikami tylnymi.', 'Soundbary', "/images/produkt-10.webp"],
  ['HT-S400', 'Soundbar z bezprzewodowym subwooferem.', 'Soundbary', "/images/produkt-11.webp"],
  ['HT-S2000', 'Kompaktowy soundbar z Dolby Atmos.', 'Soundbary', "/images/produkt-12.webp"],
  ['HT-G700', 'Soundbar z subwooferem i dźwiękiem przestrzennym.', 'Soundbary', "/images/produkt-13.webp"],
  ['HT-A3000', 'Soundbar do rozbudowy kina domowego.', 'Soundbary', "/images/produkt-14.webp"],
  ['HT-A5000', 'Soundbar z Dolby Atmos i DTS:X.', 'Soundbary', "/images/produkt-15.webp"],
  ['BRAVIA Theatre Bar 7', 'Soundbar z możliwością rozbudowy zestawu.', 'Soundbary', "/images/produkt-16.webp"],
  ['BRAVIA Theatre Bar 7 + Sub', 'Zestaw z subwooferem i Dolby Atmos.', 'Soundbary', "/images/produkt-17.webp"],
  ['BRAVIA Theatre Bar 8', 'Soundbar z technologią 360 Spatial Sound Mapping.', 'Soundbary', "/images/produkt-18.webp"],
  ['BRAVIA Theatre Bar 9', 'Soundbar z Dolby Atmos i DTS:X.', 'Soundbary', "/images/produkt-19.webp"],
  ['BRAVIA Theatre Trio', 'Zestaw z oddzielnymi głośnikami.', 'Soundbary', "/images/produkt-20.webp"],
  ['BRAVIA Theatre U', 'Bezprzewodowy głośnik naramienny.', 'Głośniki', "/images/produkt-21.webp"],
];

const ciekawostki = [
  'W telewizorach OLED każdy piksel może świecić niezależnie.',
  'Dolby Atmos umożliwia odtwarzanie dźwięku również z góry.',
  'Mini LED wykorzystuje bardzo małe diody do podświetlania matrycy LCD.',
  'True RGB wykorzystuje czerwone, zielone i niebieskie diody podświetlenia.',
  'Odświeżanie 120 Hz oznacza do 120 odświeżeń obrazu na sekundę.'
];
const losowaCiekawostka = ciekawostki[Math.floor(Math.random() * ciekawostki.length)];
const kategorie = ['Wszystkie', 'Telewizory', 'Soundbary', 'Głośniki'];

function App() {
  const [ciemny, ustawCiemny] = useState(true);
  const [szukaj, ustawSzukaj] = useState('');
  const [kategoria, ustawKategorie] = useState('Wszystkie');

  const widoczne = produkty.filter(produkt =>
    produkt[0].toLowerCase().includes(szukaj.toLowerCase()) &&
    (kategoria === 'Wszystkie' || produkt[2] === kategoria)
  );

  return <div className="portal" data-bs-theme={ciemny ? 'dark' : 'light'}>
    <div className="container">
      <Header ciemny={ciemny} zmienMotyw={() => ustawCiemny(!ciemny)} />
      <section className="hero py-5">
        <p className="eyebrow">KATALOG PRODUKTÓW / 2026</p>
        <h1>Świat obrazu<br />i dźwięku.</h1>
        <p className="lead text-body-secondary">Poznaj telewizory Sony BRAVIA oraz systemy kina domowego BRAVIA Theatre.</p>
        <ButtonMsg />
      </section>
      <aside className="fact p-4 mb-5"><small className="eyebrow">CIEKAWOSTKA DNIA</small><p className="mb-0 mt-2">{losowaCiekawostka}</p></aside>
      <section>
        <h2 className="h3">Katalog produktów</h2>
        <label htmlFor="szukaj" className="form-label mt-2">Szukaj</label>
        <input id="szukaj" className="form-control form-control-lg mb-3" placeholder="np. BRAVIA 7" value={szukaj} onChange={e => ustawSzukaj(e.target.value)} />
        <div className="d-flex flex-wrap gap-2 mb-3">
          {kategorie.map(nazwa => <button key={nazwa} className={'btn ' + (kategoria === nazwa ? 'btn-primary' : 'btn-outline-secondary')} onClick={() => ustawKategorie(nazwa)}>{nazwa}</button>)}
        </div>
        <p className="text-body-secondary">Liczba produktów: {widoczne.length}</p>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3">
          {widoczne.map(produkt => <Card key={produkt[0]} produkt={produkt} />)}
        </div>
        {widoczne.length === 0 && <p className="py-4">Nie znaleziono produktów.</p>}
      </section>
      <footer className="border-top mt-5 py-4 text-body-secondary small">Nieoficjalny projekt edukacyjny • Katalog obejmuje nowe i starsze serie. Zdjęcia produktowe: RTV EURO AGD / Sony. Wybrane modele z katalogu; dostępność nie jest sprawdzana na żywo. <a href="https://www.euro.com.pl/telewizory-led-lcd-plazmowe,_Sony.bhtml">Źródło: telewizory</a> · <a href="https://www.euro.com.pl/soundbar-speakerbar,_Sony.bhtml">Źródło: audio</a></footer>
    </div>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
