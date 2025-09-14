function calcmembership() {
  let monthprice = 350;
  let personaltrainingprice = 200;
  let totalprice = 0;
  let numofmonths = +prompt("Enter number of months");
    totalprice = monthprice * numofmonths;
  let discount = 0;
  if (numofmonths >= 6 && numofmonths < 12) {
    discount =(10/100)* totalprice;
     totalprice = totalprice - discount;
  }
    else if (numofmonths >= 12) {
    discount = (15/100)* totalprice;
     totalprice = totalprice - discount;
    }
    console.log("Total price for " + numofmonths + " months is: " + totalprice + " with a discount of: " + discount);
  let ptprice = 0;
  let personaltraining = confirm("Do you want personal training? yes/no");
    if (personaltraining==true){
        ptprice = personaltrainingprice * numofmonths;//200*number of months
        totalprice = totalprice + ptprice;
        console.log("Total price for personal training is: " + ptprice);
    }
    let vatvalue = (14/100)* totalprice;
    totalprice = totalprice + vatvalue;
    console.log("Total price of vat is: " + vatvalue);
    console.log("Final total price is: " + totalprice); 
}
