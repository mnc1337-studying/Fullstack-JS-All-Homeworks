import { Title } from "../../components/Title/Title";
import { ExtendedLink } from "../../components/ExtendedLink/ExtendedLink";

export const NotFoundError = () => {
    return (
        <div>
            <Title>The requested resource not found</Title>
            <ExtendedLink to="/">Return to main page</ExtendedLink>
        </div>
    );
};