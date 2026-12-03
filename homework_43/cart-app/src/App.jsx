import { CartProvider } from "./contexts/CartContext/CartProvider";
import { ProductList } from "./components/ProductList/ProductList";
import { CartCounter } from "./components/CartCounter/CartCounter";
import { CartList } from "./components/CartList/CartList";
import "./App.scss";

const App = ({ basename = "app" }) => {
  return (
    <CartProvider>
      <div className={basename}>
        <h1 className={`${basename}__title`}>Магазин</h1>
        <ProductList />
        <CartCounter />
        <CartList />
      </div>
    </CartProvider>
  );
};

export default App;