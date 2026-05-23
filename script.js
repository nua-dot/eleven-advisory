// --- Animasi Navbar saat Scroll ---
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Database Wilayah ---
const wilayah = {
    "Aceh": ["Banda Aceh", "Lhokseumawe"],
    "Sumatera Utara": ["Medan", "Binjai", "Deli Serdang"],
    "Jawa Barat": ["Bandung", "Bekasi", "Bogor", "Depok"],
    "Jawa Tengah": ["Semarang", "Salatiga", "Solo"],
    "Jawa Timur": ["Surabaya", "Malang", "Sidoarjo"],
    "DKI Jakarta": ["Jakarta Pusat", "Jakarta Selatan", "Jakarta Barat", "Jakarta Timur", "Jakarta Utara"],
    "Bali": ["Denpasar", "Badung"]
};

// Elemen Pencarian Lokasi
const provSelect = document.getElementById('province-select');
const citySelect = document.getElementById('city-select');
const btnSearch = document.getElementById('btn-search-location');
const result = document.getElementById('consultant-result');

// Elemen Booking Form Lokasi
const bookProvSelect = document.getElementById('book-prov');
const bookCitySelect = document.getElementById('book-city');

// Fungsi mengisi dropdown Provinsi
function populateProvinces(selectElement) {
    Object.keys(wilayah).sort().forEach(p => {
        let opt = document.createElement('option');
        opt.value = p; opt.text = p;
        selectElement.appendChild(opt);
    });
}

// Fungsi update dropdown Kota berdasarkan Provinsi
function updateCities(provValue, citySelectElement) {
    citySelectElement.innerHTML = '<option value="">Pilih Kota</option>';
    if(provValue) {
        citySelectElement.disabled = false;
        wilayah[provValue].forEach(c => {
            let opt = document.createElement('option');
            opt.value = c; opt.text = c;
            citySelectElement.appendChild(opt);
        });
    } else {
        citySelectElement.disabled = true;
    }
}

// Inisialisasi Dropdown
populateProvinces(provSelect);
populateProvinces(bookProvSelect);

provSelect.addEventListener('change', function() { updateCities(this.value, citySelect); });
bookProvSelect.addEventListener('change', function() { updateCities(this.value, bookCitySelect); });

// Logika Tombol "Cari Konsultan"
btnSearch.addEventListener('click', () => {
    if(!citySelect.value) {
        alert("Mohon pilih provinsi dan kota Anda terlebih dahulu.");
        return;
    }
    
    result.style.display = 'block';
    
    // Tampilkan hasil dan tombol yang mengarah langsung ke Form Booking
    result.innerHTML = `
        <div class="consultant-profile">
            <img src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=150&q=80" alt="Konsultan Legal" style="width:100px; height:100px; border-radius:50%; object-fit:cover; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
            <div>
                <h4 style="color:var(--navy); font-size:1.4rem; margin-bottom:5px;">Tim Spesialis 11 Advisory</h4>
                <p style="margin-bottom:15px; color:var(--text-muted);">Siap mengamankan legalitas bisnis di area <strong>${citySelect.value}, ${provSelect.value}</strong>.</p>
                <button onclick="scrollToBooking()" class="btn btn-primary" style="padding:10px 20px; font-size:0.9rem;">Lanjut Jadwalkan Konsultasi</button>
            </div>
        </div>
    `;
});

// Fungsi untuk melempar data dari Search ke Form Booking
function scrollToBooking() {
    const targetProv = provSelect.value;
    const targetCity = citySelect.value;

    // Set value di formulir booking
    bookProvSelect.value = targetProv;
    updateCities(targetProv, bookCitySelect);
    bookCitySelect.value = targetCity;

    // Scroll ke bagian booking
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// --- Integrasi WhatsApp pada Form Booking ---
document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah reload halaman
    
    const name = document.getElementById('name').value;
    const waNumber = document.getElementById('whatsapp').value;
    const prov = document.getElementById('book-prov').value;
    const city = document.getElementById('book-city').value;
    const date = document.getElementById('date').value;
    const topic = document.getElementById('topic').value;

    // Format pesan WhatsApp
    const waText = `Halo Admin 11 Advisory, saya ingin menjadwalkan konsultasi.\n\n*Detail Booking:*\n- Nama: ${name}\n- No. WA: ${waNumber}\n- Lokasi: ${city}, ${prov}\n- Tanggal: ${date}\n- Topik: ${topic}\n\nMohon informasi ketersediaan tim spesialisnya. Terima kasih.`;
    
    // Ganti nomor di bawah ini dengan nomor WhatsApp Admin 11 Advisory (gunakan kode negara 62)
    const waLink = `https://wa.me/6281234567890?text=${encodeURIComponent(waText)}`;
    
    // Buka tab WhatsApp
    window.open(waLink, '_blank');
});
