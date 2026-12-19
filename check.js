
const home = document.getElementById("home");
const login = document.getElementById("login");
const dashboard = document.getElementById("dashboard");



let isLoggedIn = false;

function showSection(sectionId) {
  home.style.display = "none";
  login.style.display = "none";
  dashboard.style.display = "none";

  const target = document.getElementById(sectionId);
  if (target) {
    target.style.display = "block";
  }
}

showSection("home");

document.querySelector(".btn.btn-primary").addEventListener("click", (e) => {
  e.preventDefault();
  showSection("login");
});

const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("errorMessage");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (passwordRegex.test(passwordInput.value)) {
    isLoggedIn = true;
    errorMessage.textContent = "";
    showSection("dashboard");
  } else {
    isLoggedIn = false;
    errorMessage.textContent = "Password does not meet the rules.";
  }
});

const form = document.getElementById('parkForm');
const tableBody = document.getElementById('carTableBody');

let parkedCars = [];
i=10;
j=0;

document.querySelector(".btn").addEventListener('click', () => {
    
    const carNumber = document.getElementById('carnumber').value;
    const ownerName = document.getElementById('ownername').value;
  const totalSlotEl = document.getElementById("totalSlot");
const parkedCountEl = document.getElementById("parked-count");
i=i-1;
j=j+1;
totalSlotEl.textContent = i;
parkedCountEl.textContent = j;


    if (parkedCars.length >= 10) {
        alert("Parking lot is full!");
        return;
    }

    const newCar = {
        carNumber: carNumber,
        ownerName: ownerName,
        entryTime: new Date().toLocaleTimeString()
    };
    parkedCars.push(newCar);

    tableBody.innerHTML = '';

    parkedCars.forEach((car, index) => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${car.carNumber}</td>
            <td>${car.ownerName}</td>
            <td>${car.entryTime}</td>
            
        `;

        tableBody.appendChild(row);
    });

    form.reset();
});
