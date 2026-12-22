import {Link} from 'react-router-dom'

export default function Navbar({ nbFavoris }) {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          <span className="text-warning">C</span>INÉ+
        </Link>
        <div className="navbar-nav flex-row gap-3">
          <Link to="/" className="text-warning fw-bold">Accueil</Link>
          <Link to="/films" className="text-warning fw-bold">Films</Link>
          <Link to="/ajouter" className="text-warning fw-bold">Ajouter</Link>
          <Link to="/favoris" className="text-warning fw-bold">
            Favoris <span className="badge bg-warning text-dark">{nbFavoris}</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}
