const locateBtn = document.getElementById("locateBtn");
const resultCard = document.getElementById("resultCard");
const statusTxt = document.getElementById("status");

const latTxt = document.getElementById("lat");
const lonTxt = document.getElementById("lon");
const accTxt = document.getElementById("accuracy");

locateBtn.addEventListener("click", () => {
    statusTxt.textContent = "Fetching your location…";
    resultCard.classList.add("hidden");

    if (!navigator.geolocation) {
        statusTxt.textContent = "Geolocation is not supported on this browser.";
        return;
    }

    navigator.geolocation.getCurrentPosition(success, error);
});

function success(position) {
    const { latitude, longitude, accuracy } = position.coords;

    latTxt.textContent = `Latitude: ${latitude}`;
    lonTxt.textContent = `Longitude: ${longitude}`;
    accTxt.textContent = `Accuracy: ${accuracy} meters`;

    statusTxt.textContent = "";
    resultCard.classList.remove("hidden");
}

function error(err) {
    statusTxt.textContent = "Unable to retrieve your location.";
}
