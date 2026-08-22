import { NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  return (
    <header className="glass-nav fixed top-0 left-0 w-full z-50 transition-all duration-300 hover:backdrop-blur-[25px]">
      <div className="flex justify-between items-center max-w-container-max mx-auto px-gutter py-unit h-[80px]">
        <NavLink
          to="/"
          className="font-headline-md text-headline-md text-on-surface flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <span className="w-8 h-8 rounded-full border border-primary flex items-center justify-center text-body-md font-medium">
            A
          </span>
          Aria V.
        </NavLink>

        <nav className="hidden md:flex items-center gap-8 font-body-lg text-body-lg tracking-wide">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'text-primary border-b border-primary pb-1 transition-all duration-300'
                  : 'text-on-surface-variant/80 hover:text-primary transition-all duration-300 block py-2'
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <button className="md:hidden text-on-surface p-2">
          <span className="material-symbols-outlined text-[28px]">menu</span>
        </button>
      </div>
    </header>
  )
}
