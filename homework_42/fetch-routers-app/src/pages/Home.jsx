import { AppNavLink } from "../components/AppNavLink/AppNavLink.jsx"

export const Home = () => {
    return (
        <nav>
            <AppNavLink to="/todos">Check todos</AppNavLink>
        </nav>
    );
};