const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const clearBtn = document.getElementById("clearBtn");
const resultDiv = document.getElementById("result");
const messageDiv = document.getElementById("message");

convertBtn.addEventListener("click", convertCurrency);
clearBtn.addEventListener("click", clearData);
amountInput.addEventListener("keyup", clearMessage);
fromCurrency.addEventListener("change", clearMessage);
toCurrency.addEventListener("change", clearMessage);

function convertCurrency() {
  const amount = amountInput.value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (amount === "" || amount <= 0) {
    messageDiv.textContent = "Please enter a valid amount.";
    resultDiv.innerHTML = "";
    return;
  }

  messageDiv.textContent = "";
messageDiv.textContent = "Loading...";
  fetch(`https://open.er-api.com/v6/latest/${from}`)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
messageDiv.textContent = "";
      const rate = data.rates[to];
      const convertedAmount = (amount * rate).toFixed(2);

     resultDiv.innerHTML = `
  <div class="result-box">
    <span>Base Currency</span>
    <strong>${from}</strong>
  </div>

  <div class="result-box">
    <span>Target Currency</span>
    <strong>${to}</strong>
  </div>

  <div class="result-box">
    <span>Exchange Rate</span>
    <strong>${rate}</strong>
  </div>

  <div class="result-box">
    <span>Converted Amount</span>
    <strong>${convertedAmount}</strong>
  </div>

  <div class="result-box">
    <span>Last Updated</span>
    <strong>${data.time_last_update_utc}</strong>
  </div>
`;
    })
    .catch(function() {
      messageDiv.textContent = "Failed to fetch currency data.";
      resultDiv.innerHTML = "";
    });
}

function clearData() {
  amountInput.value = "";
  fromCurrency.selectedIndex = 0;
  toCurrency.selectedIndex = 0;
  resultDiv.innerHTML = "";
  messageDiv.textContent = "";
}

function clearMessage() {
  messageDiv.textContent = "";
}