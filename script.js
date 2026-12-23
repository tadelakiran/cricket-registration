document.getElementById("registrationForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("playerName").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const age = Number(document.getElementById("age").value);
    const whatsapp = document.getElementById("whatsapp").value.trim();
    const role = document.getElementById("role").value;
    const batting = document.getElementById("batting").value;
    const bowling = document.getElementById("bowling").value;
    const payment = document.getElementById("paymentMethod").value;
    const transaction = document.getElementById("transaction").value.trim();

    if (!/^[0-9]{10}$/.test(mobile) || !/^[0-9]{10}$/.test(whatsapp)) {
        alert("Please enter valid 10-digit mobile numbers.");
        return;
    }

    if (age < 10 || age > 100) {
        alert("Please enter a valid age.");
        return;
    }

    if (payment === "Online Payment" && !transaction) {
        alert("Please enter your online payment transaction ID.");
        return;
    }

    // Create a player object
    const playerData = {
        id: Date.now(),
        name,
        mobile,
        age,
        whatsapp,
        role,
        batting,
        bowling,
        payment,
        transaction: transaction || "N/A",
        registeredAt: new Date().toLocaleString()
    };

    // Save to localStorage
    const players = JSON.parse(localStorage.getItem("tspl_players")) || [];
    players.push(playerData);
    localStorage.setItem("tspl_players", JSON.stringify(players));

    // Show custom success modal
    const modal = document.getElementById("successModal");
    const modalDetails = document.getElementById("modalDetails");

    modalDetails.innerHTML = `
        <div><span>Player:</span> ${name}</div>
        <div><span>Mobile:</span> ${mobile}</div>
        <div><span>Role:</span> ${role}</div>
        <div><span>Batting / Bowling:</span> ${batting} / ${bowling}</div>
        <div><span>Payment:</span> ${payment}</div>
        <div><span>Transaction ID:</span> ${transaction || "N/A"}</div>
    `;

    modal.classList.add("show");

    // Clear the form after submission
    document.getElementById("registrationForm").reset();
});

// Close modal when clicking "DONE" or outside the box
const successModal = document.getElementById("successModal");
document.getElementById("closeModalBtn").addEventListener("click", function () {
    successModal.classList.remove("show");
});

successModal.addEventListener("click", function (e) {
    if (e.target === successModal) {
        successModal.classList.remove("show");
    }
});