const SUPABASE_URL = "https://rswoxemnvmcgepvrndxy.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_wmDdUJeVC-If-MF0TwT4EQ_AXIVZTJ2";

const defaultMaterials = [
  {
    nomor: 1,
    judul: "Pengenalan Jaringan Komputer",
    isi: `Jaringan komputer adalah hubungan antara dua atau lebih perangkat yang saling terhubung untuk berbagi informasi, data, dan sumber daya.

Fungsi jaringan komputer:
1. Berbagi data dan file.
2. Berbagi perangkat seperti printer.
3. Mempermudah komunikasi.
4. Mengakses informasi.

Jenis jaringan berdasarkan jangkauan:
- PAN: Personal Area Network.
- LAN: Local Area Network.
- MAN: Metropolitan Area Network.
- WAN: Wide Area Network.`
  },
  {
    nomor: 2,
    judul: "Topologi Jaringan",
    isi: `Topologi jaringan adalah pola atau bentuk hubungan antarperangkat dalam suatu jaringan komputer.

Jenis topologi:
1. Bus: menggunakan satu kabel utama.
2. Star: semua perangkat terhubung ke switch pusat.
3. Ring: perangkat membentuk lingkaran.
4. Mesh: perangkat memiliki banyak jalur koneksi.
5. Tree: memiliki struktur bertingkat.

Pemilihan topologi disesuaikan dengan kebutuhan jaringan.`
  },
  {
    nomor: 3,
    judul: "IP Address dan Subnetting",
    isi: `IP Address adalah alamat numerik yang digunakan untuk mengidentifikasi perangkat dalam jaringan.

Jenis IP Address:
- IPv4
- IPv6

Subnetting adalah proses membagi jaringan menjadi beberapa jaringan yang lebih kecil.

Fungsi subnetting:
1. Mengatur alamat IP.
2. Mengoptimalkan penggunaan alamat.
3. Membagi jaringan sesuai kebutuhan.`
  },
  {
    nomor: 4,
    judul: "Perangkat Jaringan",
    isi: `Perangkat jaringan adalah alat yang digunakan untuk menghubungkan komputer dan perangkat lainnya.

Contohnya:
1. Router: menghubungkan jaringan yang berbeda.
2. Switch: menghubungkan perangkat dalam LAN.
3. Hub: meneruskan data ke semua port.
4. Modem: menghubungkan jaringan ke layanan internet.
5. Access Point: menyediakan koneksi nirkabel.`
  },
  {
    nomor: 5,
    judul: "Konfigurasi Router",
    isi: `Router merupakan perangkat yang mengatur lalu lintas data antarjaringan.

Konfigurasi router umumnya meliputi:
1. Mengatur alamat IP.
2. Mengatur gateway.
3. Mengatur DNS.
4. Mengatur DHCP.
5. Menguji koneksi jaringan.

Konfigurasi harus disesuaikan dengan topologi dan kebutuhan jaringan.`
  },
  {
    nomor: 6,
    judul: "Sistem Operasi Jaringan",
    isi: `Sistem operasi jaringan adalah sistem operasi yang dirancang untuk mengelola sumber daya dan layanan jaringan.

Contoh:
1. Ubuntu Server.
2. Debian.
3. Windows Server.
4. Red Hat Enterprise Linux.

Fungsinya antara lain mengelola pengguna, file, layanan jaringan, dan keamanan.`
  }
];

const SUPABASE_READY =
  SUPABASE_URL.startsWith("https://") &&
  SUPABASE_ANON_KEY.startsWith("sb_publishable_");

let materials = [...defaultMaterials];

async function loadMaterials() {
  if (!SUPABASE_READY || !window.supabase) {
    renderMaterials();
    return;
  }

  try {
    const db = window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_ANON_KEY
    );

    const { data, error } = await db
      .from("materi_tkj")
      .select("*")
      .order("nomor");

    if (error) throw error;
    if (data && data.length) materials = data;
  } catch (error) {
    console.error("Gagal mengambil materi:", error.message);
  }

  renderMaterials();
}

function renderMaterials() {
  const list = document.getElementById("materialList");

  list.innerHTML = "";

  materials.forEach((item) => {
    const card = document.createElement("article");
    card.className = "material-card";
    card.tabIndex = 0;

    const number = document.createElement("div");
    number.className = "card-number";
    number.textContent = String(item.nomor).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = item.judul;

    const description = document.createElement("p");
    description.textContent = item.isi.slice(0, 115) + "...";

    const more = document.createElement("span");
    more.className = "read-more";
    more.textContent = "Pelajari materi →";

    card.append(number, title, description, more);
    card.addEventListener("click", () => openMaterial(item));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter") openMaterial(item);
    });

    list.appendChild(card);
  });
}

function openMaterial(item) {
  document.getElementById("home").classList.add("hidden");
  document.getElementById("aboutPage").classList.add("hidden");
  document.getElementById("detailPage").classList.remove("hidden");

  document.getElementById("detailTitle").textContent = item.judul;
  document.getElementById("detailContent").textContent = item.isi;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showHome() {
  document.getElementById("home").classList.remove("hidden");
  document.getElementById("detailPage").classList.add("hidden");
  document.getElementById("aboutPage").classList.add("hidden");
}

function showAbout() {
  document.getElementById("home").classList.add("hidden");
  document.getElementById("detailPage").classList.add("hidden");
  document.getElementById("aboutPage").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("active");
}

loadMaterials();
