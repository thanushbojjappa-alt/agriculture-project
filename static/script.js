
// SAMPLE MARKET DATA
// Replace these values with verified market API data later.

const marketPrices = [
    { crop: "Tomato", market: "Anantapur", min: 1200, max: 2200, modal: 1800 },
    { crop: "Groundnut", market: "Anantapur", min: 5000, max: 6500, modal: 5800 },
    { crop: "Rice", market: "Kurnool", min: 2200, max: 2800, modal: 2500 },
    { crop: "Onion", market: "Guntur", min: 1800, max: 3000, modal: 2500 },
    { crop: "Chilli", market: "Guntur", min: 7000, max: 12000, modal: 9500 },
    { crop: "Potato", market: "Hindupur", min: 1500, max: 2500, modal: 2000 },
    { crop: "Tomato", market: "Kurnool", min: 1300, max: 2400, modal: 1900 },
    { crop: "Groundnut", market: "Hindupur", min: 5100, max: 6700, modal: 6000 }
];

const tableBody = document.getElementById("priceTableBody");
const searchInput = document.getElementById("searchInput");
const marketFilter = document.getElementById("marketFilter");

function displayPrices(data) {

    if (!tableBody) return;

    tableBody.innerHTML = "";

    if (data.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="5">No matching market prices found.</td>
            </tr>
        `;
        return;
    }

    data.forEach(item => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td><strong>${item.crop}</strong></td>
            <td>${item.market}</td>
            <td>₹${item.min.toLocaleString("en-IN")}</td>
            <td>₹${item.max.toLocaleString("en-IN")}</td>
            <td class="price">₹${item.modal.toLocaleString("en-IN")}</td>
        `;

        tableBody.appendChild(row);
    });
}

function filterPrices() {

    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedMarket = marketFilter.value;

    const filteredData = marketPrices.filter(item => {

        const matchesCrop =
            item.crop.toLowerCase().includes(searchValue);

        const matchesMarket =
            selectedMarket === "all" ||
            item.market === selectedMarket;

        return matchesCrop && matchesMarket;
    });

    displayPrices(filteredData);
}

// Search and filter events

if (searchInput && marketFilter) {

    searchInput.addEventListener("input", filterPrices);

    marketFilter.addEventListener("change", filterPrices);

    const commodityCount = document.getElementById("commodityCount");

    if (commodityCount) {
        commodityCount.textContent =
            new Set(marketPrices.map(item => item.crop)).size;
    }

    displayPrices(marketPrices);
}

// DEMO LOGIN

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const username =
            document.getElementById("username").value.trim();

        const password =
            document.getElementById("password").value;

        const role =
            document.getElementById("role").value;

        const message =
            document.getElementById("loginMessage");

        if (!username || !password) {
            message.textContent = "Please fill all fields.";
            message.style.color = "red";
            return;
        }

        message.textContent =
            "Demo login successful! Welcome " + role + ".";

        message.style.color = "green";

        // This is only a frontend demonstration.
        // Real authentication must be implemented using Flask.
    });
}