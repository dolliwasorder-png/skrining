function myFunction() {
  document.getElementById("myDropdown").classList.toggle("show");
}

// Close the dropdown if the user clicks outside of it
window.onclick = function(e) {
  if (!e.target.matches('.dropbtn')) {
  var myDropdown = document.getElementById("myDropdown");
    if (myDropdown.classList.contains('show')) {
      myDropdown.classList.remove('show');
    }
  }
}

document.addEventListener('DOMContentLoaded', function() {
    const formBiodata = document.getElementById('biodata-form');
    const formKuesioner = document.getElementById('skrining-form');

    // Bagian untuk halaman biodata
    if (formBiodata) {
        formBiodata.addEventListener('submit', function(event) {
            event.preventDefault();

            const nama = document.getElementById('nama').value;
            const usia = document.getElementById('usia').value;
            const penanggungJawab = document.getElementById('penanggungJawab').value;
            
            const persetujuan1 = document.getElementById('persetujuan1').checked;
            const persetujuan2 = document.getElementById('persetujuan2').checked;
            const persetujuan3 = document.getElementById('persetujuan3').checked;
            const persetujuan4 = document.getElementById('persetujuan4').checked;
            
            // Memastikan semua checkbox sudah dicentang
            if (!persetujuan1 || !persetujuan2 || !persetujuan3 || !persetujuan4) {
                alert("Anda harus menyetujui semua pernyataan ini untuk melanjutkan.");
                return;
            }

            // Menyimpan data di local storage
            localStorage.setItem('namaAnak', nama);
            localStorage.setItem('usiaAnak', usia);
            localStorage.setItem('penanggungJawab', penanggungJawab);

            // Mengarahkan ke halaman kuesioner
            window.location.href = 'kuesioner.html';
        });
    }

    // Bagian untuk halaman kuesioner
    if (formKuesioner) {
        formKuesioner.addEventListener('submit', function(event) {
            event.preventDefault();

            const answers = document.querySelectorAll('input[type="radio"]:checked');
            let score = 0;

            answers.forEach(answer => {
                if (answer.value === 'ya') {
                    score++;
                }
            });

            localStorage.setItem('skriningScore', score);
            window.location.href = 'hasil.html';
        });
    }

    // Bagian untuk halaman hasil
    if (document.body.classList.contains('result-page')) {
        const score = localStorage.getItem('skriningScore');
        const nama = localStorage.getItem('namaAnak');
        const usia = localStorage.getItem('usiaAnak');
        const penanggungJawab = localStorage.getItem('penanggungJawab');
        const resultContainer = document.getElementById('result-container');
        let resultContent = '';
        
        // Dapatkan tanggal dan format secara otomatis
        const today = new Date();
        const formattedDate = today.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        if (score >= 4) {
            resultContent = `
                <h2>Hasil Skrining Awal: Perlu Konsultasi Lebih Lanjut</h2>
                <p><strong>Tanggal Pengisian:</strong> ${formattedDate}<br>
                <strong>Nama Anak:</strong> ${nama} (${usia} tahun)<br>
                <strong>Penanggung Jawab:</strong> ${penanggungJawab}</p>
                <p>Berdasarkan jawaban yang diberikan, terdapat beberapa indikasi yang perlu mendapatkan perhatian. Kami sangat menyarankan Anda untuk segera berkonsultasi dengan <strong>profesional medis atau psikolog anak</strong> untuk evaluasi lebih mendalam.</p>
                <p>Ingat, skrining ini bukan diagnosis. Langkah selanjutnya adalah langkah terbaik untuk memberikan dukungan yang tepat bagi anak Anda.</p>
            `;
        } else if (score >= 2) {
            resultContent = `
                <h2>Hasil Skrining Awal: Perhatikan Perkembangan Anak</h2>
                <p><strong>Tanggal Pengisian:</strong> ${formattedDate}<br>
                <strong>Nama Anak:</strong> ${nama} (${usia} tahun)<br>
                <strong>Penanggung Jawab:</strong> ${penanggungJawab}</p>
                <p>Skor Anda menunjukkan adanya beberapa area yang mungkin memerlukan perhatian lebih. Terus pantau perkembangan anak Anda dan jangan ragu untuk mencari informasi atau berkonsultasi dengan ahli jika ada kekhawatiran yang berlanjut.</p>
                <p>Konsultasi dengan pendidik atau terapis dapat memberikan wawasan berharga.</p>
            `;
        } else {
            resultContent = `
                <h2>Hasil Skrining Awal: Perkembangan Cukup Baik</h2>
                <p><strong>Tanggal Pengisian:</strong> ${formattedDate}<br>
                <strong>Nama Anak:</strong> ${nama} (${usia} tahun)<br>
                <strong>Penanggung Jawab:</strong> ${penanggungJawab}</p>
                <p>Berdasarkan jawaban Anda, tidak ada indikasi yang signifikan. Hal ini menunjukkan perkembangan anak Anda dalam kondisi yang cukup baik. Terus berikan stimulasi dan dukungan yang optimal.</p>
                <p>Meskipun demikian, skrining ini tidak menggantikan evaluasi profesional. Jika Anda memiliki kekhawatiran di masa depan, jangan ragu untuk mencari bantuan ahli.</p>
            `;
        }

        const fullContent = `
            ${resultContent}
            <div class="button-group">
                <a href="index.html" class="back-button">Kembali ke Halaman Utama</a>
                <button id="download-pdf-btn" class="submit-button">Unduh PDF</button>
            </div>
        `;

        resultContainer.innerHTML = fullContent;

        const downloadBtn = document.getElementById('download-pdf-btn');
        const backBtn = document.querySelector('.back-button');

        if (downloadBtn) {
            downloadBtn.addEventListener('click', function() {
                downloadBtn.style.display = 'none';
                backBtn.style.display = 'none';

                const content = resultContainer; 

                html2canvas(content, { 
                    scale: 2
                }).then(canvas => {
                    const imgData = canvas.toDataURL('image/png');
                    const pdf = new window.jspdf.jsPDF('p', 'mm', 'a4');
                    const imgProps = pdf.getImageProperties(imgData);
                    const pdfWidth = pdf.internal.pageSize.getWidth();
                    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

                    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                    pdf.save("Laporan_Skrining_ABK.pdf");

                    downloadBtn.style.display = 'block';
                    backBtn.style.display = 'block';
                });
            });
        }
    }
});