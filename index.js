// 1. Select DOM elements
const currencyOne = document.getElementById('currency-one');
const amountOne = document.getElementById('amount-one');
const currencyTwo = document.getElementById('currency-two');
const amountTwo = document.getElementById('amount-two');
const rateEl = document.getElementById('rate');

// 2. Fetch exchange rates and update the DOM
function calculate() {
    const currency_one = currencyOne.value;
    const currency_two = currencyTwo.value;

    fetch(`https://api.exchangerate-api.com/v4/latest/${currency_one}`)
        .then(res => res.json())
        .then(data => {
            // Get the rate for the second currency
            const rate = data.rates[currency_two];

            // Update the 'Exchange Rate' text
            rateEl.innerText = `1 ${currency_one} = ${rate} ${currency_two}`;

            // Calculate and update the second amount
            // (toFixed(2) keeps it to 2 decimal places)
            amountTwo.value = (amountOne.value * rate).toFixed(2);
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            rateEl.innerText = "Error fetching rates";
        });
}

// 3. Add Event Listeners
// Run calculate() whenever currency is changed or amount is typed
currencyOne.addEventListener('change', calculate);
amountOne.addEventListener('input', calculate);
currencyTwo.addEventListener('change', calculate);
amountTwo.addEventListener('input', calculate);

// 4. Run immediately on load
calculate();