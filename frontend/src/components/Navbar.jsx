import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/menu', label: 'Menu' },
    { path: '/reservations', label: 'Reservations' },
    { path: '/about', label: 'About Us' },
    { path: '/gallery', label: 'Gallery' },
  ]

  return (
    <nav className="navbar">
      <div className="navbar-brand">Café Fausse</div>
      <ul className="navbar-links">
        {navLinks.map(link => (
          <li key={link.path}>
            <Link
              to={link.path}
              className={location.pathname === link.path ? 'active' : ''}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar