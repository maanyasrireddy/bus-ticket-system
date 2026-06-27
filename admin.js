import { db } from "./firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

window.onload = async function () {

    const table =
        document.getElementById("bookingTable");

    let output = "";

    let revenue = 0;

    let totalBookings = 0;

    const querySnapshot =
        await getDocs(
            collection(db, "bookings")
        );

    querySnapshot.forEach((doc) => {

        const booking = doc.data();

        totalBookings++;

        revenue += parseInt(
            booking.fare.replace("₹", "")
        );

        output += `

        <tr>

            <td>${booking.bookingId}</td>

            <td>${booking.bus}</td>

            <td>${booking.seat}</td>

            <td>${booking.fare}</td>

            <td>${booking.status}</td>

        </tr>

        `;
    });

    table.innerHTML = output;

    document.getElementById(
        "totalBookings"
    ).innerText = totalBookings;

    document.getElementById(
        "totalRevenue"
    ).innerText = "₹" + revenue;
};