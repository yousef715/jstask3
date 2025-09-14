function checkout() {
  let subtotal = 0;
  let shipping = 60;
  let itemprice = prompt("Enter item price");
  let quantity = prompt("Enter quantity");
  subtotal = itemprice * quantity;
  console.log("item price: " + itemprice + " quantity: " + quantity);
  if (subtotal < 1000) {
    subtotal = subtotal + shipping;
  }
  let havediscount = confirm("do you have a coupon discount?");
  if (havediscount == true) {
    let discountamount = prompt("Enter discount amount");
    discountvalue = (discountamount / 100) * subtotal;
    subtotal = subtotal - discountvalue;
    console.log("discount value: " + discountvalue);
  }
  let vatvalue = (14 / 100) * subtotal;
  console.log("vat value: " + vatvalue);
  subtotal = subtotal + vatvalue;
  console.log("total: " + subtotal);
}
