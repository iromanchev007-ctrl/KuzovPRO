/* ===== Кузов-PRO — front-end logic ===== */
(function () {
  "use strict";

  /* ---------- Car makes & models ---------- */
  const CARS = {
    "Lada (ВАЗ)": ["Granta", "Vesta", "Largus", "Niva", "XRAY", "Kalina", "Priora", "2107", "2110", "2114"],
    "Toyota": ["Camry", "Corolla", "RAV4", "Land Cruiser", "Prado", "Highlander", "Avensis", "Yaris"],
    "Kia": ["Rio", "Sportage", "Ceed", "Sorento", "Optima", "Soul", "Cerato", "K5"],
    "Hyundai": ["Solaris", "Creta", "Tucson", "Santa Fe", "Elantra", "Accent", "Sonata", "i30"],
    "Volkswagen": ["Polo", "Tiguan", "Passat", "Golf", "Touareg", "Jetta", "Caddy"],
    "Nissan": ["Qashqai", "X-Trail", "Almera", "Juke", "Murano", "Note", "Terrano"],
    "Renault": ["Logan", "Sandero", "Duster", "Kaptur", "Megane", "Arkana", "Fluence"],
    "Ford": ["Focus", "Mondeo", "Kuga", "Fiesta", "Explorer", "Transit", "EcoSport"],
    "Skoda": ["Octavia", "Rapid", "Kodiaq", "Superb", "Fabia", "Karoq"],
    "BMW": ["1 Series", "3 Series", "5 Series", "7 Series", "X1", "X3", "X5", "X6"],
    "Mercedes-Benz": ["A-Class", "C-Class", "E-Class", "S-Class", "GLA", "GLC", "GLE", "Sprinter"],
    "Audi": ["A3", "A4", "A6", "A8", "Q3", "Q5", "Q7"],
    "Chevrolet": ["Cruze", "Aveo", "Lacetti", "Niva", "Captiva", "Lanos"],
    "Mazda": ["3", "6", "CX-5", "CX-30", "CX-9"],
    "Mitsubishi": ["Lancer", "Outlander", "ASX", "Pajero", "L200"],
    "Honda": ["Civic", "Accord", "CR-V", "Pilot", "Fit"],
    "Opel": ["Astra", "Insignia", "Corsa", "Zafira", "Mokka"],
    "Geely": ["Coolray", "Atlas", "Tugella", "Monjaro", "Emgrand"],
    "Chery": ["Tiggo 4", "Tiggo 7 Pro", "Tiggo 8 Pro", "Arrizo 8"],
    "Haval": ["Jolion", "F7", "F7x", "Dargo", "H9"],
    "UAZ (УАЗ)": ["Patriot", "Hunter", "Pickup", "Buhanka (3962)"],
    "GAZ (ГАЗ)": ["Gazelle Next", "Gazelle 3302", "Sobol", "Volga"],
    "Другая марка": []
  };

  const brandInput = document.getElementById("brand");
  const modelInput = document.getElementById("model");
  const brandList = document.getElementById("brandList");
  const modelList = document.getElementById("modelList");

  // Populate brands
  Object.keys(CARS).forEach((brand) => {
    const opt = document.createElement("option");
    opt.value = brand;
    brandList.appendChild(opt);
  });

  // Populate models on brand change
  function updateModels() {
    const models = CARS[brandInput.value] || [];
    modelList.innerHTML = "";
    models.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m;
      modelList.appendChild(opt);
    });
    modelInput.placeholder = models.length
      ? "Выберите или введите модель"
      : "Введите модель вручную";
  }
  brandInput.addEventListener("input", updateModels);
  brandInput.addEventListener("change", updateModels);

  /* ---------- Phone mask ---------- */
  const phone = document.getElementById("phone");
  phone.addEventListener("input", function () {
    let digits = this.value.replace(/\D/g, "");
    if (digits.startsWith("8")) digits = "7" + digits.slice(1);
    if (!digits.startsWith("7")) digits = "7" + digits;
    digits = digits.slice(0, 11);
    let out = "+7";
    if (digits.length > 1) out += " (" + digits.slice(1, 4);
    if (digits.length >= 4) out += ") " + digits.slice(4, 7);
    if (digits.length >= 7) out += "-" + digits.slice(7, 9);
    if (digits.length >= 9) out += "-" + digits.slice(9, 11);
    this.value = out;
  });

  /* ---------- Form submit (stub) ---------- */
  const form = document.getElementById("bookingForm");
  const success = document.getElementById("formSuccess");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name");
    const phoneEl = document.getElementById("phone");
    let valid = true;

    [name, phoneEl].forEach((field) => {
      if (!field.value.trim()) {
        field.classList.add("invalid");
        valid = false;
      } else {
        field.classList.remove("invalid");
      }
    });
    if (phoneEl.value.replace(/\D/g, "").length < 11) {
      phoneEl.classList.add("invalid");
      valid = false;
    }
    if (!valid) return;

    // --- Заглушка: реальная отправка не выполняется ---
    const data = Object.fromEntries(new FormData(form).entries());
    console.log("Заявка (заглушка):", data);

    form.querySelector('button[type="submit"]').style.display = "none";
    success.hidden = false;
    success.scrollIntoView({ behavior: "smooth", block: "center" });

    setTimeout(() => {
      form.reset();
      updateModels();
      form.querySelector('button[type="submit"]').style.display = "";
      success.hidden = true;
    }, 6000);
  });

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Mobile nav ---------- */
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.classList.toggle("active", open);
    burger.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      burger.classList.remove("active");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
