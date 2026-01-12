/* ===============================
   AGENDA PENGINGAT - APP.JS FINAL
   =============================== */

let agendas = JSON.parse(localStorage.getItem("agendas")) || [];

const form = document.getElementById("agendaForm");
const listAgenda = document.getElementById("agendaList");

/* ===============================
   FORMAT TANGGAL INDONESIA
   =============================== */
function formatTanggalIndonesia(datetime) {
  const d = new Date(datetime);

  const hari = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
  const bulan = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];

  return `${hari[d.getDay()]}, ${d.getDate()} ${bulan[d.getMonth()]} ${d.getFullYear()} – ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;
}

/* ===============================
   SIMPAN DATA
   =============================== */
function saveData() {
  localStorage.setItem("agendas", JSON.stringify(agendas));
}

/* ===============================
   TAMPILKAN AGENDA
   =============================== */
function renderAgenda() {
  listAgenda.innerHTML = "";

  if (agendas.length === 0) {
    listAgenda.innerHTML = "<p>Tidak ada agenda</p>";
    return;
  }

  agendas.forEach((agenda, index) => {
    listAgenda.innerHTML += `
      <div class="agenda-item">
        <h3>${agenda.judul}</h3>
        <p>${agenda.deskripsi}</p>
        <p class="tanggal">
          ${formatTanggalIndonesia(agenda.waktu)}
        </p>
        <p>Status: ${agenda.selesai ? "✅ Selesai" : "⏳ Belum"}</p>
        <button onclick="toggleStatus(${index})">Selesai</button>
        <button onclick="hapusAgenda(${index})">Hapus</button>
      </div>
    `;
  });
}

/* ===============================
   TAMBAH AGENDA
   =============================== */
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const judul = document.getElementById("judul").value;
  const deskripsi = document.getElementById("deskripsi").value;
  const waktu = document.getElementById("waktu").value;

  agendas.push({
    judul,
    deskripsi,
    waktu,
    selesai: false
  });

  saveData();
  renderAgenda();
  form.reset();
});

/* ===============================
   SELESAI / BELUM
   =============================== */
function toggleStatus(index) {
  agendas[index].selesai = !agendas[index].selesai;
  saveData();
  renderAgenda();
}

/* ===============================
   HAPUS AGENDA
   =============================== */
function hapusAgenda(index) {
  if (confirm("Yakin hapus agenda?")) {
    agendas.splice(index, 1);
    saveData();
    renderAgenda();
  }
}

/* ===============================
   INIT
   =============================== */
renderAgenda();
