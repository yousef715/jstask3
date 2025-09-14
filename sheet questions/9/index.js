function usd(){
let usdamount =prompt("enter amount of usd");
let usd=48;
console.log("usd price ="+usd )
let usdprice=usd *usdamount;
let commission = (3/100)*usdprice;
console.log("3% commission = "+ commission)
usdprice-=commission;
console.log("final price ="+usdprice)



}