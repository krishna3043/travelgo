
// Get Destination and Distance
const destination = localStorage.getItem("selectedDestination");
const distance = Number(localStorage.getItem("selectedDistance"));

// Display Destination
document.getElementById("destination-name").innerText =
    "Your Destination: " + (destination || "Not Selected");

// Selected Car Details
let selectedCar = "";
let selectedRate = 0;

// Select Car Function
function selectCar(carName, rate) {

    if (!destination || !distance || distance <= 0) {
        alert("Destination or distance not found! Please select your tour again.");
        return;
    }

    selectedCar = carName;
    selectedRate = rate;

    const totalDistance = distance * 2;
    const totalPrice = totalDistance * selectedRate;

    document.getElementById("selected-car").innerText =
        "Selected Car: " + selectedCar;

    document.getElementById("total-distance").innerText =
        "Round Trip Distance: " + totalDistance + " KM";

    document.getElementById("car-rate").innerText =
        "Rate: ₹" + selectedRate + " / KM";

    document.getElementById("total-price").innerText =
        "Total Price: ₹" + totalPrice.toLocaleString("en-IN");

    document.getElementById("book-btn").disabled = false;

    document.getElementById("price-section").scrollIntoView({
        behavior: "smooth"
    });
}

// Book Now Button
document.getElementById("book-btn").addEventListener("click", function () {

    if (!selectedCar) {
        alert("Please select a car first!");
        return;
    }

    const totalDistance = distance * 2;
    const totalPrice = totalDistance * selectedRate;

    // Save Booking Details
    const tripDetails = {
        destination: destination,
        oneWayDistance: distance,
        totalDistance: totalDistance,
        car: selectedCar,
        rate: selectedRate,
        totalPrice: totalPrice
    };

    localStorage.setItem(
        "travelGoTrip",
        JSON.stringify(tripDetails)
    );

    // Open Booking Details Page
    window.location.href = "booking.html";

});
