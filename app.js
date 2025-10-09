const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg  = document.querySelector(".msg")


const updateExchangeRate = async () => { 
    let amount = document.querySelector(".amount input"); // getting the amount input box
    let amtVal = amount.value; // getting the value of the amount input box which is entered by the user

    // If the user does not enter any value or enters a value less than 1 then put 1 as default value
    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = 1;
    }

    // URL to fetch exchange rate and converting the currency
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL); 
    let data = await response.json(); // getting the data of response in json format

    // Accessing the exchange rate of the selected currency from data fetched
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

    // Calculating the final amount
    let finalAmt = amtVal * rate;
    msg.innerHTML = `${amtVal} ${fromCurr.value} = ${finalAmt} ${toCurr.value}`; 
}

// Looping through both dropdowns and adding country code as options
for (let select of dropdowns) {  
    for (currCode in countryList) { 
        let newOption = document.createElement("option"); 
        newOption.innerText = currCode; 
        newOption.value = currCode;
        if(select.name === "from" && currCode === "USD") {
            newOption.selected = "selected";
        } else if(select.name === "to" && currCode === "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    // update the flag when a different currency is selected
    select.addEventListener("change", (evt) => { 
        updateFlag(evt.target); // passing the select element to updateFlag function - where the event occurred
});
} 

// Function to update flag based on the selected currency code
const updateFlag = (element) => { 
    let currCode = element.value; // getting the selected currency code 
    let countryCode = countryList[currCode]; // getting the country code for the selected currency code from countryList object
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`; // constructing the new img url 
    let img = element.parentElement.querySelector("img"); // getting the img element of the particular dropdown
    img.src = newSrc; 
}

btn.addEventListener("click", (evt) => {
    evt.preventDefault();  // Preventing form from submitting & we run our own functionality
    updateExchangeRate(); 
});

// Calling the updateExchangeRate function when the window loads
window.addEventListener("load", () => { 
    updateExchangeRate(); 
})

