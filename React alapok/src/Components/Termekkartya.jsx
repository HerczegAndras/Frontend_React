function Termek({ nev, ar, leiras, korhatar, garancia }) {
  return (
    <div className="product-card">
      <h2>{nev}</h2>
      <p>Ár: {ar} Ft</p>
      <p>Leírás: {leiras}</p>
      <p>Korhatár: {korhatar}</p>
      <p>Garancia: {garancia}</p>
    </div>
  );
}

export default Termek;