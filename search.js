const buses = [

{
from: "Hyderabad",
to: "Vijayawada",
name: "APSRTC Super Luxury",
time: "08:00 AM",
fare: "₹500"
},

{
from: "Hyderabad",
to: "Vijayawada",
name: "Orange Travels",
time: "09:30 AM",
fare: "₹650"
},

{
from: "Hyderabad",
to: "Vijayawada",
name: "Parivahan Express",
time: "11:00 AM",
fare: "₹700"
},

{
from: "Hyderabad",
to: "Rajahmundry",
name: "SVR Travels",
time: "07:30 AM",
fare: "₹600"
},

{
from: "Hyderabad",
to: "Rajahmundry",
name: "Kaveri Travels",
time: "10:00 AM",
fare: "₹750"
},

{
from: "Vijayawada",
to: "Visakhapatnam",
name: "Morning Star",
time: "06:00 AM",
fare: "₹800"
},

{
from: "Vijayawada",
to: "Visakhapatnam",
name: "Dolphin Travels",
time: "09:00 AM",
fare: "₹850"
},

{
from: "Guntur",
to: "Hyderabad",
name: "Sri Krishna Travels",
time: "08:45 AM",
fare: "₹550"
},

{
from: "Tirupati",
to: "Hyderabad",
name: "Garuda Express",
time: "09:15 PM",
fare: "₹900"
}

];

function searchBus() {

const from =
document.getElementById("from").value.trim();

const to =
document.getElementById("to").value.trim();

const results =
document.getElementById("results");

results.innerHTML = "";

if(from === "" || to === ""){

results.innerHTML = `
<h2 style="text-align:center;color:red;">
Please enter source and destination
</h2>
`;

return;
}

const filtered = buses.filter(bus =>
bus.from.toLowerCase() === from.toLowerCase() &&
bus.to.toLowerCase() === to.toLowerCase()
);

if(filtered.length === 0){

results.innerHTML = `
<h2 style="text-align:center;color:red;">
No buses found for this route
</h2>
`;

return;
}

let output = `<div class="bus-container">`;

filtered.forEach(bus => {

output += `

<div class="bus-card">

<h2>🚌 ${bus.name}</h2>

<p>
<b>Departure:</b> ${bus.time}
</p>

<p>
<b>Fare:</b> ${bus.fare}
</p>

<button
class="book-now-btn"
onclick="bookBus('${bus.name}','${bus.fare}')">
Book Now
</button>

</div>

`;

});

output += `</div>`;

results.innerHTML = output;

}

function bookBus(busName, fare){

localStorage.setItem("selectedBus", busName);
localStorage.setItem("selectedFare", fare);

console.log("Saved Bus:", busName);
console.log("Saved Fare:", fare);

window.location.href = "booking.html";

}