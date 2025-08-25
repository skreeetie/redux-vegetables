export type Data = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export type ModalData = Data & {
  count: number;
};
