
const bookings = JSON.parse(
    localStorage.getItem("travelGoBookings")
) || [];

const bookingId = localStorage.getItem("lastBookingId");

const booking = bookings.find(
    item => item.bookingId === bookingId
);

if (!booking) {

    alert("Booking details not found!");
    window.location.href = "home.html";

} else {

    const customer = booking.customer;
    const trip = booking.trip;

    document.getElementById("booking-id").innerText =
        "Booking ID: " + booking.bookingId;

    document.getElementById("customer-name").innerText =
        "Name: " + customer.name;

    document.getElementById("customer-mobile").innerText =
        "Mobile: " + customer.mobile;

    document.getElementById("pickup-location").innerText =
        "Pickup: " + customer.pickup;

    document.getElementById("travel-date").innerText =
        "Travel Date: " + customer.travelDate;

    document.getElementById("passengers").innerText =
        "Passengers: " + customer.passengers;

    document.getElementById("destination").innerText =
        "Destination: " + trip.destination;

    document.getElementById("selected-car").innerText =
        "Car: " + trip.car;

    document.getElementById("distance").innerText =
        "Round Trip Distance: " + trip.totalDistance + " KM";

    document.getElementById("rate").innerText =
        "Rate: ₹" + trip.rate + " / KM";

    document.getElementById("total-fare").innerText =
        "Total Fare: ₹" + trip.totalPrice.toLocaleString("en-IN");

}
