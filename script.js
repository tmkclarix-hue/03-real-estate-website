function filterProperties(country) {
    const cards = document.querySelectorAll(".property-card");
    const buttons = document.querySelectorAll(".filter-buttons button");

    buttons.forEach(btn => btn.classList.remove("active"));

    event.target.classList.add("active");

    cards.forEach(card => {
        const cardCountry = card.getAttribute("data-country");

        if (country === "all" || cardCountry === country) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}
const mortgageForm = document.getElementById("mortgageForm");

mortgageForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = {
        name: mortgageForm.name.value,
        email: mortgageForm.email.value,
        country: mortgageForm.country.value,
        amount: mortgageForm.amount.value
    };

    fetch("http://localhost:5000/apply-mortgage", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
    })
    .then(res => res.json())
    .then(data => {
        console.log("Server response:", data);
        alert("Mortgage application sent to server!");
        mortgageForm.reset();
    })
    .catch(err => {
        console.error("Error:", err);
    });
});
I