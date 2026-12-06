
function showPage(page) {

    const content = document.getElementById("content");

    if (page === "beranda") {

        content.innerHTML = `
            <section class="welcome">
                <h2>Selamat Datang di LUNAR 🌙</h2>
                <p>Catat dan pantau masa haid serta masa suci dengan lebih mudah.</p>
            </section>
        `;

    } else if (page === "kalender") {

        content.innerHTML = `
            <h2>Kalender</h2>
            <p>Fitur kalender akan segera hadir.</p>
        `;

    } else if (page === "catatan") {

        content.innerHTML = `
            <h2>Catatan Haid</h2>
            <p>Masukkan tanggal haid kamu di bawah ini.</p>

            <form id="formCatatan">

                <label for="tanggalMulai">Tanggal Mulai</label>
                <input type="date" id="tanggalMulai" required>

                <label for="tanggalSelesai">Tanggal Selesai</label>
                <input type="date" id="tanggalSelesai">

                <label for="keterangan">Keterangan</label>
                <textarea id="keterangan" placeholder="Tambahkan catatan (opsional)"></textarea>

                <button type="submit">Simpan Catatan</button>

            </form>

            <h3>Catatan Tersimpan</h3>
            <div id="daftarCatatan"></div>
        `;

        tampilkanCatatan();

        document.getElementById("formCatatan")
            .addEventListener("submit", simpanCatatan);

    } else if (page === "riwayat") {

        content.innerHTML = `
            <h2>Riwayat</h2>
            <p>Riwayat catatan akan ditampilkan di sini.</p>
        `;

    }

}


// Mengambil data catatan dari Local Storage
function ambilCatatan() {

    return JSON.parse(localStorage.getItem("catatanLunar")) || [];

}


// Menyimpan catatan baru
function simpanCatatan(event) {

    event.preventDefault();

    const tanggalMulai = document.getElementById("tanggalMulai").value;
    const tanggalSelesai = document.getElementById("tanggalSelesai").value;
    const keterangan = document.getElementById("keterangan").value;

    if (tanggalSelesai && tanggalSelesai < tanggalMulai) {
        alert("Tanggal selesai tidak boleh sebelum tanggal mulai.");
        return;
    }

    const catatan = ambilCatatan();

    catatan.push({
        tanggalMulai: tanggalMulai,
        tanggalSelesai: tanggalSelesai,
        keterangan: keterangan
    });

    localStorage.setItem("catatanLunar", JSON.stringify(catatan));

    alert("Catatan berhasil disimpan!");

    tampilkanCatatan();

    document.getElementById("formCatatan").reset();

}


// Menampilkan semua catatan
function tampilkanCatatan() {

    const daftar = document.getElementById("daftarCatatan");

    daftar.innerHTML = "";

    const catatan = ambilCatatan();

    if (catatan.length === 0) {
        daftar.textContent = "Belum ada catatan.";
        return;
    }

    catatan.forEach((item) => {

        const kartu = document.createElement("div");
        kartu.className = "catatan-card";

        const mulai = document.createElement("p");
        mulai.textContent = "Mulai: " + item.tanggalMulai;

        const selesai = document.createElement("p");
        selesai.textContent = item.tanggalSelesai
            ? "Selesai: " + item.tanggalSelesai
            : "Belum diisi";

        const keterangan = document.createElement("p");
        keterangan.textContent = "Keterangan: " + (item.keterangan || "-");

        kartu.append(mulai, selesai, keterangan);
        daftar.appendChild(kartu);

    });

}
