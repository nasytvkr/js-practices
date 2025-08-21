let price = prompt("enter your price :");
let discount ;
if (price => 100) {
    discount = price%20;
}
else if (price => 50 ){
    discount = price%10;
}
else {
    discount = price;
}