// grade-view.js
import { editMahasiswa, hapusMahasiswa } from './grade-controller.js';

export function renderGradeTable(mahasiswaList) {
    const tableBody = document.getElementById("gradeTableBody");
    const formRow = document.getElementById("formRow");
    
    if (!tableBody) {
        console.error("Table body tidak ditemukan");
        return;
    }
    
    // Clear table but keep form row
    tableBody.innerHTML = "";
    tableBody.appendChild(formRow);
    
    if (mahasiswaList.length === 0) {
        const emptyRow = document.createElement("tr");
        emptyRow.innerHTML = `
            <td colspan="7" style="text-align: center; padding: 20px;">
                Belum ada data mahasiswa. Klik tombol "Tambah Data" untuk menambah data.
            </td>
        `;
        tableBody.appendChild(emptyRow);
        return;
    }
    
    mahasiswaList.forEach((mahasiswa, index) => {
        const row = document.createElement("tr");
        row.className = "data-row";
        
        // Hitung grade berdasarkan nilai
        const grade = hitungGrade(mahasiswa.nilai);
        const gradeClass = getGradeClass(grade);
        
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${mahasiswa.nama}</td>
            <td>${mahasiswa.nim}</td>
            <td>${mahasiswa.mataKuliah}</td>
            <td>${mahasiswa.nilai}</td>
            <td><span class="badge ${gradeClass}">${grade}</span></td>
            <td class="action-buttons">
                <button class="btn-edit" onclick="window.editData('${mahasiswa.id}', '${escapeQuotes(mahasiswa.nama)}', '${mahasiswa.nim}', '${escapeQuotes(mahasiswa.mataKuliah)}', ${mahasiswa.nilai})">
                    ✏️
                </button>
                <button class="btn-delete" onclick="window.hapusData('${mahasiswa.id}')">
                    🗑️
                </button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

function escapeQuotes(str) {
    return str.replace(/'/g, "\\'").replace(/"/g, '\\"');
}

function hitungGrade(nilai) {
    if (nilai >= 85) return "A";
    if (nilai >= 70) return "B";
    if (nilai >= 60) return "C";
    if (nilai >= 50) return "D";
    return "E";
}

function getGradeClass(grade) {
    const gradeClasses = {
        'A': 'grade-a',
        'B': 'grade-b',
        'C': 'grade-c',
        'D': 'grade-d',
        'E': 'grade-e'
    };
    return gradeClasses[grade] || '';
}

// Setup form untuk tambah data
export function setupFormTambah() {
    const btnTambah = document.getElementById("btnTambah");
    const formRow = document.getElementById("formRow");
    const formTambah = document.getElementById("formTambah");
    const btnBatal = document.getElementById("btnBatal");
    
    if (btnTambah) {
        btnTambah.addEventListener("click", () => {
            // Hide all other form rows if any
            hideFormRow();
            
            // Show form at top
            formRow.style.display = "table-row";
            formTambah.reset();
            document.getElementById("formTitle").textContent = "Tambah Data Mahasiswa";
            document.getElementById("mahasiswaId").value = "";
            document.getElementById("btnSubmit").textContent = "💾 Simpan Data";
            
            // Focus on first input
            document.getElementById("nama").focus();
            
            // Scroll to form
            formRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }
    
    if (btnBatal) {
        btnBatal.addEventListener("click", () => {
            hideFormRow();
        });
    }
}

// Hide form row
function hideFormRow() {
    const formRow = document.getElementById("formRow");
    const formTambah = document.getElementById("formTambah");
    
    formRow.style.display = "none";
    formTambah.reset();
}

// Setup form untuk edit data
export function setupEditForm(id, nama, nim, mataKuliah, nilai) {
    const formRow = document.getElementById("formRow");
    const formTambah = document.getElementById("formTambah");
    
    // Show form
    formRow.style.display = "table-row";
    
    // Fill form with data
    document.getElementById("formTitle").textContent = "Edit Data Mahasiswa";
    document.getElementById("mahasiswaId").value = id;
    document.getElementById("nama").value = nama;
    document.getElementById("nim").value = nim;
    document.getElementById("mataKuliah").value = mataKuliah;
    document.getElementById("nilai").value = nilai;
    document.getElementById("btnSubmit").textContent = "💾 Update Data";
    
    // Focus on first input
    document.getElementById("nama").focus();
    
    // Scroll to form
    formRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

export { hideFormRow };