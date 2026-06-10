const FiltroPropiedades = ({ textoFiltro, setTextoFiltro }) => {
  return (
    <div className="agregar">
      <label htmlFor="filtrar">Filtrar:</label>

      <input
        type="text"
        id="filtrar"
        value={textoFiltro}
        onChange={(e) => setTextoFiltro(e.target.value)}
      />
    </div>
  );
};

export default FiltroPropiedades;