
// Get All Bookings from LocalStorage

let bookings = JSON.parse(
    localStorage.getItem("travelGoBookings")
) || [];

const bookingsList = document.getElementById("bookings-list");

const noBookings = document.getElementById("no-bookings");


// Display Bookings Function

function displayBookings() {

    bookings = JSON.parse(
        localStorage.getItem("travelGoBookings")
    ) || [];

    bookingsList.innerHTML = "";

    if (bookings.length === 0) {

        noBookings.style.display = "block";
        return;

    }

    noBookings.style.display = "none";

    bookings.forEach(function(booking, index) {

        const customer = booking.customer;
        const trip = booking.trip;

        const card = document.createElement("div");

        card.className = "my-booking-card";

        const status = booking.status || "Confirmed";

        card.innerHTML = `

            <div class="booking-card-header">

                <h2>Booking #${index + 1}</h2>

                <span class="booking-status ${status.toLowerCase()}">
                    ${status}
                </span>

            </div>

            <p><strong>Booking ID:</strong> ${booking.bookingId}</p>

            <p><strong>Customer:</strong> ${customer.name}</p>

            <p><strong>Mobile:</strong> ${customer.mobile}</p>

            <p><strong>Pickup:</strong> ${customer.pickup}</p>

            <p><strong>Destination:</strong> ${trip.destination}</p>

            <p><strong>Car:</strong> ${trip.car}</p>

            <p><strong>Travel Date:</strong> ${customer.travelDate}</p>

            <p><strong>Passengers:</strong> ${customer.passengers}</p>

            <p><strong>Distance:</strong> ${trip.totalDistance} KM</p>

            <h3>Total Fare: ₹${trip.totalPrice.toLocaleString("en-IN")}</h3>

            <button
                class="cancel-booking-btn"
                ${status === "Cancelled" ? "disabled" : ""}
                onclick="cancelBooking('${booking.bookingId}')">

                ${status === "Cancelled" ? "Booking Cancelled" : "Cancel Booking"}

            </button>

        `;

        bookingsList.appendChild(card);

    });

}


// Cancel Booking Function

function cancelBooking(bookingId) {

    const confirmCancel = confirm(
        "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) {
        return;
    }

    bookings = JSON.parse(
        localStorage.getItem("travelGoBookings")
    ) || [];

    const bookingIndex = bookings.findIndex(
        booking => booking.bookingId === bookingId
    );

    if (bookingIndex !== -1) {

        bookings[bookingIndex].status = "Cancelled";

        localStorage.setItem(
            "travelGoBookings",
            JSON.stringify(bookings)
        );

        alert("Booking cancelled successfully!");

        displayBookings();

    }

}


// Display Bookings
displayBookings();
