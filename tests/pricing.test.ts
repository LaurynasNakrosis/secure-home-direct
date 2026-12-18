import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  addOne,
  calcPrices,
  priceOrderItems,
  removeOne,
  round2,
} from "../lib/pricing.ts";
import type { OrderItem } from "../lib/models/OrderModel";

const gpu = { name: "RTX 4070", slug: "rtx-4070", qty: 1, image: "", price: 549.99 } as OrderItem;
const ram = { name: "32GB DDR5", slug: "ddr5-32", qty: 1, image: "", price: 89.5 } as OrderItem;

describe("round2", () => {
  it("rounds to two decimal places without floating point drift", () => {
    assert.equal(round2(1.005), 1.01);
    assert.equal(round2(0.1 + 0.2), 0.3);
  });
});

describe("calcPrices", () => {
  it("charges shipping on orders of £100 or less", () => {
    const p = calcPrices([{ price: 40, qty: 2 }]);
    assert.deepEqual(p, { itemsPrice: 80, shippingPrice: 10, taxPrice: 12, totalPrice: 102 });
  });

  it("gives free shipping over £100", () => {
    assert.equal(calcPrices([{ price: 100.01, qty: 1 }]).shippingPrice, 0);
    assert.equal(calcPrices([{ price: 100, qty: 1 }]).shippingPrice, 10);
  });

  it("returns all zeros for an empty cart", () => {
    assert.deepEqual(calcPrices([]), { itemsPrice: 0, shippingPrice: 0, taxPrice: 0, totalPrice: 0 });
  });

  it("adds tax at 15% and rounds every figure", () => {
    const p = calcPrices([{ price: 549.99, qty: 1 }, { price: 89.5, qty: 3 }]);
    assert.equal(p.itemsPrice, 818.49);
    assert.equal(p.taxPrice, 122.77);
    assert.equal(p.totalPrice, 941.26);
  });
});

describe("cart quantity changes", () => {
  it("adds a new product with quantity 1", () => {
    assert.deepEqual(addOne([], { ...gpu, qty: 5 }), [{ ...gpu, qty: 1 }]);
  });

  it("increases the quantity of a product already in the cart", () => {
    const cart = addOne(addOne([], gpu), gpu);
    assert.equal(cart.length, 1);
    assert.equal(cart[0].qty, 2);
  });

  it("removes the line when the quantity drops to zero", () => {
    assert.deepEqual(removeOne([gpu, ram], gpu), [ram]);
  });

  it("leaves the cart unchanged when removing a product that is not in it", () => {
    const cart = [ram];
    assert.equal(removeOne(cart, gpu), cart);
  });
});

describe("priceOrderItems (server side)", () => {
  const db = [
    { _id: { toString: () => "a1" }, price: 549.99 },
    { _id: { toString: () => "b2" }, price: 89.5 },
  ];

  it("uses each product's own database price, not the first product's", () => {
    const items = priceOrderItems(
      [{ _id: "b2", qty: 1 }, { _id: "a1", qty: 1 }],
      db
    );
    assert.equal(items[0].price, 89.5);
    assert.equal(items[1].price, 549.99);
  });

  it("ignores a price sent by the browser", () => {
    const [item] = priceOrderItems([{ _id: "a1", qty: 1, price: 0.01 }], db);
    assert.equal(item.price, 549.99);
  });

  it("rejects products that no longer exist", () => {
    assert.throws(() => priceOrderItems([{ _id: "zz", qty: 1 }], db), /not found/);
  });

  it("rejects zero, negative and fractional quantities", () => {
    for (const qty of [0, -2, 1.5]) {
      assert.throws(() => priceOrderItems([{ _id: "a1", qty }], db), /Invalid quantity/);
    }
  });

  it("rejects an empty order", () => {
    assert.throws(() => priceOrderItems([], db), /no items/);
  });
});
