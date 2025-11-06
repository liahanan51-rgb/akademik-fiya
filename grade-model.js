// grade-model.js
// Model untuk data mahasiswa

export class Mahasiswa {
    constructor(nama, nim, mataKuliah, nilai) {
        this.nama = nama;
        this.nim = nim;
        this.mataKuliah = mataKuliah;
        this.nilai = parseFloat(nilai);
        this.createdAt = new Date();
    }

    // Validasi data
    validate() {
        const errors = [];

        if (!this.nama || this.nama.trim() === '') {
            errors.push('Nama harus diisi');
        }

        if (!this.nim || this.nim.trim() === '') {
            errors.push('NIM harus diisi');
        }

        if (!this.mataKuliah || this.mataKuliah.trim() === '') {
            errors.push('Mata Kuliah harus diisi');
        }

        if (isNaN(this.nilai) || this.nilai < 0 || this.nilai > 100) {
            errors.push('Nilai harus antara 0-100');
        }

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }

    // Hitung grade berdasarkan nilai
    getGrade() {
        if (this.nilai >= 85) return 'A';
        if (this.nilai >= 70) return 'B';
        if (this.nilai >= 60) return 'C';
        if (this.nilai >= 50) return 'D';
        return 'E';
    }

    // Convert to plain object untuk Firestore
    toObject() {
        return {
            nama: this.nama,
            nim: this.nim,
            mataKuliah: this.mataKuliah,
            nilai: this.nilai,
            grade: this.getGrade(),
            createdAt: this.createdAt
        };
    }

    // Create from Firestore document
    static fromFirestore(doc) {
        const data = doc.data();
        const mahasiswa = new Mahasiswa(
            data.nama,
            data.nim,
            data.mataKuliah,
            data.nilai
        );
        mahasiswa.id = doc.id;
        mahasiswa.createdAt = data.createdAt?.toDate() || new Date();
        return mahasiswa;
    }
}