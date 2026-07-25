import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="header">
      <NavLink
        to="/"
        className="w-10 h-10 rounded-lg bg-orange-300 items-center justify-center flex font-bold shadow-md"
      >
        <p className="blue-gradient_text">BB</p>
      </NavLink>
      <nav className="flex text-lg gap-7 font-medium">
        {/* // The className prop of Navlink componet accepts a callback fn.
        // The argument passed to your function
            {
              isActive: true, // or false
              isPending: false,
              isTransitioning: false
            }
        // And then accessed through destructuring */}
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "text-blue-500" : "text-black"
          }
        >
          About
        </NavLink>
        <NavLink
          to="/projects"
          className={({ isActive }) =>
            isActive ? "text-blue-500" : "text-black"
          }
        >
          Projects
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "text-blue-500" : "text-black"
          }
        >
          Contact
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
