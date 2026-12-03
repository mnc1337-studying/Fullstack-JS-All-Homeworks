import { useContext } from "react";
import classNames from "classnames";
import { CartContext } from "../../contexts/CartContext/CartContext";
import "./CartCounter.scss";

export const CartCounter = ({ basename = "cart-counter" }) => {
    const { cart } = useContext(CartContext);

    return (
        <p
            className={classNames(basename, {
                [`${basename}--empty`]: cart.length === 0,
            })}
        >
            Товарів у кошику:
            <span className={`${basename}__count`}>{cart.length}</span>
        </p>
    );
};