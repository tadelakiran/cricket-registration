const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx9FCPtZtiK2NhyMm7P694QXdrdQJZiu3xhr3XdDS-keZ8JgpfnCllMfNqmgBMLC_CUcg/exec";

const tableBody = document.getElementById("playersTableBody");
const noDataMsg = document.getElementById("noDataMsg");
const searchInput = document.getElementById("searchInput");
const searchTxn = document.getElementById("searchTxn");
const filterRole = document.getElementById("filterRole");
const filterBatting = document.getElementById("filterBatting");
const filterPayment = document.getElementById("filterPayment");
const resetBtn = document.getElementById("resetFilters");
const exportBtn = document.getElementById("exportCsv");

let allPlayers = [];

async function loadPlayers() {
    noDataMsg.textContent = "Loading players...";
    noDataMsg.style.display = "block";
    tableBody.innerHTML = "";

    try {
        const res = await fetch(SCRIPT_URL);
        allPlayers = await res.json();
        noDataMsg.textContent = "No players found matching your filters.";
        renderTable();
    } catch (error) {
        noDataMsg.textContent = "Failed to load players. Please refresh the page.";
        console.error(error);
    }
}

function updateStats(filteredList) {
    document.getElementById("totalPlayers").textContent = allPlayers.length;
    document.getElementById("onlineCount").textContent = allPlayers.filter(
        p => p.payment === "Online Payment"
    ).length;
    document.getElementById("offlineCount").textContent = allPlayers.filter(
        p => p.payment === "Offline Payment"
    ).length;
    document.getElementById("filteredCount").textContent = filteredList.length;
}

function getFilteredPlayers() {
    const query = searchInput.value.trim().toLowerCase();
    const txnQuery = searchTxn.value.trim().toLowerCase();
    const role = filterRole.value;
    const batting = filterBatting.value;
    const payment = filterPayment.value;

    return allPlayers.filter(p => {
        const nameStr = String(p.name || "").toLowerCase();
        const mobileStr = String(p.mobile || "");
        const whatsappStr = String(p.whatsapp || "");
        const txnStr = String(p.transaction || "").toLowerCase();

        const matchesSearch =
            nameStr.includes(query) ||
            mobileStr.includes(query) ||
            whatsappStr.includes(query);
        const matchesTxn = !txnQuery || txnStr.includes(txnQuery);
        const matchesRole = !role || p.role === role;
        const matchesBatting = !batting || p.batting === batting;
        const matchesPayment = !payment || p.payment === payment;

        return matchesSearch && matchesTxn && matchesRole && matchesBatting && matchesPayment;
    });
}

function renderTable() {
    const filtered = getFilteredPlayers();
    updateStats(filtered);

    tableBody.innerHTML = "";

    if (filtered.length === 0) {
        noDataMsg.style.display = "block";
        return;
    }

    noDataMsg.style.display = "none";

    filtered.forEach((player, index) => {
        const badgeClass =
            player.payment === "Online Payment" ? "badge-online" : "badge-offline";

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>${player.name}</strong></td>
            <td>${player.age}</td>
            <td>${player.mobile}</td>
            <td>${player.whatsapp}</td>
            <td>${player.role}</td>
            <td>${player.batting}</td>
            <td>${player.bowling}</td>
            <td><span class="badge ${badgeClass}">${player.payment}</span></td>
            <td>${player.transaction}</td>
            <td>${player.registeredAt}</td>
            <td>
                <button class="btn-delete" onclick="deletePlayer('${player.id}')">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

async function deletePlayer(id) {
    if (!confirm("Are you sure you want to remove this player?")) return;

    try {
        await fetch(SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain" },
            body: JSON.stringify({ action: "delete", id })
        });
        allPlayers = allPlayers.filter(p => String(p.id) !== String(id));
        renderTable();
    } catch (error) {
        alert("Could not delete player. Try again.");
        console.error(error);
    }
}

function exportToCsv() {
    const filtered = getFilteredPlayers();
    if (filtered.length === 0) {
        alert("No players to export.");
        return;
    }

    const headers = [
        "Name", "Age", "Mobile", "WhatsApp", "Role",
        "Batting Style", "Bowling Style", "Payment Method",
        "Transaction ID", "Registered At"
    ];

    const rows = filtered.map(p => [
        `"${p.name}"`,
        p.age,
        p.mobile,
        p.whatsapp,
        `"${p.role}"`,
        `"${p.batting}"`,
        `"${p.bowling}"`,
        `"${p.payment}"`,
        `"${p.transaction}"`,
        `"${p.registeredAt}"`
    ]);

    const csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "TSPL_Season3_Players.csv";
    link.click();
    URL.revokeObjectURL(url);
}

searchInput.addEventListener("input", renderTable);
searchTxn.addEventListener("input", renderTable);
filterRole.addEventListener("change", renderTable);
filterBatting.addEventListener("change", renderTable);
filterPayment.addEventListener("change", renderTable);

resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchTxn.value = "";
    filterRole.value = "";
    filterBatting.value = "";
    filterPayment.value = "";
    renderTable();
});

exportBtn.addEventListener("click", exportToCsv);

// Initial load from Google Sheets
loadPlayers();