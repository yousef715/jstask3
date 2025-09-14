function Cinemabooking() {
  let Ticketprice = 100;
  let numberoftickets = prompt("Enter number of tickets");
  let totalcost = Ticketprice * numberoftickets;
  console.log(
    "the price of ticket is " +
      Ticketprice +
      " so the total cost is " +
      totalcost
  );
   let want3dglasses = confirm("Do you want 3D glasses?"); 
    if (want3dglasses) {
        let glassesprice = 20;
        let glassescount = prompt("Enter number of glasses");
       let glassescost = glassesprice * glassescount; 
        totalcost = totalcost + glassescost;
        console.log("you added " + glassescount + " glasses that cost " + glassescost);
    }
  let isstudent = confirm("Are you a student?");
  if (isstudent) {
    let discount = totalcost * (15 / 100);
    totalcost = totalcost - discount;
    console.log("you got 15% discount that is " + discount);
  }
 
    let vatvalue = totalcost * (14 / 100);
    totalcost = totalcost + vatvalue;
    console.log("you paid 14% vat that is " + vatvalue);
    console.log("the total cost is " + totalcost);
}
