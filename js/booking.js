
const trip = JSON.parse(
    localStorage.getItem("travelGoTrip")
);

// Check Trip
if (!trip) {
    alert("Trip details not found!");
    window.location.href = "home.html";
}

if (trip) {

    // Display Trip Summary

    document.getElementById("booking-destination").innerText =
        "Destination: " + trip.destination;

    document.getElementById("booking-car").innerText =
        "Selected Car: " + trip.car;

    document.getElementById("booking-distance").innerText =
        "Round Trip Distance: " + trip.totalDistance + " KM";

    document.getElementById("booking-rate").innerText =
        "Rate: ₹" + trip.rate + " / KM";

    document.getElementById("booking-price").innerText =
        "Total Fare: ₹" + trip.totalPrice.toLocaleString("en-IN");

}

// Set Minimum Travel Date
const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

document.getElementById("travel-date").min =
    `${year}-${month}-${day}`;


// Booking Form Submit
document.getElementById("booking-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (!trip) return;

    const customer = {
        name: document.getElementById("customer-name").value.trim(),
        mobile: document.getElementById("customer-mobile").value.trim(),
        pickup: document.getElementById("pickup-location").value.trim(),
        travelDate: document.getElementById("travel-date").value,
        passengers: Number(document.getElementById("passengers").value)
    };

    if (
        !customer.name ||
        !customer.mobile ||
        !customer.pickup ||
        !customer.travelDate ||
        !customer.passengers
    ) {
        alert("Please fill all details!");
        return;
    }

    // Create New Booking
    const booking = {
        bookingId: "TG" + Date.now(),
        customer: customer,
        trip: trip,
        status: "Confirmed"
    };

    // Get Previous Bookings
    let bookings = JSON.parse(
        localStorage.getItem("travelGoBookings")
    ) || [];

    // Add New Booking
    bookings.push(booking);

    // Save All Bookings
    localStorage.setItem(
        "travelGoBookings",
        JSON.stringify(bookings)
    );

    // Save Latest Booking ID
    localStorage.setItem(
        "lastBookingId",
        booking.bookingId
    );

    // Keep Previous Data Compatible
    localStorage.setItem(
        "travelGoCustomer",
        JSON.stringify(customer)
    );

    // Go to Confirmation Page
    window.location.href = "confirmation.html";

});
