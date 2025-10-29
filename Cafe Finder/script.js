// ===== Welcome to Cafe Finder =====

// Fake data for demo
const cafes = [
  { name: "Brew Story", city: "Coimbatore", rating: 4.6 },
  { name: "Cafe Coffee Day", city: "Coimbatore", rating: 4.2 },
  { name: "Third Wave Coffee", city: "Chennai", rating: 4.8 },
  { name: "Drizzle Cafe", city: "Bangalore", rating: 4.4 },
  { name: "Black Brix", city: "Coimbatore", rating: 4.7 },
];

let savedCafes = JSON.parse(localStorage.getItem("savedCafes")) || [];

// ===== Buttons =====
const startBtn = document.getElementById("startBtn");
const searchArea = document.getElementById("searchArea");
const searchBtn = document.getElementById("searchBtn");
const savedBtn = document.getElementById("savedBtn");
const backBtn = document.getElementById("backBtn");
const output = document.getElementById("output");

// ===== Start button event =====
startBtn.addEventListener("click", () => {
  document.getElementById("welcome").style.display = "none";
  searchArea.style.display = "block";
  output.style.display = "block";
  showCafes(cafes.filter(c => c.city === "Coimbatore"), "☕ Cafes in Coimbatore");
});

// ===== Search button =====
searchBtn.addEventListener("click", () => {
  const city = document.getElementById("searchInput").value.trim();
  if (city === "") {
    alert("Please enter a city name!");
    return;
  }
  const found = cafes.filter(c => c.city.toLowerCase().includes(city.toLowerCase()));
  showCafes(found, `☕ Cafes in ${city}`);
  backBtn.style.display = "inline-block";
});

// ===== View Saved Cafes =====
savedBtn.addEventListener("click", () => {
  if (savedCafes.length === 0) {
    output.innerHTML = "<p>No saved cafes yet 😅</p>";
  } else {
    showCafes(savedCafes, "❤️ Your Saved Cafes");
  }
  backBtn.style.display = "inline-block";
});

// ===== Back to Home Button =====
backBtn.addEventListener("click", () => {
  backBtn.style.display = "none";
  showCafes(cafes.filter(c => c.city === "Coimbatore"), "☕ Cafes in Coimbatore");
  backBtn.style.display = "inline-block";
});

// ===== Show Cafes Function =====
function showCafes(list, title) {
  output.innerHTML = `<h2>${title}</h2>`;
  if (list.length === 0) {
    output.innerHTML += "<p>No cafes found for this location 😢</p>";
    return;
  }

  list.forEach(cafe => {
    const div = document.createElement("div");
    div.className = "cafe-card";
    div.innerHTML = `<h3>${cafe.name}</h3><p>${cafe.city}</p><p>⭐ ${cafe.rating}</p>`;

    // Swipe Animation Support
    const hammer = new Hammer(div);
    hammer.on("swipeleft", () => {
      div.classList.add("swipe-left");
      setTimeout(() => div.remove(), 300);
    });
    hammer.on("swiperight", () => {
      div.classList.add("swipe-right");
      saveCafe(cafe);
      setTimeout(() => div.remove(), 300);
    });

    output.appendChild(div);
  });
}

// ===== Save Cafe Function =====
function saveCafe(cafe) {
  if (!savedCafes.some(c => c.name === cafe.name)) {
    savedCafes.push(cafe);
    localStorage.setItem("savedCafes", JSON.stringify(savedCafes));
  }
}
