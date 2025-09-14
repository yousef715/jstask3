function parkingfee() {
  let hoursprice = 5;
  
  let numhours = prompt("Enter numper of hours ");
  subtotal = numhours * hoursprice;
  console.log(" subtotal: " + subtotal );

  let vatvalue = (14 / 100) * subtotal;
  console.log("vat value: " + vatvalue);
  subtotal = subtotal + vatvalue;
  console.log("total: " + subtotal);
}
