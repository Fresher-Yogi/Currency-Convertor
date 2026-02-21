// Currency Convertor API = https://api.frankfurter.app/latest?from=USD&to=INR

let BaseURL = "https://api.frankfurter.app/latest?from="
let dropdowns = document.querySelectorAll(".dropdown select")
let img1 = document.querySelector("#img1");
let img2 = document.querySelector("#img2");

let currencycode1;
let currencycode2;


for (let select of dropdowns) {
   for (let currencycode in countryList) {
      let newOption = document.createElement("option");
      newOption.innerText = currencycode;
      newOption.value = currencycode;

      if (select.name === "from" && currencycode === "CHF"){
         newOption.selected = "selected";
      }
      else if(select.name === 'to' && currencycode === 'INR'){
         newOption.selected = "selected";
      }
      select.append(newOption);
   }

   select.addEventListener('change',(evt)=>{
      if(evt.target.name === 'from'){
         updateFlag1(evt.target);
      }
      else{
         updateFlag2(evt.target);
      }
   });
}


const updateFlag1 = (ele)=>{
   currencycode1 = ele.value;
   console.log(currencycode1);
   let countrycode = countryList[currencycode1];  // IN, JP, US
   let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
   img1.src = newsrc;
}

const updateFlag2 = (ele)=>{
    currencycode2 = ele.value;
   console.log(currencycode2);
   let countrycode = countryList[currencycode2];  // IN, JP, US
   let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
   img2.src = newsrc;
}

// Currency Convertor API = https://api.frankfurter.app/latest?from=USD&to=INR


let amount = document.querySelector('input');
console.log(amount);

let btn = document.querySelector("button");
let Rate = document.querySelector('#Rate')
console.log(Rate);

btn.addEventListener("click", async(evt)=>{
   evt.preventDefault();

   let amtval;
   if(amount.value < 1){
     amount.value = 1;
   }

   amtval = parseInt(amount.value);
   console.log(amtval);
   let fromcurrency = document.querySelector("select[name = 'from']").value;
   let tocurrency = document.querySelector("select[name='to']").value;
   let URL = `${BaseURL}${fromcurrency.toLowerCase()}&to=${tocurrency.toLowerCase()}`;
   console.log(URL);

   let responce = await fetch(URL);
   // console.log(responce);
   let data = await responce.json()
   // console.log(data);
   let currentRate = data.rates[tocurrency];
   // console.log(typeof(currentRate));

   let Totalamount = (amtval*currentRate).toFixed(2);
   console.log(typeof(Totalamount));
   // console.log(Totalamount);

   Rate.innerText = `${amtval} ${fromcurrency} = ${Totalamount} ${tocurrency}`

})


