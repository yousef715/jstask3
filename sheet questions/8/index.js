function Calculatefuelcost(){
let amountoflitres = +prompt("Enter the amount of litres you want to buy:");
 let priceperlitre = +prompt("Enter the price per litre:");
    let totalcost = amountoflitres * priceperlitre;
 let isitcash = confirm("Are you paying with cash?");   
    if(isitcash==true){
      let discount = totalcost * (5/100);
      totalcost = totalcost - discount;
      console.log("the discount price is: " +  discount);
    }
    let vatvalue = totalcost * (14/100);
    totalcost = totalcost + vatvalue; 
    console.log("the vat value is: " + vatvalue);
    console.log("the total cost is: " + totalcost);
}
