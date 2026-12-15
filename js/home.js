
// Get logged-in user

const currentUser = JSON.parse(
    localStorage.getItem("loggedInUser")
);

// Check Login

if (!currentUser) {
    window.location.href = "index.html";
}
else {
    document.getElementById("welcome-user").innerText =
        "Welcome, " + currentUser.name + "!";
}

// Tourist Places Data (Demo Data)

const destinations = {

    indore: [
        {
            name: "Ujjain",
            distance: 55,
            description: "Famous for Mahakaleshwar Temple.",
            image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=600"
        },
        {
            name: "Omkareshwar",
            distance: 80,
            description: "Beautiful temple on Narmada River.",
            image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=600"
        },
        {
            name: "Maheshwar",
            distance: 95,
            description: "Famous for its beautiful ghats.",
            image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=600"
        },
        {
            name: "Mandu",
            distance: 100,
            description: "Explore historical forts and palaces.",
            image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=600"
        }
    ],

    bhopal: [
        {
            name: "Sanchi",
            distance: 48,
            description: "Explore the famous Buddhist Stupa.",
            image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=600"
        },
        {
            name: "Bhimbetka",
            distance: 45,
            description: "Famous for ancient rock shelters.",
            image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600"
        }
    ],

    delhi: [
        {
            name: "Agra",
            distance: 230,
            description: "Visit the beautiful Taj Mahal.",
            image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600"
        },
        {
            name: "Jaipur",
            distance: 280,
            description: "Explore the Pink City.",
            image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=600"
        }
    ]

};

// Search Location

const searchBtn = document.getElementById("search-btn");

searchBtn.addEventListener("click", function () {

    const location = document.getElementById("location")
        .value.trim().toLowerCase();

    const container = document.getElementById("places-container");

    if (location === "") {
        alert("Please enter your location!");
        return;
    }

    const places = destinations[location];

    if (!places) {
        container.innerHTML =
            "<p>Sorry! No demo destinations found for this location. Try Indore, Bhopal or Delhi.</p>";
        return;
    }

    container.innerHTML = "";

    places.forEach(function (place) {

        const card = document.createElement("div");

        card.className = "place-card";

        card.innerHTML = `
            <img src="${place.image}" alt="${place.name}">

            <div class="place-info">

                <h3>${place.name}</h3>

                <p>${place.description}</p>

                <p>Distance: ${place.distance} KM (One Way)</p>

                <button onclick="selectDestination('${place.name}')">
                    Select Destination
                </button>

            </div>
        `;

        container.appendChild(card);

    });

});

// Select Destination


function selectDestination(placeName) {

    const location = document.getElementById("location")
        .value.trim().toLowerCase();

    const places = destinations[location];

    const selectedPlace = places.find(function(place) {
        return place.name === placeName;
    });

    if (!selectedPlace) {
        alert("Destination not found!");
        return;
    }

    localStorage.setItem(
        "selectedDestination",
        selectedPlace.name
    );

    localStorage.setItem(
        "selectedDistance",
        selectedPlace.distance
    );

    window.location.href = "car.html";
}


// Logout

document.getElementById("logout-btn")
.addEventListener("click", function () {

    localStorage.removeItem("loggedInUser");

    window.location.href = "index.html";

});
