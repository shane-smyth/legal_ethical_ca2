import { Link, useLocation } from "react-router-dom"

const PAGES = [
  { path: "/", label: "Home" },
  { path: "/case-study", label: "Case Study" },
  { path: "/ethical-issues", label: "Ethical Issues" },
  { path: "/legal-issues", label: "Legal Issues" },
  { path: "/conclusion", label: "Conclusion" },
  { path: "/references", label: "References" }
]

function Nav() {
  const location = useLocation()

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="brand">
          Destruction of Books for AI
        </Link>
        <nav className="nav" aria-label="Sections">
          {PAGES.map((page) => (
            <Link
              key={page.path}
              to={page.path}
              className={`nav__link ${location.pathname === page.path ? "is-active" : ""}`}
              aria-current={location.pathname === page.path ? "page" : undefined}
            >
              {page.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

export { Nav }