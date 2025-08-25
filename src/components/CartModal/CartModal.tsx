import { ModalCard } from "../ModalCard/ModalCard";
import style from "./style.module.scss";
import { useTypedSelector } from "../../hooks/redux";

export const CartModal = () => {
  const cartList = useTypedSelector((state) => state.cart.cartList);
  return (
    <div className={style.modal}>
      {cartList &&
        cartList.map((item) => {
          return (
            <ModalCard
              key={item.id}
              id={item.id}
              name={item.name}
              price={item.price}
              count={item.count}
              image={item.image}
            />
          );
        })}
      {cartList && cartList.length >= 1 ? (
        <div className={style.total}>
          <p className={style.text}>Total</p>
          <p className={style.text}>{`$ ${cartList.reduce(
            (sum, item) => sum + item.price * item.count,
            0
          )}`}</p>
        </div>
      ) : (
        <p className={style.empty}>Cart is empty</p>
      )}
    </div>
  );
};
