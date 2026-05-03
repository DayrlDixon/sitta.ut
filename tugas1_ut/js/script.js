// ========== LOGIN PAGE ==========
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        const user = dataPengguna.find(
            (u) => u.email === email && u.password === password
        );

        if (user) {
            localStorage.setItem('namaUser', user.nama);
            Swal.fire({
                title: 'Login Berhasil!',
                text: `Selamat datang, ${user.nama}!`,
                icon: 'success',
                confirmButtonText: 'Lanjutkan',
            }).then(() => window.location.href = 'dashboard.html');
        } else {
            Swal.fire({
                title: 'Login Gagal!',
                text: 'Email atau password salah. Silakan coba lagi.',
                icon: 'error',
                confirmButtonText: 'OK',
            });
        }
    });
}

// ========== LOGIN FORM HANDLING ==========
function setupLoginForm() {
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Validasi user dari dataPengguna
            const user = dataPengguna.find(u => 
                (u.email === username || u.nama === username) && u.password === password
            );
            
            if (user) {
                // Simpan info user ke session storage
                sessionStorage.setItem('currentUser', JSON.stringify(user));
                console.log('Login berhasil:', user.nama);
                alert('Login berhasil! Selamat datang ' + user.nama);
                window.location.href = 'dashboard.html';
            } else {
                alert('Username/Email atau Password salah!');
                console.warn('Login gagal - kredensial tidak valid');
            }
        });
    }
}

// Popup untuk lupa password dan buat akun baru
const forgetLink = document.getElementById('forgetLink');
const registerLink = document.getElementById('registerLink');
if (forgetLink) {
    forgetLink.addEventListener('click', (e) => {
        e.preventDefault();
        Swal.fire({
            title: 'Lupa Password?',
            text: 'Silakan hubungi admin UT untuk reset password.',
            icon: 'info'
        });
    });
}
if (registerLink) {
    registerLink.addEventListener('click', (e) => {
        e.preventDefault();
        Swal.fire({
            title: 'Buat Akun Baru',
            text: 'Kunjungi laman MyUT untuk membuat akun baru.',
            icon: 'question'
        });
    });
}

// ========== SEARCH & FILTER FUNCTIONALITY ==========
function setupSearchFilters() {
    const searchInputs = document.querySelectorAll('.search-input');
    const filterSelects = document.querySelectorAll('.filter-select');
    
    searchInputs.forEach(input => {
        input.addEventListener('keyup', function() {
            filterTable(this.value, 'search');
        });
    });
    
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            filterTable(this.value, 'filter');
        });
    });
}

function filterTable(value, type) {
    const tables = document.querySelectorAll('table');
    
    tables.forEach(table => {
        const rows = table.querySelectorAll('tbody tr');
        
        rows.forEach(row => {
            let shouldShow = true;
            
            if (type === 'search') {
                const text = row.textContent.toLowerCase();
                shouldShow = text.includes(value.toLowerCase());
            } else if (type === 'filter') {
                if (value === 'Semua Status') {
                    shouldShow = true;
                } else {
                    const statusCell = row.querySelector('.status');
                    if (statusCell) {
                        const status = statusCell.textContent.trim();
                        shouldShow = status.includes(value);
                    }
                }
            }
            
            row.style.display = shouldShow ? '' : 'none';
        });
    });
}

// ========== TABLE INTERACTIONS ==========
function setupTableInteractions() {
    const editButtons = document.querySelectorAll('.btn-small:not(.danger)');
    const deleteButtons = document.querySelectorAll('.btn-small.danger');
    
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            const id = row.querySelector('td').textContent;
            console.log('Edit item:', id);
            alert('Edit detail untuk: ' + id);
        });
    });
    
    deleteButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (confirm('Apakah Anda yakin ingin menghapus item ini?')) {
                const row = this.closest('tr');
                row.remove();
                console.log('Item deleted');
                alert('Item berhasil dihapus!');
            }
        });
    });
}

// ========== DASHBOARD PAGE ==========
const greeting = document.getElementById('greeting');
if (greeting) {
    const namaUser = localStorage.getItem('namaUser');
    const hour = new Date().getHours();
    let timeOfDay;
    if (hour < 11) {
        timeOfDay = 'Selamat Pagi';
    } else if (hour < 15) {
        timeOfDay = 'Selamat Siang';
    } else if (hour < 19) {
        timeOfDay = 'Selamat Sore';
    } else {
        timeOfDay = 'Selamat Malam';
    }

    greeting.textContent = namaUser ? `${timeOfDay}, ${namaUser}!\nSelamat datang di Dashboard SITTA UT` : `${timeOfDay}!`;
}

// ========== LOGOUT BUTTON ==========
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        Swal.fire({
            title: 'Yakin ingin logout?',
            text: 'Anda akan keluar dari sistem.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Logout',
            cancelButtonText: 'Batal'
        }).then((result) => {
            if (result.isConfirmed) {
                localStorage.removeItem('namaUser');
                Swal.fire({
                    title: 'Logout Berhasil',
                    text: 'Anda telah keluar dari sistem.',
                    icon: 'info',
                    confirmButtonText: 'OK'
                }).then(() => window.location.href = 'login.html');
            }
        });
    });
}

// ========== TRACKING PAGE ==========
const findBtn = document.getElementById('findBtn');
if (findBtn) {
    findBtn.addEventListener('click', () => {
        const doNumber = document.getElementById('inputDO').value.trim();
        const resultContainer = document.getElementById('trackingResult');

        if (!doNumber) {
            Swal.fire({
                title: 'Nomor DO Kosong',
                text: 'Masukkan Nomor DO terlebih dahulu.',
                icon: 'warning'
            });
            return;
        }

        const data = dataTracking[doNumber];
        if (!data) {
            Swal.fire({
                title: 'Data Tidak Ditemukan',
                text: `Nomor DO ${doNumber} tidak tersedia dalam sistem.`,
                icon: 'error'
            });
            return;
        }

        // Render tracking data
        let perjalananHTML = '';
        data.perjalanan.forEach(item => {
            perjalananHTML += `
        <li>
          <div class="timeline-dot"></div>
          <div class="timeline-info">
            <span class="timeline-time">${item.waktu}</span>
            <p class="timeline-text">${item.keterangan}</p>
          </div>
        </li>`;
        });

        resultContainer.innerHTML = `
      <div class="tracking-card">
        <h3>Detail Pengiriman</h3>
        <div class="tracking-info">
          <p><b>Nomor DO:</b> ${data.nomorDO}</p>
          <p><b>Nama:</b> ${data.nama}</p>
          <p><b>Status:</b> <span class="status">${data.status}</span></p>
          <p><b>Ekspedisi:</b> ${data.ekspedisi}</p>
          <p><b>Tanggal Kirim:</b> ${data.tanggalKirim}</p>
          <p><b>Kode Paket:</b> ${data.paket}</p>
          <p><b>Total Pembayaran:</b> ${data.total}</p>
        </div>

        <h4>Riwayat Perjalanan</h4>
        <ul class="timeline">
          ${perjalananHTML}
        </ul>
      </div>`;
    });
}

// ========== STOCK PAGE - DISPLAY BAHAN AJAR ==========
if (typeof dataBahanAjar !== 'undefined') {
    const tbody = document.querySelector('#tabelStok tbody');
    if (tbody) {
        const renderTable = () => {
            tbody.innerHTML = '';
            dataBahanAjar.forEach((item, index) => {
                const row = document.createElement('tr');
                row.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.kodeBarang}</td>
            <td>${item.namaBarang}</td>
            <td>${item.stok}</td>
            <td>${item.kodeLokasi}</td>
            <td>
                <a href="${item.cover}" target="_blank" class="btn-view">Lihat Cover</a>
            </td>
          `;
                tbody.appendChild(row);
            });
        };
        renderTable();

        const formTambah = document.getElementById('formTambah');
        if (formTambah) {
            formTambah.addEventListener('submit', e => {
                e.preventDefault();
                const kodeBarang = document.getElementById('kode').value;
                const namaBarang = document.getElementById('nama').value;
                const stok = document.getElementById('stok').value;
                const kodeLokasi = document.getElementById('lokasi').value;
                const cover = document.getElementById('cover').value;

                dataBahanAjar.push({ kodeBarang, namaBarang, stok, kodeLokasi, cover });
                renderTable();

                console.log(dataBahanAjar);

                Swal.fire({
                    title: 'Data Ditambahkan!',
                    text: 'Stok bahan ajar baru berhasil ditambahkan.',
                    icon: 'success',
                    timer: 2000,
                    showConfirmButton: false
                });

                e.target.reset();
            });
        }
    }
}

// ========== CHECK LOGIN STATUS ==========
function checkLoginStatus() {
    const namaUser = localStorage.getItem('namaUser');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (!namaUser && currentPage !== 'login.html' && currentPage !== '') {
        window.location.href = 'login.html';
    }
}

// Run check on page load
checkLoginStatus();
