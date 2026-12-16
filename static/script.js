
const fallbackData = [
  { crop: "Tomato", market: "Anantapur", min: 1200, max: 1800, modal: 1550 },
  { crop: "Groundnut", market: "Anantapur", min: 5400, max: 6200, modal: 5850 },
  { crop: "Cotton", market: "Kurnool", min: 6500, max: 7100, modal: 6800 },
  { crop: "Red Chilli", market: "Guntur", min: 14000, max: 18500, modal: 16200 },
  { crop: "Tamarind", market: "Hindupur", min: 7000, max: 9500, modal: 8200 },
  { crop: "Onion", market: "Kurnool", min: 1600, max: 2300, modal: 1950 }
];

let marketData = [];

const tableBody = document.getElementById("priceTableBody");
const searchInput = document.getElementById("searchInput");
const marketFilter = document.getElementById("marketFilter");

async function loadPrices() {
  try {
    const response = await fetch("/api/prices");
    if (!response.ok) throw new Error("Backend not running");
    marketData = await response.json();
  } catch (error) {
    marketData = fallbackData;
  }
  renderTable(marketData);
}

function renderTable(data) {
  if (data.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;">No matching records found.</td></tr>`;
    return;
  }

  tableBody.innerHTML = data.map(item => `
    <tr>
      <td><strong>${item.crop}</strong></td>
      <td>${item.market}</td>
      <td>₹${item.min}</td>
      <td>₹${item.max}</td>
      <td><strong>₹${item.modal}</strong></td>
    </tr>
  `).join("");
}

function filterData() {
  const query = searchInput.value.toLowerCase();
  const selectedMarket = marketFilter.value;

  const filtered = marketData.filter(item => {
    const matchesCrop = item.crop.toLowerCase().includes(query);
    const matchesMarket = selectedMarket === "all" || item.market === selectedMarket;
    return matchesCrop && matchesMarket;
  });

  renderTable(filtered);
}

searchInput.addEventListener("input", filterData);
marketFilter.addEventListener("change", filterData);

loadPrices();