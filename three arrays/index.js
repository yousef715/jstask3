let phones = ["iphone x", "iphone 13", "iphone 16", "iphone 15"];
let prices = [200, 300, 350, 400];
let qty = [20, 25, 50, 30];
function showphones() {
  console.clear();
  console.table(phones);
  console.table(prices);
  console.table(qty);
}

function addnewphone() {
  let addphone = prompt("enter new phone name");
  phones.push(addphone);
  let addprice = +prompt("enter new phone price");
  prices.push(addprice);
  let addqty = +prompt("enter new phone qty");
  qty.push(addqty);
  showphones();
}
function updatenphone() {
  let updatephone = +prompt("enter index phone you want to update");
  let newphone = prompt("enter new phone name");
  phones[updatephone] = newphone;
  let newprice = +prompt("enter new phone price");
  prices[updatephone] = newprice;
  let newqty = +prompt("enter new phone qty");
  qty[updatephone] = newqty;
  showphones();
}

function deletephone() {
  let indexdeletephone = +prompt("enter index phone you want to delete");
  phones.splice(indexdeletephone, 1);
  prices.splice(indexdeletephone, 1);
  qty.splice(indexdeletephone, 1);
  showphones();
}
