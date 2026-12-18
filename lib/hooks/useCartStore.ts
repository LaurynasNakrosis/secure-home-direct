import { create } from "zustand";
import { persist } from "zustand/middleware";
import { addOne, calcPrices, removeOne } from "../pricing";
import { OrderItem, ShippingAddress } from "../models/OrderModel";

type Cart = {
  items: OrderItem[];
  itemsPrice: number;
  taxPrice: number;
  shippingPrice: number;
  totalPrice: number;
  paymentMethod: string;
  shippingAddress: ShippingAddress;
};

const initialState: Cart = {
  items: [],
  itemsPrice: 0,
  taxPrice: 0,
  shippingPrice: 0,
  totalPrice: 0,
  paymentMethod: "PayPal",
  shippingAddress: {
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  },
};

export const cartStore = create<Cart>()(
  persist(() => initialState, {
    name: "cartStore",
  })
);

export default function useCartService() {
  const {
    items,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    paymentMethod,
    shippingAddress,
  } = cartStore();

  return {
    items,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    paymentMethod,
    shippingAddress,
    increase: (item: OrderItem) => {
      const updatedCartItems = addOne(items, item);
      cartStore.setState({ items: updatedCartItems, ...calcPrices(updatedCartItems) });
    },
    decrease: (item: OrderItem) => {
      const updatedCartItems = removeOne(items, item);
      cartStore.setState({ items: updatedCartItems, ...calcPrices(updatedCartItems) });
    },
    saveShippingAddrress: (shippingAddress: ShippingAddress) => {
      cartStore.setState({
        shippingAddress,
      });
    },
    savePaymentMethod: (paymentMethod: string) => {
      cartStore.setState({
        paymentMethod,
      });
    },
    clear: () => {
      // Reset the totals too, otherwise an emptied cart still shows the old prices
      cartStore.setState({ items: [], ...calcPrices([]) });
    },
    init: () => cartStore.setState(initialState),
  };
}
