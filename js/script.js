// ============================
// API
// ============================

const API_URL = "https://demohotelsapi.pythonanywhere.com/hotels/";

// ============================
// DOM
// ============================

const hotelContainer = document.getElementById("hotelContainer");
const loader = document.getElementById("loader");

const searchInput = document.getElementById("searchInput");
const cityFilter = document.getElementById("cityFilter");
const ratingFilter = document.getElementById("ratingFilter");
const sortPrice = document.getElementById("sortPrice");

const hotelCount = document.getElementById("hotelCount");

// Modal

const modalImage = document.getElementById("modalImage");
const modalHotelName = document.getElementById("modalHotelName");
const modalLocation = document.getElementById("modalLocation");
const modalRating = document.getElementById("modalRating");
const modalPrice = document.getElementById("modalPrice");
const modalDescription = document.getElementById("modalDescription");

// ============================
// VARIABLES
// ============================

let hotels = [];
let filteredHotels = [];

// ============================
// LOAD HOTELS
// ============================

async function loadHotels() {

    loader.style.display = "block";

    try {

        const response = await fetch(API_URL);

        const result = await response.json();

        hotels = result.data;

        filteredHotels = [...hotels];

        populateCities();

        displayHotels(filteredHotels);

    }

    catch (error) {

        hotelContainer.innerHTML = `

        <div class="col-12">

            <div class="alert alert-danger text-center">

                Failed to load hotels.

            </div>

        </div>

        `;

        console.log(error);

    }

    finally {

        loader.style.display = "none";

    }

}

// ============================
// DISPLAY HOTELS
// ============================

function displayHotels(data){

    hotelContainer.innerHTML = "";

    hotelCount.innerHTML = `Total Hotels : ${data.length}`;

    if(data.length===0){

        hotelContainer.innerHTML=`

        <div class="no-result">

            <i class="bi bi-search"></i>

            <h2>No Hotels Found</h2>

            <p>Please try another search.</p>

        </div>

        `;

        return;

    }

    data.forEach(hotel=>{

        hotelContainer.innerHTML+=`

        <div class="col-lg-4 col-md-6 mb-4">

            <div class="card h-100">

                <img
                src="${hotel.thumbnail}"
                class="card-img-top">

                <div class="card-body">

                    <h5>${hotel.name}</h5>

                    <p>

                    <i class="bi bi-geo-alt-fill"></i>

                    ${hotel.location}

                    </p>

                    <p class="rating">

                    ⭐ ${hotel.rating}

                    </p>

                    <p class="price">

                    ₹ ${Number(hotel.price).toFixed(0)}

                    </p>

                    <button
                    class="btn btn-primary btn-book"
                    onclick="showDetails(${hotel.id})">

                    View Details

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

// ============================
// POPULATE CITIES
// ============================

function populateCities(){

    const cities=[...new Set(hotels.map(h=>h.location))];

    cityFilter.innerHTML=`<option value="">All Cities</option>`;

    cities.sort().forEach(city=>{

        cityFilter.innerHTML+=`

        <option value="${city}">

        ${city}

        </option>

        `;

    });

}

loadHotels();
// ============================
// SEARCH + FILTER + SORT
// ============================

function applyFilters() {

    let tempHotels = [...hotels];

    // --------------------------
    // SEARCH
    // --------------------------

    const searchText = searchInput.value.toLowerCase().trim();

    if (searchText !== "") {

        tempHotels = tempHotels.filter(hotel =>
            hotel.name.toLowerCase().includes(searchText)
        );

    }

    // --------------------------
    // CITY FILTER
    // --------------------------

    const selectedCity = cityFilter.value;

    if (selectedCity !== "") {

        tempHotels = tempHotels.filter(hotel =>
            hotel.location === selectedCity
        );

    }

    // --------------------------
    // RATING FILTER
    // --------------------------

    const selectedRating = ratingFilter.value;

    if (selectedRating !== "") {

        tempHotels = tempHotels.filter(hotel =>
            hotel.rating >= Number(selectedRating)
        );

    }

    // --------------------------
    // PRICE SORT
    // --------------------------

    if (sortPrice.value === "low") {

        tempHotels.sort((a, b) =>
            Number(a.price) - Number(b.price)
        );

    }

    if (sortPrice.value === "high") {

        tempHotels.sort((a, b) =>
            Number(b.price) - Number(a.price)
        );

    }

    filteredHotels = tempHotels;

    displayHotels(filteredHotels);

}


// ============================
// EVENTS
// ============================

searchInput.addEventListener("keyup", applyFilters);

cityFilter.addEventListener("change", applyFilters);

ratingFilter.addEventListener("change", applyFilters);

sortPrice.addEventListener("change", applyFilters);
// ============================
// VIEW DETAILS MODAL
// ============================

function showDetails(id){

    const hotel = hotels.find(h => h.id === id);

    if(!hotel) return;

    modalImage.src = hotel.thumbnail;

    modalHotelName.innerHTML = hotel.name;

    modalLocation.innerHTML =
    `<i class="bi bi-geo-alt-fill"></i> ${hotel.location}`;

    modalRating.innerHTML =
    `⭐ ${hotel.rating} / 5`;

    modalPrice.innerHTML =
    `₹ ${Number(hotel.price).toFixed(0)} / Night`;

    modalDescription.innerHTML =
    hotel.description;

    const modal = new bootstrap.Modal(
        document.getElementById("hotelModal")
    );

    modal.show();

}


// ============================
// IMAGE FALLBACK
// ============================

document.addEventListener("error", function(e){

    if(e.target.tagName==="IMG"){

        e.target.src="https://via.placeholder.com/600x400?text=Hotel+Image";

    }

},true);


// ============================
// PAGE LOADED
// ============================

window.onload=()=>{

    console.log("Hotel Booking Project Loaded Successfully");

};