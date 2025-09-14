

function bill(){
    billprice=0;
    let numperkwh=prompt("enter the number of kwh used");
    if(numperkwh<=100){
        billprice=0.75*numperkwh;
    }
    else if(numperkwh>100){
        let extra=numperkwh-100;
        billprice=(0.75*100)+(1.2*extra);
       
    }
    console.log("the bill before vat is "+billprice);
    let optionalservice=confirm("do you want optional service");
  if(optionalservice==true){

    billprice+=5;
  }
    console.log("the bill after optional service is "+billprice);
  let vatvalue=(14/100)*billprice;
  console.log("the vat value is "+vatvalue);
    billprice+=vatvalue;
    console.log("the total bill is "+billprice);
}