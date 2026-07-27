export const calculateDiscountPrice = (price, discount) => {
  if (!price) return 0;

  const discountAmount = (price * discount) / 100;

  return Number((price - discountAmount).toFixed(2));
};

export const calculateDiscountAmount = (price, discount) => {
  if (!price) return 0;

  return Number(((price * discount) / 100).toFixed(2));
};

export const calculateCartTotal = (items) => {
  if (!items || items.length === 0) {
    return {
      subtotal: 0,
      discount: 0,
      total: 0,
    };
  }

  let subtotal = 0;

  let discount = 0;

  items.forEach((item) => {
    const price = item.product_id.price;

    const qty = item.quantity;

    const itemDiscount = item.product_id.discount;

    subtotal += price * qty;

    discount += ((price * itemDiscount) / 100) * qty;
  });

  return {
    subtotal: Number(subtotal.toFixed(2)),

    discount: Number(discount.toFixed(2)),

    total: Number((subtotal - discount).toFixed(2)),
  };
};
