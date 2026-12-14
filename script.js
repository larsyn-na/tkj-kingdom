const SUPABASE_URL = "https://rswoxemnvmcgepvrndxy.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_wmDdUJeVC-If-MF0TwT4EQ_AXIVZTJ2";

let db = null;

if (
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("MASUKKAN") &&
  !SUPABASE_ANON_KEY.includes("MASUKKAN")
) {
  db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
  );
}

const materi = {
  materi1: `
    <h3>Pengertian</h3>
    <p>Perangkat jaringan adalah alat yang digunakan untuk
    menghubungkan komputer dengan perangkat lainnya agar
    dapat saling berkomunikasi.</p>

    <h3>Macam-macam Perangkat Jaringan</h3>
    <ul>
      <li><b>Router:</b> Menghubungkan jaringan yang berbeda.</li>
      <li><b>Switch:</b> Menghubungkan beberapa perangkat dalam satu jaringan LAN.</li>
      <li><b>Access Point:</b> Menyediakan koneksi jaringan tanpa kabel (Wi-Fi).</li>
      <li><b>Modem:</b> Menghubungkan jaringan ke layanan internet.</li>
      <li><b>NIC:</b> Komponen yang memungkinkan komputer terhubung ke jaringan.</li>
      <li><b>Kabel UTP:</b> Media penghantar data melalui kabel.</li>
    </ul>
  `,

  materi2: `
    <h3>Pengertian OSI Layer</h3>
    <p>OSI (Open Systems Interconnection) adalah model
    komunikasi jaringan yang memiliki tujuh lapisan.
    Setiap lapisan mempunyai fungsi masing-masing.</p>

    <h3>7 Lapisan OSI</h3>
    <ul>
      <li><b>7. Application:</b> Menyediakan layanan jaringan untuk aplikasi pengguna.</li>
      <li><b>6. Presentation:</b> Mengatur format, enkripsi, dan penerjemahan data.</li>
      <li><b>5. Session:</b> Mengatur sesi komunikasi.</li>
      <li><b>4. Transport:</b> Mengatur pengiriman data antar perangkat.</li>
      <li><b>3. Network:</b> Mengatur alamat logis dan rute data.</li>
      <li><b>2. Data Link:</b> Mengatur pengiriman frame dalam satu jaringan.</li>
      <li><b>1. Physical:</b> Mengirimkan bit melalui media fisik.</li>
    </ul>
  `,

  materi3: `
    <h3>Pengertian IP Address</h3>
    <p>IP Address adalah alamat numerik yang digunakan
    untuk mengenali perangkat dalam jaringan komputer.</p>

    <h3>Jenis IP Address</h3>
    <ul>
      <li><b>IPv4:</b> Menggunakan alamat 32 bit.</li>
      <li><b>IPv6:</b> Menggunakan alamat 128 bit.</li>
      <li><b>IP Private:</b> Digunakan dalam jaringan lokal.</li>
      <li><b>IP Public:</b> Digunakan untuk komunikasi melalui internet.</li>
    </ul>

    <h3>Contoh IPv4</h3>
    <p>192.168.1.1</p>

    <h3>Subnet Mask</h3>
    <p>Subnet mask digunakan untuk membedakan bagian
    network dan host pada alamat IP.</p>

    <h3>Contoh</h3>
    <p>IP Address: 192.168.1.10/24</p>
    <p>Subnet Mask: 255.255.255.0</p>
  `
};

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function loadMateri() {
  let data = null;

  if (db) {
    const { data: rows, error } = await db
      .from("materi_tkj")
      .select("*")
      .order("urutan", { ascending: true });

    if (!error && rows && rows.length > 0) {
      data = rows;
    } else if (error) {
      console.error("Supabase:", error.message);
    }
  }

  if (data) {
    const targets = {
      1: "content1",
      2: "content2",
      3: "content3"
    };

    data.forEach(item => {
      const target = document.getElementById(targets[item.urutan]);

      if (target) {
        target.innerHTML = item.isi_html || materi[`materi${item.urutan}`];
      }
    });
  } else {
    document.getElementById("content1").innerHTML = materi.materi1;
    document.getElementById("content2").innerHTML = materi.materi2;
    document.getElementById("content3").innerHTML = materi.materi3;
  }
}

loadMateri();
