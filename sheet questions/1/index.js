function coffee() {
  let size = prompt("Enter the size of coffee ('s', 'm', 'l'):");
  let price = 0;
  if (size == "s") {
    price = 45;
    console.log("cup size : s => " + '45 EGP')
  } else if (size == "m") {
    price = 55; 
    console.log("cup size : m => " + '55 EGP')
  } else if (size == "l") {
    price = 65;
    console.log("cup size : l => " + '65 EGP')
  }
  console.log("price of cup of coffe before any extras = " + price);

  let extramilk = confirm("do you want extra milk?");
  let extrasyrup = confirm("do you want extra syrup?");
  let extrashoot = confirm("do you want extra shoot?");
  let isstudent = confirm("are you student?");

  if (extramilk == true) {
    price += 5;
    console.log("for extramilk ="+ "5 egp")
  }
  if (extrasyrup == true) {
    price += 7;
    console.log("for extrasyrup ="+ "7 egp")
  }
  if (extrashoot == true) {
    price += 10;
    console.log("for extrashoot ="+ "10 egp")
  }
  if (isstudent == true) {
    discount = (20 / 100) * price;
    price -= discount;
  }
  console.log("discount = "+discount)
  let vatvalue = (14/100)*price
  price += vatvalue;
  console.log("final = "+price)
}
