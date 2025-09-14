function taxifare() {
  let taxifare = 20;
  let promo = "save10";
  let numperkm = prompt("enter numper of kilo meters");
  taxifare = 20 + numperkm * 6.5;
  console.log(
    "numper of kilo meters" + numperkm + "price of it" + (taxifare - 20)
  );
  let isnight = confirm("is it night?");
  if(isnight==true){
   
   nightprice=(10/100)*taxifare
   console.log("the value of night sucharge= "+nightprice);
   taxifare+=nightprice
  console.log("the value after night sucharge= "+taxifare);
  }
  let promocode =prompt("enter the promo code if it exist")
  if(promocode==promo){
    discount=(10/100)*taxifare;
     console.log("the value of discount= "+discount);
    taxifare-=discount;
    console.log("the value after discount= "+taxifare);
  }
  let vatvalue=(14/100)*taxifare
  taxifare+=vatvalue
   console.log("the value of vat= "+vatvalue);
   console.log("the final price of taxi fare= "+taxifare);

}
