function RestaurantSplitBill() {
  let totalBill = +prompt("Enter the total bill amount:");
  let numberOfPeople = +prompt("Enter the number of people to split the bill:");
  let servicecharge = totalBill * (12 / 100);
  totalBill += servicecharge;
  console.log("servicecharge =", + servicecharge);
  let vatvalue = totalBill * (14 / 100);
  totalBill += vatvalue;
  console.log("vatvalue =", + vatvalue);
  let amountPerPerson = totalBill / numberOfPeople;
  console.log("Amount per person =", +amountPerPerson);
}
