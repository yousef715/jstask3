function Rechargemobilebalance() {
  let enteramount = +prompt("Enter amount to recharge:");
  console.log(
    "Your mobile balance has been recharged with amount: " + enteramount
  );
  let serivacefee = (2 / 100) * enteramount;
  enteramount += serivacefee;
  console.log("Service fee is: " + serivacefee);
  let vatvalue = (14 / 100) * enteramount;
    enteramount += vatvalue;
    console.log("VAT value is: " + vatvalue);
console.log("Total amount to be paid: " + enteramount);
}
