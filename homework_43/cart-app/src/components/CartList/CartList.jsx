import { useContext } from "react";
import classNames from "classnames";
import { CartContext } from "../../contexts/CartContext/CartContext";
import "./CartList.scss";

export const CartList = ({ basename = "cart-list" }) => {
    const { cart } = useContext(CartContext);

    const isEmpty = cart.length === 0;
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    return (
        <section
            className={classNames(basename, { [`${basename}--empty`]: isEmpty })}
        >
            <h2 className={`${basename}__title`}>Кошик</h2>

            {isEmpty ? (
                <p className={`${basename}__message`}>Кошик порожній</p>
            ) : (
                <ul className={`${basename}__list`}>
                    {cart.map((item) => (
                        <li key={item.cartItemUUID} className={`${basename}__item`}>
                            <span className={`${basename}__name`}>{item.name}</span>
                            <span className={`${basename}__price`}>{item.price} грн</span>
                        </li>
                    ))}
                </ul>
            )}

            <p className={`${basename}__total`}>
                Загальна сума: <strong>{total} грн</strong>
            </p>
        </section>
    );
};