// grade-controller.js
import { db } from './firebase_config.js';
import { collection, addDoc, updateDoc, deleteDoc, doc, getDocs } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
import { renderGradeTable } from './grade-view.js';

// Tambah Data Mahasiswa
export async function tambahMahasiswa(nama, nim, mataKuliah, nilai) {
    try {
        const docRef = await addDoc(collection(db, "mahasiswa"), {
            nama: nama,
            nim: nim,
            mataKuliah: mataKuliah,
            nilai: parseFloat(nilai),
            createdAt: new Date()
        });
        
        console.log("Data berhasil ditambahkan dengan ID: ", docRef.id);
        showMessage("Data mahasiswa berhasil ditambahkan!", "success");
        await loadMahasiswaData();
        return true;
    } catch (error) {
        console.error("Error menambahkan data: ", error);
        showMessage("Gagal menambahkan data: " + error.message, "error");
        return false;
    }
}

// Edit/Update Data Mahasiswa
export async function editMahasiswa(id, nama, nim, mataKuliah, nilai) {
    try {
        const mahasiswaRef = doc(db, "mahasiswa", id);
        await updateDoc(mahasiswaRef, {
            nama: nama,
            nim: nim,
            mataKuliah: mataKuliah,
            nilai: parseFloat(nilai),
            updatedAt: new Date()
        });
        
        console.log("Data berhasil diupdate");
        showMessage("Data mahasiswa berhasil diperbarui!", "success");
        await loadMahasiswaData();
        return true;
    } catch (error) {
        console.error("Error mengupdate data: ", error);
        showMessage("Gagal memperbarui data: " + error.message, "error");
        return false;
    }
}

// Hapus Data Mahasiswa
export async function hapusMahasiswa(id) {
    if (!confirm("Apakah Anda yakin ingin menghapus data ini?")) {
        return false;
    }
    
    try {
        await deleteDoc(doc(db, "mahasiswa", id));
        console.log("Data berhasil dihapus");
        showMessage("Data mahasiswa berhasil dihapus!", "success");
        await loadMahasiswaData();
        return true;
    } catch (error) {
        console.error("Error menghapus data: ", error);
        showMessage("Gagal menghapus data: " + error.message, "error");
        return false;
    }
}

// Load semua data mahasiswa
export async function loadMahasiswaData() {
    try {
        showLoading(true);
        const querySnapshot = await getDocs(collection(db, "mahasiswa"));
        const mahasiswaList = [];
        
        querySnapshot.forEach((doc) => {
            mahasiswaList.push({
                id: doc.id,
                ...doc.data()
            });
        });
        
        // Sort berdasarkan nama
        mahasiswaList.sort((a, b) => a.nama.localeCompare(b.nama));
        
        renderGradeTable(mahasiswaList);
        showLoading(false);
        return mahasiswaList;
    } catch (error) {
        console.error("Error mengambil data: ", error);
        showMessage("Gagal memuat data: " + error.message, "error");
        showLoading(false);
        return [];
    }
}

// Fungsi helper untuk menampilkan pesan
function showMessage(message, type) {
    const messageDiv = document.getElementById("message");
    if (messageDiv) {
        messageDiv.textContent = message;
        messageDiv.className = "message " + type;
        messageDiv.style.display = "block";
        
        setTimeout(() => {
            messageDiv.style.display = "none";
        }, 3000);
    }
}

// Fungsi helper untuk loading indicator
function showLoading(show) {
    const loadingDiv = document.getElementById("loading");
    if (loadingDiv) {
        loadingDiv.style.display = show ? "block" : "none";
    }
}