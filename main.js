fetch("https://api.currencyfreaks.com/latest?apikey=fb736e515ff8454db2ca794ec6484a9f")
.then ((result) => {
    // console.log(result);
    let MyData = result.json();
    // console.log(MyData);
    return MyData;
}).then((currency) =>{


    let amount = document.querySelector(".amount");
    let egpPrice = document.querySelector(".egp span");
    let sarPrice = document.querySelector(".sar span");
    let currencyEGP = currency.rates["EGP"];
    let currencySAR = currency.rates["SAR"];
    egpPrice.innerHTML = Math.round(amount.innerHTML * currencyEGP);
    sarPrice.innerHTML = Math.round(amount.innerHTML * currencySAR);

    // console.log(currency.rates['EGP']);
    // console.log(currency.rates['SAR']);
});