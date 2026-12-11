import { ExtendedNavLink } from "../../components/ExtendedNavLink/ExtendedNavLink";
import { Title } from "../../components/Title/Title";

export const Home = () => {
    return (
        <nav>
            <Title>Main app page</Title>
            <ExtendedNavLink to="/users">Users</ExtendedNavLink>
            <ExtendedNavLink to="/todos">Todos</ExtendedNavLink>
        </nav>
    );
};