import FilmCard from './FilmCard.jsx'

export default function FilmList({films, onFavori }) {
  if (films.length === 0) {
    return <div className="alert alert-info">Aucun film à afficher.</div>
  }

  return (
    <div className="row g-3">
      {films.map((films) => (
        <div key={films.id} className="col-12 col-sm-6 col-lg-3">
          <FilmCard film={films}  onFavori={onFavori} />
        </div>
      ))}
    </div>
  )
}
