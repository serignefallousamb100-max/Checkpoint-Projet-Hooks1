function Filtrer({ titre, note, onTitreChange, onNoteChange }) {
  return (
    <section className="filter-section" aria-labelledby="filter-title">
      <div className="section-label">
        <span className="section-number">02</span>
        <h2 id="filter-title">Affiner</h2>
      </div>
      <label className="field-label" htmlFor="filter-title-input">RECHERCHER UN TITRE</label>
      <input
        id="filter-title-input"
        className="text-input"
        type="search"
        placeholder="Ex. Inception"
        value={titre}
        onChange={(event) => onTitreChange(event.target.value)}
      />
      <label className="field-label" htmlFor="filter-rating">NOTE MINIMUM</label>
      <select
        id="filter-rating"
        className="text-input select-input"
        value={note}
        onChange={(event) => onNoteChange(event.target.value)}
      >
        <option value="">Toutes les notes</option>
        <option value="1">★ 1 et plus</option>
        <option value="2">★ 2 et plus</option>
        <option value="3">★ 3 et plus</option>
        <option value="4">★ 4 et plus</option>
        <option value="5">★ 5 uniquement</option>
      </select>
    </section>
  )
}

export default Filtrer
