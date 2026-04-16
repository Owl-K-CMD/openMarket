const calculateDiscountedPrice = (commodity) => {
  const { unitPrice, discount } = commodity;

  if (!discount || !discount.value) return unitPrice;

  // check expiration
  if (discount.validUntil && new Date() > new Date(discount.validUntil)) {
    return unitPrice;
  }

  if (discount.type === 'percentage') {
    return unitPrice - (unitPrice * discount.value) / 100;
  }

  if (discount.type === 'fixed') {
    return Math.max(0, unitPrice - discount.value);
  }

  return unitPrice;
};

module.exports = { calculateDiscountedPrice };