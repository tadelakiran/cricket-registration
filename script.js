const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx9FCPtZtiK2NhyMm7P694QXdrdQJZiu3xhr3XdDS-keZ8JgpfnCllMfNqmgBMLC_CUcg/exec";

document.getElementById("registrationForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const submitBtn = document.querySelector(".submit-btn");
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

    submitBtn.disabled = true;
    submitBtn.textContent = "SUBMITTING...";

    try {
        await fetch(SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain" },
            body: JSON.stringify(playerData)
        });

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
        document.getElementById("registrationForm").reset();
    } catch (error) {
        alert("Error submitting registration. Please check your internet connection and try again.");
        console.error(error);
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "REGISTER NOW 🏏";
    }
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