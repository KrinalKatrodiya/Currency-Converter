# 💱 Currency Converter Web App

A sleek and simple **Currency Converter** built with **HTML, CSS, and JavaScript**.  
It uses a free live API to fetch the latest exchange rates, allowing you to instantly convert between different currencies with real-time flag updates and dynamic rates.

---

## 🌟 Features

- Real-time exchange rates using the [Currency API](https://github.com/fawazahmed0/currency-api)  
- Automatic flag updates based on selected countries  
- Instant two-way currency conversion (From → To)  
- Default values set for convenience (USD → INR)  
- Clean, responsive, and modern UI

---

## 🧠 How It Works  

1. The app fetches the **latest currency data** from the CDN API:  
https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies 
2. When a user selects currencies (e.g., USD → EUR) and enters an amount,  
it retrieves the correct exchange rate dynamically.
3. The amount is multiplied by the rate and displayed instantly:
{amount} {fromCurrency} = {convertedAmount} {toCurrency}

4. Flags are updated automatically when you switch currencies.

---

## 👨🏻‍💻 Usage

1. Open the app in your browser.  
2. Select your **From** and **To** currencies.  
3. Enter an amount and click **Convert**.  
4. The exchange rate and converted value appear instantly!

---

## 🧰 Technologies Used

- **HTML5** – For structure and layout  
- **CSS3** – For responsive design and styling  
- **JavaScript (ES6)** – For API handling, logic, and interactivity  
- **[FlagsAPI](https://flagsapi.com)** – For displaying country flags  
- **[Currency API](https://github.com/fawazahmed0/currency-api)** – For live exchange data

---

## 🌐 Live Demo

👉 [Try It Here](https://github.com/KrinalKatrodiya/Currency-Converter)  


