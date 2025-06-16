// Namespace Setup
var NX = NX || {};
var NXCRYPTO = NXCRYPTO || {};
NXCRYPTO.DOM = {};
NXCRYPTO.DATA = {};

NX.log = function (data1, data2) {
  if (data1 !== undefined) console.log(data1);
  if (data2 !== undefined) console.log(data2);
};

NX.uniqueID = function () {
  return "xxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    var r = (Math.random() * 16) | 0,
      v = c == "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

// Fetch and render crypto data
NXCRYPTO.DOM.fetchData = function () {
  const status = document.getElementById("statusMessage");
  const table = document.getElementById("cryptoTable");
  const tbody = document.getElementById("cryptoBody");

  status.innerText = "Loading crypto data...";

  fetch(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,dogecoin,solana,cardano"
  )
    .then((res) => res.json())
    .then((data) => {
      NX.log("Crypto API Data:", data);

      tbody.innerHTML = "";
      data.forEach((coin) => {
        const row = document.createElement("tr");
        const changeClass =
          coin.price_change_percentage_24h >= 0 ? "positive" : "negative";

        row.innerHTML = `
              <td data-label="Name">${coin.name}</td>
              <td data-label="Symbol">${coin.symbol.toUpperCase()}</td>
              <td data-label="Price">$${coin.current_price.toFixed(2)}</td>
              <td data-label="24h Change" class="${changeClass}">${coin.price_change_percentage_24h.toFixed(
          2
        )}%</td>
              <td data-label="UUID">${NX.uniqueID()}</td>
            `;
        tbody.appendChild(row);
      });

      status.innerText = "";
      table.style.display = "table";
    })
    .catch((err) => {
      NX.log("Error:", err);
      status.innerText = "Failed to load data. Please refresh.";
      status.className = "error";
    });
};

// Auto-refresh logic (every 30 seconds)
NXCRYPTO.DOM.init = function () {
  NXCRYPTO.DOM.fetchData();
  setInterval(NXCRYPTO.DOM.fetchData, 30000); // 30 seconds
};

window.onload = NXCRYPTO.DOM.init;
