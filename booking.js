const seats = document.querySelectorAll('.seat:not(.booked)');
const selectedSeatText = document.getElementById('selectedSeat');

let selectedSeat = "";

window.onload = function () {

    const selectedBus = localStorage.getItem("selectedBus");
    const selectedFare = localStorage.getItem("selectedFare");

    document.getElementById("selectedBus").innerHTML =
        "Bus: " + (selectedBus || "Not Selected");

    document.getElementById("selectedFare").innerHTML =
        "Fare: " + (selectedFare || "₹0");
};

seats.forEach(seat => {

    seat.addEventListener('click', () => {

        document.querySelectorAll('.seat.selected')
            .forEach(selected => {
                selected.classList.remove('selected');
            });

        seat.classList.add('selected');

        selectedSeat = seat.innerText;

        selectedSeatText.innerHTML =
            "Selected Seat: " + selectedSeat;

        localStorage.setItem(
            "selectedSeat",
            selectedSeat
        );

    });

});

document.getElementById("bookBtn").addEventListener("click", () => {

    const passengerName =
        document.getElementById("passengerName").value;

    const passengerAge =
        document.getElementById("passengerAge").value;

    const gender =
        document.getElementById("gender").value;

    if (
        passengerName === "" ||
        passengerAge === "" ||
        gender === "" ||
        selectedSeat === ""
    ) {

        alert("Please fill all details and select a seat");
        return;
    }

    localStorage.setItem(
        "passengerName",
        passengerName
    );

    localStorage.setItem(
        "passengerAge",
        passengerAge
    );

    localStorage.setItem(
        "gender",
        gender
    );

    alert("Booking Details Saved");

    window.location.href = "payment.html";

});