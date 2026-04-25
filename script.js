// Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;
        const message = document.getElementById("loginMessage");

        if (username === "Heberto" && password === "1234") {
            window.location.href = "profile.html";
        } else {
            message.textContent = "Usuario o contraseña incorrectos.";
        }
    });
}

// Radio buttons
const radios = document.querySelectorAll('input[name="option"]');
const radioButton = document.getElementById("radioButton");
const radioText = document.getElementById("radioText");

radios.forEach(function(radio) {
    radio.addEventListener("change", function() {
        radioButton.disabled = false;
        radioText.classList.remove("hidden");
        radioText.textContent = "Seleccionaste: " + radio.value;
    });
});

// Países y regiones
const countryRegionData = [
    {
        countryName: "Mexico",
        regions: ["Nuevo Leon", "Jalisco", "CDMX"]
    },
    {
        countryName: "United States",
        regions: ["Texas", "California", "Florida"]
    },
    {
        countryName: "Canada",
        regions: ["Ontario", "Quebec", "Alberta"]
    }
];

const countrySelect = document.getElementById("countrySelect");
const regionSelect = document.getElementById("regionSelect");

if (countrySelect && regionSelect) {
    countryRegionData.forEach(function(country) {
        const option = document.createElement("option");
        option.value = country.countryName;
        option.textContent = country.countryName;
        countrySelect.appendChild(option);
    });

    countrySelect.addEventListener("change", function() {
        regionSelect.innerHTML = '<option value="">Selecciona una región</option>';

        const selectedCountry = countryRegionData.find(function(country) {
            return country.countryName === countrySelect.value;
        });

        if (selectedCountry) {
            selectedCountry.regions.forEach(function(region) {
                const option = document.createElement("option");
                option.value = region;
                option.textContent = region;
                regionSelect.appendChild(option);
            });
        }
    });
}

// Checkboxes
const check1 = document.getElementById("check1");
const check2 = document.getElementById("check2");
const checkButton = document.getElementById("checkButton");

function validateChecks() {
    if (check1.checked && check2.checked) {
        checkButton.disabled = false;
    } else {
        checkButton.disabled = true;
    }
}

if (check1 && check2 && checkButton) {
    check1.addEventListener("change", validateChecks);
    check2.addEventListener("change", validateChecks);
}

// Botón en perfil
function showMessage() {
    const message = document.getElementById("profileMessage");
    message.textContent = "Bienvenido a mi perfil.";
}