/* ========== FIREBASE ========== */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, set, get } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDSbG298P2U9rfvX5MHmcvAUSkHIh-r5Vg",
  authDomain: "infohub-ict12-6.firebaseapp.com",
  databaseURL: "https://infohub-ict12-6-default-rtdb.firebaseio.com",
  projectId: "infohub-ict12-6",
  storageBucket: "infohub-ict12-6.firebasestorage.app",
  messagingSenderId: "956993666204",
  appId: "1:956993666204:web:0e9e27c4615586aa364159"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

/* ========== LOGIN ========== */
window.login = () => {
  if (user.value === "President" && pass.value === "abcde123") {
    location.href = "search.html";
  } else {
    alert("Invalid login");
  }
};

window.searchSection = () => {
  if (section.value === "ICT 12-6") {
    location.href = "students.html";
  } else {
    msg.textContent = "No records available";
  }
};

window.logout = () => location.href = "index.html";

/* ========== STUDENTS (ICT 12-6 | 36 STUDENTS) ========== */
const students = [
{seat:1,name:"Carlos, Augustine John A",lrn:"119171140173",id:"SHS-C0624-10381",contact:"09617312556"},
{seat:2,name:"Berongoy, Josh Neil E.",lrn:"109342140023",id:"SHS-C0624-10596",contact:"09773146958"},
{seat:3,name:"Cartos, Cristal Jazz B.",lrn:"136876140489",id:"SHS-C0624-10402",contact:"09368137138"},
{seat:4,name:"Bellois, Gheliane Mae C.",lrn:"136791130026",id:"SHS-C0624-10461",contact:"09683130292"},
{seat:5,name:"Canas, Janica P.",lrn:"109342141258",id:"SHS-C0624-10494",contact:"09672304727"},
{seat:6,name:"Liga, Chariene P.",lrn:"109319131203",id:"SHS-C0624-10463",contact:"09556250061"},
{seat:7,name:"Berce, Johnen B.",lrn:"109338140047",id:"SHS-C0624-10586",contact:"09469131796"},
{seat:8,name:"Laba, Woel N.",lrn:"10934440311",id:"SHS-C0624-10428",contact:"09920454267"},
{seat:9,name:"Mercado, Ivie S.",lrn:"10733013036",id:"SHS-C0624-10429",contact:"09912363165"},
{seat:10,name:"Lopez, Oliever A.",lrn:"1366061253",id:"SHS-C0624-10530",contact:"09381765811"},
{seat:11,name:"Tanan, James Aries V.",lrn:"494017/50159",id:"SHS-C0624-10484",contact:"09910173642"},
{seat:12,name:"Cardena, Roberto J.",lrn:"109393120455",id:"SHS-C0624-10219",contact:"09615925089"},
{seat:13,name:"Torion, Maricar E.",lrn:"109920140210",id:"SHS-C0624-10577",contact:"09947121321"},
{seat:14,name:"Salvacion, Julia Queen W.",lrn:"109320131254",id:"SHS-C0624-10723",contact:"09129876226"},
{seat:15,name:"Sanga, Graziel C.",lrn:"109342141222",id:"SHS-C0624-10722",contact:"09638434519"},
{seat:16,name:"Minon, Mylene P.",lrn:"109438140242",id:"SHS-C0624-10436",contact:"09292377348"},
{seat:17,name:"Cibo, Lindsay Jonova B.",lrn:"494075140108",id:"SHS-C0624-10542",contact:"09157957632"},
{seat:18,name:"Vestido, Melquisedec Q.",lrn:"109319131580",id:"SHS-C0624-10719",contact:"09226868294"},
{seat:19,name:"Opimo, Jandy C.",lrn:"117522110035",id:"SHS-C0624-10361",contact:"09700336606"},
{seat:20,name:"Dagoob, Jenelyn",lrn:"109319130597",id:"SHS-C0624-10499",contact:"09073195132"},
{seat:21,name:"Bestodio, Nicole",lrn:"109319131062",id:"SHS-C0624-10495",contact:"09971540483"},
{seat:22,name:"Advincula, Cassey B.",lrn:"402952150129",id:"SHS-C0624-10592",contact:"09100679730"},
{seat:23,name:"Dela Rosa, Gayle Jasmin M.",lrn:"402952150097",id:"SHS-C0624-10661",contact:"09934133626"},
{seat:24,name:"Domogma, Prince Joemari C.",lrn:"109319141168",id:"SHS-C0624-10603",contact:"09626010858"},
{seat:25,name:"Arpon, Cedric Jake M.",lrn:"403669150117",id:"SHS-C0624-10139",contact:"09631643569"},
{seat:26,name:"Mago, Andrey A.",lrn:"109837140267",id:"SHS-C0624-01395",contact:"09930437157"},
{seat:27,name:"Estriba, Cyrus C.",lrn:"109837140267",id:"SHS-C0624-10560",contact:"09705160286"},
{seat:28,name:"Garcia, Olpred C.",lrn:"16551250417",id:"SHS-C0624-10608",contact:"09125077494"},
{seat:29,name:"Masagnay, Michael Angelo U.",lrn:"109438130179",id:"SHS-C0624-10398",contact:"09151366153"},
{seat:30,name:"Dagoob, John Paul I.",lrn:"117489140186",id:"SHS-C0624-10498",contact:"09703717076"},
{seat:31,name:"Genhlezo, Grecko C.",lrn:"109314140019",id:"SHS-C0624-10422",contact:"09101988113"},
{seat:32,name:"Intia, Axl Rose N.",lrn:"109357150214",id:"SHS-C0624-10423",contact:"09910521427"},
{seat:33,name:"Clar De Jesus, Kian",lrn:"109320140120",id:"SHS-C0624-",contact:""},
{seat:34,name:"Marange, Prince Joyven",lrn:"109357150214",id:"SHS-C0624-10464",contact:"09057788043"},
{seat:35,name:"Temple, John Kaven",lrn:"1093261203103",id:"SHS-C0624-10633",contact:"09388312962"},
{seat:36,name:"Baguici, John Lee B.",lrn:"046047184133",id:"SHS-C0624-10634",contact:"09604718133"}
];

/* ========== SEATING + CALENDAR ========== */
const seating = document.getElementById("seating");
const info = document.getElementById("info");
let currentStudent = null;
let calDate = new Date();

if (seating) {
  students.forEach(s => {
    const div = document.createElement("div");
    div.className = "seat";
    div.textContent = "Seat " + s.seat;
    div.onclick = () => openStudent(s);
    seating.appendChild(div);
  });
}

function openStudent(s) {
  currentStudent = s;
  info.innerHTML = `
    <h3>${s.name}</h3>
    <p><b>LRN:</b> ${s.lrn}</p>
    <p><b>ID:</b> ${s.id}</p>
    <p><b>Contact:</b> ${s.contact}</p>

    <h4 id="monthYear"></h4>
    <button onclick="changeMonth(-1)">Prev</button>
    <button onclick="changeMonth(1)">Next</button>
    <div class="calendar" id="calendar"></div>
  `;
  renderCalendar();
}

window.changeMonth = step => {
  calDate.setMonth(calDate.getMonth() + step);
  renderCalendar();
};

function renderCalendar() {
  const cal = document.getElementById("calendar");
  cal.innerHTML = "";

  const y = calDate.getFullYear();
  const m = calDate.getMonth() + 1;
  monthYear.textContent = calDate.toLocaleString("default",{month:"long",year:"numeric"});

  const days = new Date(y, m, 0).getDate();
  const baseRef = ref(db, `attendance/seat_${currentStudent.seat}/${y}-${m}`);

  get(baseRef).then(snap => {
    const saved = snap.exists() ? snap.val() : {};
    for (let d = 1; d <= days; d++) {
      const cell = document.createElement("div");
      cell.className = "day";
      cell.textContent = d;
      if (saved[d]) cell.classList.add("absent");

      cell.onclick = () => {
        saved[d] = !saved[d];
        set(baseRef, saved);
        cell.classList.toggle("absent", saved[d]);
      };
      cal.appendChild(cell);
    }
  });
}
