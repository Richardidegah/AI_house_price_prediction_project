let selectedBHK = 1;
let selectedBath = 1;

function loadLocations() {
    const select = document.getElementById("uiLocations");
    select.innerHTML = '<option value="">Loading locations...</option>';

    fetch("http://127.0.0.1:5000/get_location_names", {
        method: "GET",
        headers: { "Accept": "application/json" }
    })
    .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
    })
    .then(data => {
        select.innerHTML = '<option value="">Choose a location</option>';
        
        // Support both "locations" and "location" key (more forgiving)
        const locs = data.locations || data.location || [];
        
        if (locs.length === 0) {
            select.innerHTML += '<option value="">No locations available</option>';
            return;
        }

        locs.forEach(location => {
            const option = document.createElement("option");
            option.value = location;
            option.textContent = location;
            select.appendChild(option);
        });
    })
    .catch(err => {
        console.error("Failed to load locations:", err);
        select.innerHTML = '<option value="">Failed to load locations</option>';
    });
}

function selectBHK(btn, value) {
    selectedBHK = value;
    document.querySelectorAll("#bhkGroup button")
        .forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
}

function selectBath(btn, value) {
    selectedBath = value;
    document.querySelectorAll("#bathGroup button")
        .forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
}

function estimatePrice() {
    const sqft = document.getElementById("uiSqft").value.trim();
    const location = document.getElementById("uiLocations").value;
    const resultDiv = document.getElementById("uiResult");

    if (!sqft || isNaN(sqft) || Number(sqft) < 300) {
        resultDiv.textContent = "Please enter valid area (≥ 300 sqft)";
        resultDiv.style.background = "#ffebee";
        return;
    }

    if (!location) {
        resultDiv.textContent = "Please select a location";
        resultDiv.style.background = "#ffebee";
        return;
    }

    resultDiv.textContent = "Estimating...";
    resultDiv.style.background = "#fffacd";

    const formData = new FormData();
    formData.append("total_sqft", sqft);
    formData.append("location", location);
    formData.append("bhk", selectedBHK);
    formData.append("bath", selectedBath);

    fetch("http://127.0.0.1:5000/predict_home_price", {
        method: "POST",
        body: formData
    })
    .then(response => {
        if (!response.ok) throw new Error(`Server responded with ${response.status}`);
        return response.json();
    })
    .then(data => {
        if (data.estimated_price !== undefined) {
            resultDiv.textContent = `₹ ${Number(data.estimated_price).toLocaleString()} Lakhs`;
            resultDiv.style.background = "#e8f5e9";
        } else {
            resultDiv.textContent = "No price returned from server";
            resultDiv.style.background = "#ffebee";
        }
    })
    .catch(err => {
        console.error("Prediction failed:", err);
        resultDiv.textContent = "Error connecting to server";
        resultDiv.style.background = "#ffebee";
    });
}