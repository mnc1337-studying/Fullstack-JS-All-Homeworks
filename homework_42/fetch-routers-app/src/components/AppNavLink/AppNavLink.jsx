import { NavLink } from "react-router";

export const AppNavLink = ({ to, children }) => {
    return (
        <NavLink to={to} className={({ isActive }) => isActive ? "nav-link nav-link--active" : "nav-link"}>
            {children}
        </NavLink>
    );
};