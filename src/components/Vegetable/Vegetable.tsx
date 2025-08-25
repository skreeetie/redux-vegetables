import { ActionIcon, Button } from "@mantine/core";
import style from "./style.module.scss";
import Add from "../../assets/add.svg?react";
import Subtract from "../../assets/subtract.svg?react";
import Cart from "../../assets/greencart.svg?react";
import { useAmount } from "../../hooks/useAmount";
import { useTypedDispatch, useTypedSelector } from "../../hooks/redux";
import { addToCart, editCart } from "../../reducers/CartSlice";

interface VegetableProps {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const Vegetable = ({ id, name, price, image }: VegetableProps) => {
  const [amount, setAmount] = useAmount(1);
  const cartList = useTypedSelector((state) => state.cart.cartList);
  const dispatch = useTypedDispatch();
  return (
    <div key={id} className={style.card}>
      <img src={image} width={276} height={276} alt={name} />
      <div className={style.info}>
        <div className={style.name}>
          <p className={style.title}>{name.slice(0, name.indexOf("-") - 1)}</p>
          <p className={style.weight}>{name.slice(name.indexOf("-") + 2)}</p>
        </div>
        <div className={style.amount}>
          <ActionIcon
            variant="filled"
            aria-label="Subtract"
            data-testid="subtract"
            size={30}
            color="#dee2e6"
            onClick={() => setAmount(Number(amount) - 1)}
          >
            <Subtract width={12} height={12} />
          </ActionIcon>
          <input
            type="number"
            value={`${amount}`}
            className={style.input}
            onChange={(e) => setAmount(e.target.value)}
          />
          <ActionIcon
            variant="filled"
            aria-label="Add"
            data-testid="add"
            size={30}
            color="#dee2e6"
            onClick={() => setAmount(Number(amount) + 1)}
          >
            <Add width={12} height={12} />
          </ActionIcon>
        </div>
      </div>
      <div className={style.bottom}>
        <p className={style.price}>{`$ ${price * Number(amount)}`}</p>
        <Button
          variant="filled"
          color="#e7faeb"
          rightSection={<Cart width={20} height={20} />}
          radius="md"
          classNames={{
            root: style.root,
          }}
          className={style.button}
          onClick={() => {
            if (!cartList.find((item) => item.id === id)) {
              dispatch(
                addToCart({
                  id,
                  name,
                  count: Number(amount),
                  price,
                  image,
                })
              );
            } else {
              const count = cartList.find((item) => item.id === id)?.count;
              if (count) {
                dispatch(
                  editCart({
                    id,
                    name,
                    count: Number(amount) + count,
                    price,
                    image,
                  })
                );
              }
            }
          }}
        >
          Add to cart
        </Button>
      </div>
    </div>
  );
};
