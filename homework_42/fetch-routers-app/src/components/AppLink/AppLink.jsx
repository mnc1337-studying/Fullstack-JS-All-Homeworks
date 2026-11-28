import { Link } from "react-router";

export const AppLink = ({ to, children }) => {
    return <Link to={to} className="link">{children}</Link>;
};