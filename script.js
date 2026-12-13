// ===== 1. Saat və salamlama =====
function updateClock() {
  let now = new Date();
  let hour = now.getHours();
  let minute = now.getMinutes();

  // Saat və dəqiqə 10-dan kiçikdirsə, qarşısına 0 yazırıq
  let hourText = hour;
  if (hour < 10) {
    hourText = "0" + hour;
  }
  let minuteText = minute;
  if (minute < 10) {
    minuteText = "0" + minute;
  }
  document.querySelector("#time").textContent = hourText + ":" + minuteText;

  // Salamlama
  let greeting;
  if (hour >= 5 && hour < 12) {
    greeting = "Good morning";
  } else if (hour >= 12 && hour < 18) {
    greeting = "Good afternoon";
  } else {
    greeting = "Good evening";
  }
  document.querySelector("#greeting").textContent = greeting;

  // Gecə və ya gündüz
  let icon = document.querySelector("#greeting-icon");
  if (hour >= 5 && hour < 18) {
    document.body.classList.remove("night");
    icon.src = "./assets/desktop/icon-sun.svg";
  } else {
    document.body.classList.add("night");
    icon.src = "./assets/desktop/icon-moon.svg";
  }
}

// ===== 2. Tarix məlumatı =====
function updateDetails() {
  let now = new Date();
  let year = now.getFullYear();

  // İlin günü: keçmiş ayların günlərini toplayırıq
  let months = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    months[1] = 29; // uzun il
  }
  let dayOfYear = now.getDate();
  for (let i = 0; i < now.getMonth(); i++) {
    dayOfYear = dayOfYear + months[i];
  }

  // Həftənin günü: bazar ertəsi = 1, bazar = 7
  let dayOfWeek = now.getDay();
  if (dayOfWeek === 0) {
    dayOfWeek = 7;
  }

  // Həftə nömrəsi: həmin həftənin cümə axşamına görə
  let thursday = new Date(year, now.getMonth(), now.getDate() + 4 - dayOfWeek);
  let firstDay = new Date(thursday.getFullYear(), 0, 1);
  let days = Math.round((thursday - firstDay) / 86400000);
  let weekNumber = Math.floor(days / 7) + 1;

  document.querySelector("#day-of-year").textContent = dayOfYear;
  document.querySelector("#day-of-week").textContent = dayOfWeek;
  document.querySelector("#week-number").textContent = weekNumber;
}

// ===== 3. More / Less düyməsi =====
let duyme = document.querySelector("#toggle");
let duymeMetni = document.querySelector("#toggle-text");
let panel = document.querySelector("#details");
let sitat = document.querySelector(".quote");
let saat = document.querySelector(".clock");

// Panel açılanda hər şey ekrana sığsın deyə ölçüləri hesablayırıq
function updateLayout() {
  let panelHeight = panel.offsetHeight;
  let saatinAsagisi = saat.offsetTop + saat.offsetHeight;
  let bosluq = 24;
  let miqyas = (saatinAsagisi - panelHeight - bosluq) / (sitat.offsetHeight + saat.offsetHeight);

  // Miqyas 0.5 ilə 0.92 arasında qalır
  if (miqyas > 0.92) {
    miqyas = 0.92;
  }
  if (miqyas < 0.5) {
    miqyas = 0.5;
  }

  // CSS dəyişənlərinə dəyər veririk
  document.body.style.setProperty("--panel-h", panelHeight + "px");
  document.body.style.setProperty("--shrink", miqyas);
}

duyme.addEventListener("click", function () {
  updateLayout();
  document.body.classList.toggle("open"); // yoxdursa əlavə et, varsa sil

  if (document.body.classList.contains("open")) {
    duymeMetni.textContent = "Less";
    duyme.setAttribute("aria-expanded", "true");
  } else {
    duymeMetni.textContent = "More";
    duyme.setAttribute("aria-expanded", "false");
  }
});

window.addEventListener("resize", updateLayout);

// ===== 4. Yer məlumatı (API) =====
async function getLocation() {
  try {
    const response = await fetch("https://ipwho.is/");
    if (!response.ok) {
      throw new Error("Request failed");
    }
    const data = await response.json(); // JSON obyektə çevrilir

    if (data.success) {
      document.querySelector("#city").textContent = data.city;
      document.querySelector("#country").textContent = data.country_code;
      document.querySelector("#timezone").textContent = data.timezone.id;
      document.querySelector("#timezone-abbr").textContent = data.timezone.abbr;
    }
  } catch (error) {
    console.log("Yer məlumatı alınmadı:", error);
  }
}

// ===== 5. Təsadüfi sitat (API) =====
async function getQuote() {
  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    if (!response.ok) {
      throw new Error("Request failed");
    }
    const data = await response.json();

    document.querySelector("#quote-text").textContent = '"' + data.quote + '"';
    document.querySelector("#quote-author").textContent = data.author;
  } catch (error) {
    console.log("Sitat alınmadı:", error);
  }
}

let refresh = document.querySelector("#refresh");
if (refresh !== null) {
  refresh.addEventListener("click", getQuote);
}

// ===== 6. Başlanğıc =====
updateClock();
updateDetails();
updateLayout();
getLocation();
getQuote();

setInterval(updateClock, 1000);
setInterval(updateDetails, 1000);