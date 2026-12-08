import { useEffect, useState } from 'react'

const formulaireVide = {
  title: '',
  description: '',
  posterUrl: '',
  rating: '4',
}

function MovieForm({ film, onSubmit, onCancel }) {
  const [valeurs, setValeurs] = useState(formulaireVide)

  useEffect(() => {
    setValeurs(
      film
        ? {
            title: film.title,
            description: film.description,
            posterUrl: film.posterUrl,
            rating: String(film.rating),
          }
        : formulaireVide,
    )
  }, [film])

  function modifierChamp(event) {
    const { name, value } = event.target
    setValeurs((actuelles) => ({ ...actuelles, [name]: value }))
  }

  function soumettre(event) {
    event.preventDefault()
    onSubmit({ ...valeurs, rating: Number(valeurs.rating) })
    if (!film) setValeurs(formulaireVide)
  }

  return (
    <section className="form-section" aria-labelledby="form-title">
      <div className="section-label">
        <span className="section-number">01</span>
        <h2 id="form-title">{film ? 'Modifier le film' : 'Ajouter un film'}</h2>
      </div>
      <form className="movie-form" onSubmit={soumettre}>
        <label className="field-label" htmlFor="movie-title">TITRE DU FILM</label>
        <input
          id="movie-title"
          className="text-input"
          name="title"
          type="text"
          placeholder="Ex. Le Fabuleux Destin..."
          value={valeurs.title}
          onChange={modifierChamp}
          required
        />
        <label className="field-label" htmlFor="movie-description">QUELQUES MOTS</label>
        <textarea
          id="movie-description"
          className="text-input text-area"
          name="description"
          placeholder="De quoi vous souvenez-vous ?"
          value={valeurs.description}
          onChange={modifierChamp}
          rows="3"
          required
        />
        <label className="field-label" htmlFor="movie-poster">URL DE L’AFFICHE</label>
        <input
          id="movie-poster"
          className="text-input"
          name="posterUrl"
          type="url"
          placeholder="https://..."
          value={valeurs.posterUrl}
          onChange={modifierChamp}
          required
        />
        <label className="field-label" htmlFor="movie-rating">VOTRE NOTE</label>
        <select
          id="movie-rating"
          className="text-input select-input"
          name="rating"
          value={valeurs.rating}
          onChange={modifierChamp}
        >
          <option value="5">★★★★★ — Inoubliable</option>
          <option value="4">★★★★ — Excellent</option>
          <option value="3">★★★ — Très bien</option>
          <option value="2">★★ — À revoir</option>
          <option value="1">★ — Pas pour moi</option>
        </select>
        <button className="submit-button" type="submit">
          <span>{film ? 'Enregistrer les changements' : 'Ajouter à ma collection'}</span>
          <span aria-hidden="true">↗</span>
        </button>
        {film && (
          <button className="cancel-button" type="button" onClick={onCancel}>
            Annuler la modification
          </button>
        )}
      </form>
    </section>
  )
}

export default MovieForm;
