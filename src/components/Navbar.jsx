import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="relative z-10 py-6">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <ul className="flex items-center gap-7 text-[15px] text-[#331B3B]">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `border-b-2 pb-1 transition-colors ${
                  isActive
                    ? 'border-[#FDC221] font-semibold'
                    : 'border-transparent hover:border-[#FDC221]'
                }`
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `border-b-2 pb-1 transition-colors ${
                  isActive
                    ? 'border-[#FDC221] font-semibold'
                    : 'border-transparent hover:border-[#FDC221]'
                }`
              }
            >
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `border-b-2 pb-1 transition-colors ${
                  isActive
                    ? 'border-[#FDC221] font-semibold'
                    : 'border-transparent hover:border-[#FDC221]'
                }`
              }
            >
              Services
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `border-b-2 pb-1 transition-colors ${
                  isActive
                    ? 'border-[#FDC221] font-semibold'
                    : 'border-transparent hover:border-[#FDC221]'
                }`
              }
            >
              Contact Us
            </NavLink>
          </li>
        </ul>

        <Link
          to="/"
          className="font-['Playfair_Display',Georgia,serif] text-2xl font-bold whitespace-nowrap text-[#331B3B]"
        >
          Dream Agency
        </Link>

        <div className="flex items-center gap-3">
          <a
            href="#facebook"
            onClick={(e) => e.preventDefault()}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#331B3B] text-[13px] font-semibold text-[#331B3B] transition-colors hover:bg-[#331B3B] hover:text-white"
          >
            f
          </a>
          <a
            href="#linkedin"
            onClick={(e) => e.preventDefault()}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#331B3B] text-[13px] font-semibold text-[#331B3B] transition-colors hover:bg-[#331B3B] hover:text-white"
          >
            in
          </a>
          <a
            href="#instagram"
            onClick={(e) => e.preventDefault()}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#331B3B] text-[13px] font-semibold text-[#331B3B] transition-colors hover:bg-[#331B3B] hover:text-white"
          >
            ig
          </a>
        </div>
      </div>
    </header>
  )
}

export default Navbar
