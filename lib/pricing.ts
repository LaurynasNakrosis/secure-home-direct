// Cart and order pricing rules, shared by the browser cart and the orders API
// so the customer always sees the same totals the server charges.
// No framework imports here, so this file can be unit tested on its own.
import type { OrderItem } from "./models/OrderModel";

export const FREE_SHIPPING_OVER = 100;
export const SHIPPING_PRICE = 10;
export const TAX_RATE = 0.15;

export const round2 = (num: number) =>
  Math.round((num + Number.EPSILON) * 100) / 100;

export type Prices = {
  itemsPrice: number;
  shippingPrice: number;
  taxPrice: number;
  totalPrice: number;
};

export function calcPrices(items: Pick<OrderItem, "price" | "qty">[]): Prices {
  const itemsPrice = round2(
    items.reduce((acc, item) => acc + item.price * item.qty, 0)
  );
  // An empty cart has nothing to ship
  const shippingPrice =
    itemsPrice === 0 || itemsPrice > FREE_SHIPPING_OVER ? 0 : SHIPPING_PRICE;
  const taxPrice = round2(TAX_RATE * itemsPrice);
  const totalPrice = round2(itemsPrice + shippingPrice + taxPrice);
  return { itemsPrice, shippingPrice, taxPrice, totalPrice };
}

// Add one of a product to the cart, or bump its quantity if it is already there
export function addOne(items: OrderItem[], item: OrderItem): OrderItem[] {
  const exist = items.find((x) => x.slug === item.slug);
  return exist
    ? items.map((x) => (x.slug === item.slug ? { ...x, qty: x.qty + 1 } : x))
    : [...items, { ...item, qty: 1 }];
}

// Take one away; the line disappears when its quantity reaches zero
export function removeOne(items: OrderItem[], item: OrderItem): OrderItem[] {
  const exist = items.find((x) => x.slug === item.slug);
  if (!exist) return items;
  return exist.qty <= 1
    ? items.filter((x) => x.slug !== item.slug)
    : items.map((x) => (x.slug === item.slug ? { ...x, qty: x.qty - 1 } : x));
}

type PayloadItem = { _id: string; qty: number; [key: string]: unknown };
type DbProduct = { _id: { toString(): string }; price: number };

// Replace the prices the browser sent with the real prices from the database,
// so a customer can't change what they pay by editing the request.
// Throws if a product no longer exists or a quantity is not a positive whole number.
export function priceOrderItems(items: PayloadItem[], dbProducts: DbProduct[]) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Order has no items");
  }
  return items.map((item) => {
    const product = dbProducts.find(
      (p) => p._id.toString() === String(item._id)
    );
    if (!product) throw new Error(`Product ${item._id} not found`);
    if (!Number.isInteger(item.qty) || item.qty < 1) {
      throw new Error(`Invalid quantity for product ${item._id}`);
    }
    return { ...item, product: item._id, price: product.price, _id: undefined };
  });
}
