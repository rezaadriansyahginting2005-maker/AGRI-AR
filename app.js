// AgriAR — katalog tepat 5 alat. File GLB berada di assets/models/.
const tools = [
  {
    code: "CANGKUL001",
    name: "Cangkul",
    source: "nurahmadeldio / Sketchfab",
    emoji: "⛏️",
    model: "assets/models/cangkul.glb",
    func: "Cangkul merupakan alat pertanian yang digunakan untuk menggali dan menggemburkan tanah, membersihkan rumput liar atau gulma, membuat lubang untuk menanam bibit, serta membentuk bedengan dan saluran air. Cangkul juga dapat digunakan untuk mencampurkan pupuk dengan tanah agar lebih subur dan siap ditanami.",
    usage:
      "Pegang gagang cangkul menggunakan kedua tangan dengan posisi tubuh yang seimbang. Angkat cangkul secukupnya, kemudian arahkan mata cangkul ke tanah dan tancapkan dengan tenaga tangan serta tubuh. Setelah itu, angkat dan balik tanah untuk menggemburkannya. Ulangi gerakan tersebut hingga tanah siap digunakan untuk bercocok tanam.",
  },
  {
    code: "ARIT002",
    name: "Arit",
    source: "Viktorkom / Sketchfab",
    emoji: "🌾",
    model: "assets/models/arit.glb",
    func: "Arit merupakan alat pertanian tradisional yang digunakan untuk memotong rumput, ilalang, ranting kecil, dan tanaman liar. Arit juga sering digunakan petani untuk memanen tanaman tertentu serta membersihkan area lahan pertanian agar tetap rapi dan mudah dikelola.",
    usage:
      "Pegang gagang arit dengan kuat menggunakan satu tangan, kemudian arahkan bagian mata pisau ke rumput atau tanaman yang ingin dipotong. Ayunkan arit secara perlahan dan terarah hingga tanaman terpotong. Lakukan gerakan berulang sesuai kebutuhan dengan tetap berhati-hati agar tidak melukai tangan atau bagian tubuh lainnya.",
  },
  {
    code: "SEKOP003",
    name: "Sekop",
    source: "tediuminteractive / Sketchfab",
    emoji: "🥄",
    model: "assets/models/sekop.glb",
    func: "Sekop merupakan alat pertanian yang digunakan untuk menggali, mengangkat, memindahkan, dan meratakan tanah, pasir, pupuk, maupun material lainnya. Sekop juga membantu petani memindahkan tanah ke dalam pot atau wadah serta membuat lubang untuk kegiatan penanaman.",
    usage:
      "Pegang gagang sekop dengan kedua tangan, kemudian arahkan bagian mata sekop ke tanah atau material yang ingin dipindahkan. Tekan sekop ke dalam tanah menggunakan tenaga kaki atau tangan, lalu angkat material secukupnya. Setelah itu, pindahkan dan tuangkan material ke tempat yang diinginkan. Ulangi langkah tersebut sesuai kebutuhan.",
  },
  {
    code: "GARU004",
    name: "Garu",
    source: "Quantum bit / Sketchfab",
    emoji: "🪴",
    model: "assets/models/garu.glb",
    func: "Garu merupakan alat pertanian yang digunakan untuk meratakan permukaan tanah, menghancurkan gumpalan tanah, mengumpulkan rumput liar, serta membersihkan sisa-sisa tanaman. Garu juga membantu mempersiapkan lahan agar lebih rata dan siap digunakan untuk kegiatan penanaman.",
    usage:
      "Pegang gagang garu dengan kedua tangan, kemudian letakkan bagian gigi garu pada permukaan tanah. Tarik atau dorong garu secara perlahan dan merata untuk menghancurkan gumpalan tanah, mengumpulkan rumput liar, atau meratakan permukaan lahan. Ulangi gerakan tersebut hingga kondisi tanah sesuai dengan kebutuhan penanaman.",
  },
  {
    code: "KNAPSACK005",
    name: "Pump Sprayer",
    source: "Pixman / Sketchfab",
    emoji: "💧",
    model: "assets/models/sprayer.glb",
    func: "Pump sprayer botol merupakan alat pertanian sederhana yang digunakan untuk menyemprotkan air, pupuk cair, pestisida, atau cairan perawatan tanaman dalam jumlah kecil. Alat ini membantu petani menyiram tanaman dan memberikan cairan secara merata, terutama pada tanaman hias, bibit, dan tanaman dalam pot.",
    usage:
      "Buka tutup botol, kemudian isi dengan air atau cairan sesuai kebutuhan dan petunjuk penggunaan. Pasang kembali kepala sprayer dengan rapat, lalu tekan tuas atau pelatuk penyemprot untuk mengeluarkan cairan. Arahkan nozzle ke bagian tanaman yang ingin disemprot dan atur pola semprotan sesuai kebutuhan. Setelah selesai, bersihkan botol dan nozzle agar tidak tersumbat.",
  },
];

const $ = (id) => document.getElementById(id);
let current = null;

function view(name) {
  $("v-beranda").hidden = name !== "beranda";
  $("v-pindai").hidden = name !== "pindai";
  $("v-katalog").hidden = name !== "katalog";
  $("detail").hidden = !(current && (name === "pindai" || name === "katalog"));
  $("n-beranda").classList.toggle("on", name === "beranda");
  $("n-pindai").classList.toggle("on", name === "pindai");
  $("n-katalog").classList.toggle("on", name === "katalog");
  if (name !== "pindai") stopScan();
  history.replaceState(null, "", "#" + name);
  window.scrollTo(0, 0);
}

function extractCode(raw) {
  const s = String(raw || "").trim();
  try {
    const t = new URL(s).searchParams.get("tool");
    if (t) return t;
  } catch (_) {}
  return s;
}

function show(raw, name) {
  const code = extractCode(raw).toUpperCase(); // sebelumnya: String(raw || "").trim().toUpperCase();
  const t = tools.find((x) => x.code === code);
  if (!t) {
    $("msg").textContent =
      Kode “${raw}” belum terdaftar. Pilih salah satu alat dari katalog.;
    return;
  }
  $("msg").textContent = "";
  document
    .querySelectorAll("#tools button")
    .forEach((b) => b.classList.toggle("on", b.dataset.c === t.code));
  current = t;
  if ($("v-beranda").hidden === false) view(name || "katalog");
  $("detail").hidden = false;
  $("d-name").textContent = ${t.emoji} ${t.name};
  $("d-code").textContent = t.code;
  $("d-func").textContent = t.func;
  $("d-use").textContent = t.usage;
  $("d-src").textContent = "Sumber model 3D: " + t.source;
  const mv = $("mv");
  mv.alt = "Model 3D " + t.name;
  mv.src = new URL(t.model, document.baseURI).href;
  $("detail").scrollIntoView({ behavior: "smooth", block: "start" });
}

let scanner = null;
async function startScan() {
  if (!window.Html5Qrcode) {
    $("msg").textContent =
      "Pemindai belum termuat. Periksa koneksi lalu muat ulang.";
    return;
  }
  scanner = new Html5Qrcode("reader");
  try {
    await scanner.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: { width: 230, height: 200 } },
      async (text) => {
        $("code").value = text.trim();
        await stopScan();
        show(text, "pindai");
      },
      () => {},
    );
    $("scan").hidden = true;
    $("stop").hidden = false;
    $("msg").textContent = "";
  } catch (_) {
    $("msg").textContent =
      "Kamera tidak bisa dibuka. Izinkan akses kamera, dan buka lewat HTTPS atau localhost.";
    scanner = null;
  }
}
async function stopScan() {
  if (scanner) {
    try {
      await scanner.stop();
      scanner.clear();
    } catch (_) {}
    scanner = null;
  }
  $("scan").hidden = false;
  $("stop").hidden = true;
}

document.addEventListener("DOMContentLoaded", () => {
  $("tools").innerHTML = tools
    .map(
      (t) =>
        <button data-c="${t.code}"><span class="em" aria-hidden="true">${t.emoji}</span><span><b>${t.name}</b><small>${t.code}</small></span></button>,
    )
    .join("");
  $("tools").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-c]");
    if (b) show(b.dataset.c, "katalog");
  });
  $("n-beranda").onclick = () => view("beranda");
  $("n-pindai").onclick = () => view("pindai");
  $("n-katalog").onclick = () => view("katalog");
  $("mulai").onclick = () => view("katalog");
  $("cari").onclick = () => show($("code").value, "pindai");
  $("code").addEventListener("keydown", (e) => {
    if (e.key === "Enter") show($("code").value, "pindai");
  });
  $("scan").onclick = startScan;
  $("stop").onclick = stopScan;
  $("mv").addEventListener("error", () => {
    $("msg").textContent =
      "Model gagal dimuat. Periksa file GLB dan jalur assets/models.";
  });
  const h = location.hash.slice(1);
  view(["pindai", "katalog"].includes(h) ? h : "beranda");
  const q = new URLSearchParams(location.search).get("tool");
  if (q) show(q, "katalog");
});
