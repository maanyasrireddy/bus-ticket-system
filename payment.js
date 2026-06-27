import { db } from "./firebase.js";

import {
    collection,
    addDoc
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

window.onload = function () {

    const selectedBus =
        localStorage.getItem("selectedBus");

    const selectedSeat =
        localStorage.getItem("selectedSeat");

    const selectedFare =
        localStorage.getItem("selectedFare");

    document.getElementById("busName").innerText =
        selectedBus || "Not Selected";

    document.getElementById("seatNumber").innerText =
        selectedSeat || "Not Selected";

    document.getElementById("fareAmount").innerText =
        selectedFare || "₹0";

    document.getElementById("bookingId").innerText =
        "BUS" + Math.floor(Math.random() * 100000);
};

document
.getElementById("paymentForm")
.addEventListener("submit", async function (e) {

    e.preventDefault();

    const booking = {

        bookingId:
        document.getElementById("bookingId").innerText,

        bus:
        localStorage.getItem("selectedBus"),

        seat:
        localStorage.getItem("selectedSeat"),

        fare:
        localStorage.getItem("selectedFare"),

        status:
        "Confirmed"

    };

    try {

        await addDoc(
            collection(db, "bookings"),
            booking
        );

        document
        .getElementById("ticketBox")
        .style.display = "block";

        alert("Booking Saved Successfully");

    }
    catch (error) {

        alert("Error Saving Booking");

        console.log(error);

    }

});