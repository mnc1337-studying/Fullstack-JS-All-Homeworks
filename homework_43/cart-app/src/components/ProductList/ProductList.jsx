import { useContext } from "react";
import classNames from "classnames";
import { CartContext } from "../../contexts/CartContext/CartContext";
import "./ProductList.scss";

const products = [
  { id: 1, name: "Ноутбук", price: 25000 },
  { id: 2, name: "Миша", price: 500 },
  { id: 3, name: "Клавіатура", price: 1200 },
];

export const ProductList = ({ basename = "products" }) => {
  const { cart, addToCart } = useContext(CartContext);

  return (
    <section className={basename}>
      <h2 className={`${basename}__title`}>Товари</h2>
      <ul className={`${basename}__list`}>
        {products.map((product) => {
          const inCart = cart.some((item) => item.id === product.id);

          return (
            <li key={product.id} className={`${basename}__item`}>
              <span className={`${basename}__name`}>{product.name}</span>
              <span className={`${basename}__price`}>{product.price} грн</span>
              <button
                className={classNames(`${basename}__button`, {
                  [`${basename}__button--added`]: inCart,
                })}
                onClick={() => addToCart(product)}
              >
                {inCart ? "Додати ще" : "Додати в кошик"}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};