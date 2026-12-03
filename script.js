
/* =========================================
   1. NAVIGATION MENU
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-menu a").forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("active");
        });
    });
}


/* =========================================
   2. PORTFOLIO SLIDER
========================================= */

const track = document.getElementById("sliderTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsContainer = document.getElementById("sliderDots");
const projects = document.querySelectorAll(".project-card");

let currentSlide = 0;

if (track && prevBtn && nextBtn && dotsContainer && projects.length > 0) {

    function getVisibleSlides() {
        return window.innerWidth <= 760 ? 1 : 3;
    }

    function getMaxSlide() {
        return Math.max(0, projects.length - getVisibleSlides());
    }

    function updateSlider() {
        const gap = 22;
        const cardWidth = projects[0].getBoundingClientRect().width;

        track.style.transform =
            `translateX(-${currentSlide * (cardWidth + gap)}px)`;

        const dots = dotsContainer.querySelectorAll("button");

        dots.forEach(function (dot, index) {
            dot.classList.toggle("active", index === currentSlide);
        });

        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide >= getMaxSlide();

        prevBtn.style.opacity = prevBtn.disabled ? "0.4" : "1";
        nextBtn.style.opacity = nextBtn.disabled ? "0.4" : "1";
    }

    function createDots() {
        dotsContainer.innerHTML = "";

        for (let i = 0; i <= getMaxSlide(); i++) {
            const dot = document.createElement("button");

            dot.setAttribute("aria-label", "Lihat slide " + (i + 1));

            dot.addEventListener("click", function () {
                currentSlide = i;
                updateSlider();
            });

            dotsContainer.appendChild(dot);
        }

        updateSlider();
    }

    prevBtn.addEventListener("click", function () {
        if (currentSlide > 0) {
            currentSlide--;
            updateSlider();
        }
    });

    nextBtn.addEventListener("click", function () {
        if (currentSlide < getMaxSlide()) {
            currentSlide++;
            updateSlider();
        }
    });

    window.addEventListener("resize", function () {
        currentSlide = Math.min(currentSlide, getMaxSlide());
        createDots();
    });

    createDots();
}


/* =========================================
   3. CONTACT FORM
========================================= */

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nama = document.getElementById("nama").value;

        formMessage.textContent =
            "Terima kasih, " + nama +
            "! Formulir berhasil diisi. Silakan hubungi perusahaan untuk tindak lanjut.";

        contactForm.reset();
    });
}



/* =========================================
   4. DATA DAN FITUR LAYANAN SIG CONSTRUCTION
========================================= */

const serviceCards = document.querySelectorAll(".service-card");
const serviceDetail = document.getElementById("serviceDetail");
const serviceDetailTitle = document.getElementById("serviceDetailTitle");
const serviceDetailDescription = document.getElementById("serviceDetailDescription");
const serviceFields = document.getElementById("serviceFields");
const closeServiceDetail = document.getElementById("closeServiceDetail");
const serviceOverlay = document.getElementById("serviceOverlay");

const rupiah = (angka) => new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
}).format(angka);

const rates = {
    konstruksi: {
        rumah: {
            ekonomis: [6500000, 8500000],
            menengah: [8500000, 11500000],
            atas: [11500000, 16000000]
        },
        kantor: {
            ekonomis: [8000000, 11000000],
            menengah: [11000000, 16000000],
            atas: [16000000, 23000000]
        },
        komersial: {
            ekonomis: [7500000, 10000000],
            menengah: [10000000, 15000000],
            atas: [15000000, 22000000]
        }
    },

    renovasi: {
        perbaikan: {
            ekonomis: [500000, 1500000],
            menengah: [1500000, 3000000],
            atas: [3000000, 5000000]
        },
        pembaruan: {
            ekonomis: [1500000, 3000000],
            menengah: [3000000, 6000000],
            atas: [6000000, 10000000]
        }
    },

    infrastruktur: {
        aspal: { unit: "m²", harga: [250000, 600000] },
        beton: { unit: "m²", harga: [750000, 1500000] },
        paving: { unit: "m²", harga: [250000, 450000] },
        drainase_batu: { unit: "m¹", harga: [800000, 1800000] },
        drainase_beton: { unit: "m¹", harga: [1500000, 3500000] },
        trotoar: { unit: "m²", harga: [350000, 800000] },
        utilitas: { unit: "m¹", harga: [1000000, 3000000] }
    },

    tenaga: [1500000, 2500000]
};


/* =========================================
   5. MEMBUKA DETAIL SETIAP LAYANAN
========================================= */

function showServiceForm(jenis) {

    const judul = {
        konstruksi: "Konstruksi Bangunan",
        renovasi: "Renovasi Bangunan",
        infrastruktur: "Pekerjaan Infrastruktur",
        konsultasi: "Konsultasi dan Perencanaan"
    };

    serviceDetailTitle.textContent = judul[jenis];
    serviceDetailDescription.textContent =
        "Lengkapi pilihan berikut untuk mendapatkan estimasi pekerjaan.";

    serviceFields.innerHTML = `
        <div class="renovation-detail-form">

            <h3 class="renovation-heading">Detail Kebutuhan Pekerjaan</h3>

            <div class="detail-form-grid" id="serviceFormFields">

                ${jenis === "konstruksi" ? `
                    <div class="detail-form-group">
                        <label>Jenis Bangunan</label>
                        <select id="buildingType">
                            <option value="">Pilih bangunan</option>
                            <option value="rumah">Rumah Tinggal</option>
                            <option value="kantor">Gedung Perkantoran</option>
                            <option value="komersial">Bangunan Komersial</option>
                            <option value="lainnya">Lainnya</option>
                        </select>
                    </div>

                    <div class="detail-form-group">
                        <label>Jenis Pekerjaan</label>
                        <select id="buildingWork">
                            <option value="">Pilih pekerjaan</option>
                            <option value="baru">Pembangunan Baru</option>
                            <option value="perluasan">Perluasan Bangunan</option>
                        </select>
                    </div>

                    <div class="detail-form-group">
                        <label>Luas Bangunan (m²)</label>
                        <input type="number" id="area" min="1" placeholder="Contoh: 100">
                    </div>

                    <div class="detail-form-group">
                        <label>Jumlah Lantai</label>
                        <input type="number" id="floors" min="1" placeholder="Contoh: 2">
                    </div>

                    <div class="detail-form-group">
                        <label>Kualitas Bangunan</label>
                        <select id="quality">
                            <option value="">Pilih kualitas</option>
                            <option value="ekonomis">Ekonomis</option>
                            <option value="menengah">Menengah</option>
                            <option value="atas">Menengah Atas</option>
                        </select>
                    </div>

                    <div class="detail-form-group">
                        <label>Sistem Pekerja</label>
                        <select id="worker">
                            <option value="">Pilih sistem</option>
                            <option value="penuh">Borongan Tenaga + Material</option>
                            <option value="tenaga">Borongan Tenaga Saja</option>
                            <option value="harian">Harian</option>
                        </select>
                    </div>
                ` : ""}

                ${jenis === "renovasi" ? `
                    <div class="detail-form-group">
                        <label>Jenis Renovasi</label>
                        <select id="renovationType">
                            <option value="">Pilih jenis</option>
                            <option value="pembaruan">Pembaruan</option>
                            <option value="perbaikan">Perbaikan</option>
                            <option value="pemeliharaan">Pemeliharaan</option>
                        </select>
                    </div>

                    <div class="detail-form-group">
                        <label>Bagian Bangunan</label>
                        <select id="renovationPart">
                            <option value="">Pilih bagian</option>
                            <option>Kamar Mandi</option>
                            <option>Dapur</option>
                            <option>Kamar Tidur</option>
                            <option>Ruang Tamu</option>
                            <option>Atap / Plafon</option>
                            <option>Lantai / Dinding</option>
                            <option>Seluruh Bangunan</option>
                            <option>Lainnya</option>
                        </select>
                    </div>

                    <div class="detail-form-group">
                        <label>Luas Area (m²)</label>
                        <input type="number" id="area" min="1" placeholder="Contoh: 20">
                    </div>

                    <div class="detail-form-group">
                        <label>Kualitas Pekerjaan</label>
                        <select id="quality">
                            <option value="">Pilih kualitas</option>
                            <option value="ekonomis">Ekonomis</option>
                            <option value="menengah">Menengah</option>
                            <option value="atas">Menengah Atas</option>
                        </select>
                    </div>

                    <div class="detail-form-group">
                        <label>Sistem Pekerja</label>
                        <select id="worker">
                            <option value="">Pilih sistem</option>
                            <option value="borongan">Borongan Renovasi</option>
                            <option value="tenaga">Borongan Tenaga Saja</option>
                            <option value="harian">Harian</option>
                        </select>
                    </div>
                ` : ""}

                ${jenis === "infrastruktur" ? `
                    <div class="detail-form-group full-width">
                        <label>Jenis Pekerjaan Infrastruktur</label>
                        <select id="infraType">
                            <option value="">Pilih pekerjaan</option>
                            <option value="aspal">Jalan Aspal</option>
                            <option value="beton">Jalan Beton</option>
                            <option value="paving">Jalan Paving Block</option>
                            <option value="drainase_batu">Drainase Pasangan Batu</option>
                            <option value="drainase_beton">Drainase Beton Bertulang</option>
                            <option value="trotoar">Trotoar</option>
                            <option value="utilitas">Saluran Utilitas</option>
                            <option value="lainnya">Infrastruktur Lainnya</option>
                        </select>
                    </div>

                    <div class="detail-form-group">
                        <label>Volume Pekerjaan</label>
                        <input type="number" id="volume" min="1" placeholder="Masukkan volume">
                    </div>
                ` : ""}

                ${jenis === "konsultasi" ? `
                    ${jenis === "konsultasi" ? `
    <div class="detail-form-group full-width">
        <label>Pilih Layanan</label>
        <select id="consultType">
            <option value="">Pilih layanan</option>
            <option value="konsultasi">Konsultasi Bangunan</option>
            <option value="desain">Desain Bangunan</option>
            <option value="perencanaan">Perencanaan Proyek</option>
            <option value="rab">Pembuatan RAB</option>
            <option value="pengawasan">Pengawasan Proyek</option>
        </select>
    </div>

    <div class="detail-form-group full-width" id="consultAmountGroup" hidden>
        <label id="consultAmountLabel">Luas Bangunan / Nilai Proyek</label>
        <input type="number" id="consultAmount" min="1"
            placeholder="Masukkan jumlah">
    </div>
` : ""}
                ` : ""}

                <div class="detail-form-group full-width">
                    <label>Keterangan Tambahan</label>
                    <textarea id="description" rows="3"
                        placeholder="Jelaskan kebutuhan pekerjaan Anda..."></textarea>
                </div>

            </div>

            <p class="detail-form-note">
                *Estimasi merupakan perkiraan awal. Harga akhir mengikuti
                survei lokasi, spesifikasi, dan kesepakatan.
            </p>

            <div id="serviceEstimate" class="renovation-estimate">
                <h4>Estimasi Biaya</h4>
                <p>Lengkapi pilihan untuk melihat estimasi biaya.</p>
            </div>

        </div>
    `;

    const estimate = document.getElementById("serviceEstimate");

    function makeQuoteButton() {
        if (document.getElementById("requestQuote")) return;

        estimate.insertAdjacentHTML("beforeend", `
            <button type="button" id="requestQuote"
                class="renovation-quote-button">
                Ajukan Penawaran →
            </button>
        `);

        document.getElementById("requestQuote").addEventListener("click", showQuoteForm);
    }


    /* =====================================
       PERHITUNGAN KONSTRUKSI
    ===================================== */

    if (jenis === "konstruksi") {

        const inputs = ["buildingType", "buildingWork", "area", "floors", "quality", "worker"];

        inputs.forEach(id => {
            document.getElementById(id).addEventListener("change", calculate);
            document.getElementById(id).addEventListener("input", calculate);
        });

        function calculate() {
            const type = document.getElementById("buildingType").value;
            const work = document.getElementById("buildingWork").value;
            const area = Number(document.getElementById("area").value);
            const quality = document.getElementById("quality").value;
            const worker = document.getElementById("worker").value;

            if (!type || !work || !area || area <= 0 || !quality || !worker) {
                estimate.innerHTML = "<h4>Estimasi Biaya</h4><p>Lengkapi seluruh pilihan untuk melihat estimasi.</p>";
                return;
            }

            if (type === "lainnya" || worker === "harian") {
                estimate.innerHTML = "<h4>Estimasi Biaya</h4><p>Pekerjaan ini memerlukan perhitungan dan konfirmasi perusahaan.</p><span class='estimate-status'>Memerlukan penawaran</span>";
                makeQuoteButton();
                return;
            }

            const rate = worker === "tenaga"
                ? rates.tenaga
                : rates.konstruksi[type][quality];

            const min = area * rate[0];
            const max = area * rate[1];

            estimate.innerHTML = `
                <h4>Estimasi Biaya Konstruksi</h4>
                <p class="estimate-label">${worker === "tenaga" ? "Borongan tenaga saja" : "Borongan tenaga dan material"}</p>
                <div class="estimate-price">${rupiah(min)} – ${rupiah(max)}</div>
                <p class="estimate-detail">
                    Luas: ${area} m²<br>
                    Jumlah lantai: ${document.getElementById("floors").value}<br>
                    Jenis pekerjaan: ${work === "baru" ? "Pembangunan Baru" : "Perluasan Bangunan"}<br>
                    Material: ${worker === "tenaga" ? "Disediakan pelanggan" : "SIG Construction"}
                </p>
                <span class="estimate-status">Estimasi awal, harga final setelah survei.</span>
            `;
            makeQuoteButton();
        }
    }


    /* =====================================
       PERHITUNGAN RENOVASI
    ===================================== */

    if (jenis === "renovasi") {

        ["renovationType", "renovationPart", "area", "quality", "worker"].forEach(id => {
            document.getElementById(id).addEventListener("change", calculate);
            document.getElementById(id).addEventListener("input", calculate);
        });

        function calculate() {
            const type = document.getElementById("renovationType").value;
            const part = document.getElementById("renovationPart").value;
            const area = Number(document.getElementById("area").value);
            const quality = document.getElementById("quality").value;
            const worker = document.getElementById("worker").value;

            if (!type || !part || !area || area <= 0 || !quality || !worker) {
                estimate.innerHTML = "<h4>Estimasi Biaya Renovasi</h4><p>Lengkapi seluruh pilihan untuk melihat estimasi.</p>";
                return;
            }

            if (type === "pemeliharaan" || worker === "harian") {
                estimate.innerHTML = "<h4>Estimasi Biaya Renovasi</h4><p>Tarif pekerjaan ini perlu dikonfirmasi melalui survei.</p><span class='estimate-status'>Memerlukan penawaran</span>";
                makeQuoteButton();
                return;
            }

            const rate = worker === "tenaga"
                ? rates.tenaga
                : rates.renovasi[type][quality];

            const min = area * rate[0];
            const max = area * rate[1];

            estimate.innerHTML = `
                <h4>Estimasi Biaya Renovasi</h4>
                <p class="estimate-label">${worker === "tenaga" ? "Borongan tenaga saja" : "Kisaran tarif renovasi"}</p>
                <div class="estimate-price">${rupiah(min)} – ${rupiah(max)}</div>
                <p class="estimate-detail">
                    Jenis renovasi: ${type}<br>
                    Bagian bangunan: ${part}<br>
                    Luas area: ${area} m²<br>
                    Kualitas: ${quality}<br>
                    Material: ${worker === "tenaga" ? "Disediakan pelanggan" : "Cakupan material perlu dikonfirmasi"}
                </p>
                <span class="estimate-status">Estimasi awal. Cakupan material dan harga akhir dikonfirmasi saat survei.</span>
            `;
            makeQuoteButton();
        }
    }


    /* =====================================
       PERHITUNGAN INFRASTRUKTUR
    ===================================== */

    if (jenis === "infrastruktur") {

        ["infraType", "volume"].forEach(id => {
            document.getElementById(id).addEventListener("change", calculate);
            document.getElementById(id).addEventListener("input", calculate);
        });

        function calculate() {
            const type = document.getElementById("infraType").value;
            const volume = Number(document.getElementById("volume").value);

            if (!type || !volume || volume <= 0) {
                estimate.innerHTML = "<h4>Estimasi Biaya Infrastruktur</h4><p>Masukkan jenis dan volume pekerjaan.</p>";
                return;
            }

            if (!rates.infrastruktur[type]) {
                estimate.innerHTML = "<h4>Estimasi Biaya Infrastruktur</h4><p>Tarif pekerjaan ini belum tersedia. Silakan ajukan penawaran.</p>";
                makeQuoteButton();
                return;
            }

            const data = rates.infrastruktur[type];
            const min = volume * data.harga[0];
            const max = volume * data.harga[1];

            estimate.innerHTML = `
                <h4>Estimasi Biaya Infrastruktur</h4>
                <div class="estimate-price">${rupiah(min)} – ${rupiah(max)}</div>
                <p class="estimate-detail">
                    Volume pekerjaan: ${volume} ${data.unit}<br>
                    Jenis pekerjaan: ${type.replaceAll("_", " ")}<br>
                    Satuan harga: ${data.unit}
                </p>
                <span class="estimate-status">Estimasi awal, harga akhir setelah survei.</span>
            `;
            makeQuoteButton();
        }
    }


  /* =====================================
   KONSULTASI DAN PERENCANAAN
===================================== */

if (jenis === "konsultasi") {

    const consultType = document.getElementById("consultType");
    const amountGroup = document.getElementById("consultAmountGroup");
    const amountInput = document.getElementById("consultAmount");
    const amountLabel = document.getElementById("consultAmountLabel");

    consultType.addEventListener("change", calculateConsultation);
    amountInput.addEventListener("input", calculateConsultation);

    function calculateConsultation() {

        const type = consultType.value;
        const amount = Number(amountInput.value);

        if (!type) {
            amountGroup.hidden = true;
            estimate.innerHTML = `
                <h4>Estimasi Biaya</h4>
                <p>Pilih layanan yang dibutuhkan.</p>
            `;
            return;
        }

        if (type === "konsultasi" || type === "rab") {
            amountGroup.hidden = true;
        } else {
            amountGroup.hidden = false;
        }

        const consultationRates = {
            konsultasi: [300000, 750000],
            desain: [50000, 150000],
            perencanaan: [0.01, 0.03],
            rab: [3000000, 15000000],
            pengawasan: [0.025, 0.055]
        };

        const names = {
            konsultasi: "Konsultasi Bangunan",
            desain: "Desain Bangunan",
            perencanaan: "Perencanaan Proyek",
            rab: "Pembuatan RAB",
            pengawasan: "Pengawasan Proyek"
        };

        let min;
        let max;
        let unit;

        if (type === "konsultasi") {
            min = consultationRates.konsultasi[0];
            max = consultationRates.konsultasi[1];
            unit = "per sesi";
        }

        else if (type === "rab") {
            min = consultationRates.rab[0];
            max = consultationRates.rab[1];
            unit = "per dokumen";
        }

        else {
            if (type === "desain") {
                amountLabel.textContent = "Luas Bangunan (m²)";
                amountInput.placeholder = "Contoh: 100";
                unit = "m²";
            } else {
                amountLabel.textContent = "Nilai Anggaran Proyek (Rp)";
                amountInput.placeholder = "Contoh: 500000000";
                unit = "nilai proyek";
            }

            if (!amount || amount <= 0) {
                estimate.innerHTML = `
                    <h4>${names[type]}</h4>
                    <p>Masukkan ${type === "desain" ? "luas bangunan" : "nilai anggaran proyek"} untuk melihat estimasi.</p>
                `;
                return;
            }

            min = amount * consultationRates[type][0];
            max = amount * consultationRates[type][1];
        }

        estimate.innerHTML = `
            <h4>Estimasi Biaya ${names[type]}</h4>

            <div class="estimate-price">
                ${rupiah(min)} – ${rupiah(max)}
            </div>

            <p class="estimate-detail">
                Layanan: ${names[type]}<br>
                Satuan perhitungan: ${unit}
                ${type === "desain" ? `<br>Luas bangunan: ${amount} m²` : ""}
                ${type === "perencanaan" || type === "pengawasan"
                    ? `<br>Nilai proyek: ${rupiah(amount)}`
                    : ""}
            </p>

            <span class="estimate-status">
                Estimasi awal berdasarkan acuan tarif pasar.
                Harga final mengikuti lingkup dan kesepakatan pekerjaan.
            </span>
        `;

        makeQuoteButton();
    }
}
    /* =====================================
       FORM PENGAJUAN PENAWARAN
    ===================================== */

    function showQuoteForm() {
        document.getElementById("quoteForm")?.remove();

        serviceFields.insertAdjacentHTML("beforeend", `
            <form id="quoteForm" class="renovation-quote-form">
                <h3>Formulir Pengajuan Penawaran</h3>

                <div class="detail-form-grid">
                    <div class="detail-form-group">
                        <label>Nama Lengkap</label>
                        <input id="quoteName" required placeholder="Nama Anda">
                    </div>

                    <div class="detail-form-group">
                        <label>Nomor WhatsApp</label>
                        <input id="quotePhone" type="tel" required placeholder="08xxxxxxxxxx">
                    </div>

                    <div class="detail-form-group full-width">
                        <label>Lokasi Proyek</label>
                        <input id="quoteLocation" required placeholder="Alamat proyek">
                    </div>

                    <div class="detail-form-group full-width">
                        <label>Catatan Tambahan</label>
                        <textarea id="quoteNotes" rows="3" placeholder="Catatan tambahan (opsional)"></textarea>
                    </div>
                </div>

                <button type="submit" class="renovation-quote-button">
                    Lanjutkan ke WhatsApp →
                </button>
            </form>
        `);

        document.getElementById("quoteForm").addEventListener("submit", function (event) {
            event.preventDefault();

            const nama = document.getElementById("quoteName").value.trim();
            const telepon = document.getElementById("quotePhone").value.trim();
            const lokasi = document.getElementById("quoteLocation").value.trim();
            const catatan = document.getElementById("quoteNotes").value.trim();
            const detail = document.getElementById("serviceFormFields");
            const estimasi = estimate.innerText;

            const pesan = `
PENGAJUAN PENAWARAN SIG CONSTRUCTION

Nama: ${nama}
WhatsApp: ${telepon}
Lokasi proyek: ${lokasi}

Layanan: ${judul[jenis]}
Detail pilihan:
${detail.innerText}

Estimasi:
${estimasi}

Catatan:
${catatan || "-"}

Mohon informasi lebih lanjut mengenai penawaran pekerjaan ini.
            `.trim();

            const nomorWhatsApp = "6285640056614";

            window.open(
                "https://wa.me/" + nomorWhatsApp + "?text=" + encodeURIComponent(pesan),
                "_blank"
            );
        });

        document.getElementById("quoteForm").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}


/* =========================================
   6. HUBUNGKAN KARTU LAYANAN
========================================= */

if (
    serviceCards.length &&
    serviceDetail &&
    serviceDetailTitle &&
    serviceDetailDescription &&
    serviceFields
) {
    serviceCards.forEach(function (card) {
        card.addEventListener("click", function (event) {
            if (event.target.closest("a")) event.preventDefault();

            const jenis = card.dataset.service;

            if (!["konstruksi", "renovasi", "infrastruktur", "konsultasi"].includes(jenis)) {
                return;
            }

            showServiceForm(jenis);
            serviceDetail.hidden = false;
        });
    });
}


/* =========================================
   7. TUTUP POP-UP LAYANAN
========================================= */

function closeServiceModal() {
    if (serviceDetail) serviceDetail.hidden = true;
}

if (closeServiceDetail) {
    closeServiceDetail.addEventListener("click", closeServiceModal);
}

if (serviceOverlay) {
    serviceOverlay.addEventListener("click", closeServiceModal);
}
