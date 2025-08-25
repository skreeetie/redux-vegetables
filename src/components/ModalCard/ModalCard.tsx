import { ActionIcon } from "@mantine/core";
import Subtract from "../../assets/subtract.svg?react";
import Add from "../../assets/add.svg?react";
import style from "./style.module.scss";
import { useAmount } from "../../hooks/useAmount";
import { useEffect } from "react";
import { useTypedDispatch } from "../../hooks/redux";
import { deleteItem, editAmount } from "../../reducers/CartSlice";

interface ModalProps {
  id: number;
  name: string;
  price: number;
  count: number;
  image: string;
}

export const ModalCard = ({ id, name, price, count, image }: ModalProps) => {
  const [amount, setAmount] = useAmount(count);
  const dispatch = useTypedDispatch();
  useEffect(() => {
    setAmount(count);
  }, [count, setAmount]);
  return (
    <div key={id} className={style.item}>
      <div className={style.info}>
        <img
          className={style.image}
          src={image}
          alt={name}
          width={64}
          height={64}
        />
        <div className={style.column}>
          <div className={style.title}>
            <p className={style.name}>{name.slice(0, name.indexOf("-") - 1)}</p>
            <p className={style.weight}>{name.slice(name.indexOf("-") + 2)}</p>
          </div>
          <p className={style.price}>{`$ ${price * Number(amount)}`}</p>
        </div>
      </div>
      <div className={style.amount}>
        <ActionIcon
          variant="filled"
          aria-label="Subtract"
          size={30}
          color="#dee2e6"
          onClick={() => {
            setAmount(Number(amount) - 1);
            if (Number(amount) - 1 < 1) {
              dispatch(deleteItem({ id }));
            }
            dispatch(
              editAmount({
                id,
                count: Number(amount) - 1,
              })
            );
          }}
        >
          <Subtract width={12} height={12} />
        </ActionIcon>
        <input
          type="number"
          value={`${amount}`}
          className={style.input}
          onChange={(e) => {
            setAmount(e.target.value);
            dispatch(
              editAmount({
                id,
                count: Number(e.target.value),
              })
            );
          }}
        />
        <ActionIcon
          variant="filled"
          aria-label="Add"
          size={30}
          color="#dee2e6"
          onClick={() => {
            setAmount(Number(amount) + 1);
            dispatch(
              editAmount({
                id,
                count: Number(amount) + 1,
              })
            );
          }}
        >
          <Add width={12} height={12} />
        </ActionIcon>
      </div>
    </div>
  );
};
