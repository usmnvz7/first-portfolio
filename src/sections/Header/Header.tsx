import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { useApp as useLanguage } from "../../context/AppContext"
import { Burger } from "./Burger/Burger"
import styles from "./Header.module.scss"

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(prev => !prev)
  const closeMenu = () => setIsMenuOpen(false)

  const location = useLocation()
  const isMainPage = location.pathname === "/"

  const { lang, toggleLanguage, theme, toggleTheme } = useLanguage()

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    if (isMainPage) {
      e.preventDefault()
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: "smooth" })
    }
    closeMenu()
  }

  const links = [
    { id: "hero", ru: "Главная", en: "Home" },
    { id: "about", ru: "О себе", en: "About" },
    { id: "skills", ru: "Навыки", en: "Skills" },
    { id: "projects", ru: "Проекты", en: "Projects" }
  ]

  return (
    <header className={styles.header}>
      {/* LOGO */}
      <div className={styles.logo}>
        <Link to="/">{lang === "RU" ? "Атхам" : "Atxam"}</Link>
      </div>

      {/* DESKTOP NAV */}
      <nav className={styles.nav__desktop}>
        {links.map(link => (
          <a
            key={link.id}
            href={`/#${link.id}`}
            onClick={e => handleScroll(e, link.id)}
          >
            {lang === "RU" ? link.ru : link.en}
          </a>
        ))}
      </nav>

      {/* CONTROLS */}
      <div className={styles.controls}>
        <button onClick={toggleLanguage}>
          🌐 {lang}
        </button>

        <button onClick={toggleTheme}>
          {theme === "dark" ? "🔮" : "⚡"}
        </button>

        <Burger isOpen={isMenuOpen} onClick={toggleMenu} />
      </div>

      {/* BACKDROP */}
      {isMenuOpen && (
        <div className={styles.backdrop} onClick={closeMenu} />
      )}

      {/* MOBILE MENU */}
      <nav className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ""}`}>
        {links.map(link => (
          <a
            key={link.id}
            href={`/#${link.id}`}
            onClick={e => handleScroll(e, link.id)}
          >
            {lang === "RU" ? link.ru : link.en}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Header