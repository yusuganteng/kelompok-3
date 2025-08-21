document.addEventListener('DOMContentLoaded', () => {
    const inputKonteks = document.getElementById('input-konteks');
    const inputPertanyaan = document.getElementById('input-pertanyaan');
    const tombolCariJawaban = document.getElementById('tombol-cari-jawaban');
    const hasilJawaban = document.getElementById('hasil-jawaban');

    let model;

    async function loadModel() {
        hasilJawaban.innerHTML = '<p>Memuat model AI...</p>';
        tombolCariJawaban.disabled = true;
        try {
            model = await qna.load();
            hasilJawaban.innerHTML = '<p>Model siap. Masukkan teks dan pertanyaan.</p>';
            tombolCariJawaban.disabled = false;
        } catch (error) {
            console.error('Gagal memuat model:', error);
            hasilJawaban.innerHTML = '<p style="color: red;">Gagal memuat model AI. Periksa koneksi dan muat ulang.</p>';
        }
    }

    tombolCariJawaban.addEventListener('click', async () => {
        if (!model) return;

        const konteks = inputKonteks.value;
        const pertanyaan = inputPertanyaan.value;

        if (konteks.trim() === '' || pertanyaan.trim() === '') {
            hasilJawaban.innerHTML = '<p>Paragraf dan pertanyaan tidak boleh kosong.</p>';
            return;
        }

        hasilJawaban.innerHTML = '<p>Mencari jawaban...</p>';
        try {
            const answers = await model.findAnswers(pertanyaan, konteks);
            console.log('Jawaban ditemukan:', answers);

            if (answers && answers.length > 0) {
                hasilJawaban.innerHTML = `<p><strong>Jawaban:</strong> ${answers[0].text} (Skor: ${answers[0].score.toFixed(2)})</p>`;
            } else {
                hasilJawaban.innerHTML = '<p>Maaf, saya tidak dapat menemukan jawaban di dalam teks tersebut.</p>';
            }
        } catch (error) {
            console.error('Error finding answers:', error);
            hasilJawaban.innerHTML = '<p style="color: red;">Terjadi error saat mencari jawaban.</p>';
        }
    });

    loadModel();
});
