// logic.js
import { tambahMahasiswa, editMahasiswa, hapusMahasiswa, loadMahasiswaData } from './grade-controller.js';
import { setupFormTambah, setupEditForm, hideFormRow } from './grade-view.js';

// Initialize aplikasi
document.addEventListener("DOMContentLoaded", async () => {
    console.log("Aplikasi dimulai...");
    
    // Setup form dan event listeners
    setupFormTambah();
    setupFormSubmit();
    
    // Load data awal
    await loadMahasiswaData();
    
    // Setup global functions untuk onclick handlers
    window.editData = editData;
    window.hapusData = hapusData;
});

// Setup form submit
function setupFormSubmit() {
    const formTambah = document.getElementById("formTambah");
    
    if (formTambah) {
        formTambah.addEventListener("submit", async (e) => {
            e.preventDefault();
            
            const id = document.getElementById("mahasiswaId").value;
            const nama = document.getElementById("nama").value.trim();
            const nim = document.getElementById("nim").value.trim();
            const mataKuliah = document.getElementById("mataKuliah").value.trim();
            const nilai = document.getElementById("nilai").value;
            
            // Validasi
            if (!nama || !nim || !mataKuliah || !nilai) {
                alert("⚠️ Semua field harus diisi!");
                return;
            }
            
            if (nilai < 0 || nilai > 100) {
                alert("⚠️ Nilai harus antara 0-100!");
                return;
            }
            
            // Disable submit button saat proses
            const btnSubmit = document.getElementById("btnSubmit");
            btnSubmit.disabled = true;
            btnSubmit.textContent = "⏳ Menyimpan...";
            
            // Tambah atau update
            let success;
            if (id) {
                success = await editMahasiswa(id, nama, nim, mataKuliah, nilai);
            } else {
                success = await tambahMahasiswa(nama, nim, mataKuliah, nilai);
            }
            
            // Enable button kembali
            btnSubmit.disabled = false;
            btnSubmit.textContent = id ? "💾 Update Data" : "💾 Simpan Data";
            
            if (success) {
                hideFormRow();
            }
        });
    }
}

// Function untuk edit data
function editData(id, nama, nim, mataKuliah, nilai) {
    setupEditForm(id, nama, nim, mataKuliah, nilai);
}

// Function untuk hapus data
async function hapusData(id) {
    await hapusMahasiswa(id);
}