/* ============================================================
   ASISTEN AI KELOMPOK 13 — Berbasis Aturan & Kata Kunci
   ============================================================ */
(function () {
  'use strict';

  // ---------- Basis Pengetahuan (Knowledge Base) ----------
  const knowledgeBase = [
    {
      keywords: ['sus', 'system usability scale', 'usability', 'kegunaan'],
      answer:
        'SUS (System Usability Scale) adalah kuesioner 10 pernyataan untuk mengukur kegunaan sistem. ' +
        'Jawaban berskala 1–5 (Sangat Tidak Setuju hingga Sangat Setuju). ' +
        'Skor akhir dihitung dengan rumus khusus dan menghasilkan nilai 0–100. ' +
        'Semakin tinggi skornya, semakin baik usability sistem.'
    },
    {
      keywords: ['rumus', 'hitung', 'perhitungan', 'skor', 'formula'],
      answer:
        'Rumus skor SUS:\n' +
        '• Item ganjil (1,3,5,7,9): kontribusi = jawaban − 1\n' +
        '• Item genap (2,4,6,8,10): kontribusi = 5 − jawaban\n' +
        '• Skor akhir = (jumlah seluruh kontribusi) × 2,5\n\n' +
        'Contoh: jika total kontribusi = 28, maka skor SUS = 28 × 2,5 = 70.'
    },
    {
      keywords: ['hak cipta', 'copyright', 'cipta', 'karya', 'pemegang hak'],
      answer:
        'Hak cipta adalah hak eksklusif pencipta atas karya yang dilindungi. ' +
        'Di website ini, hak cipta dihormati dengan mencatat semua aset pihak ketiga ' +
        'beserta pencipta, sumber URL, dan lisensinya di menu "Registri Aset". ' +
        'Selalu berikan atribusi dan patuhi lisensi sebelum memakai karya orang lain.'
    },
    {
      keywords: ['creative commons', 'cc', 'lisensi', 'license', 'by', 'sa', 'nc', 'nd'],
      answer:
        'Creative Commons (CC) adalah lisensi terbuka yang memberi izin penggunaan karya dengan syarat tertentu:\n' +
        '• BY = wajib atribusi\n' +
        '• SA = ShareAlike (adaptasi pakai lisensi sama)\n' +
        '• NC = NonCommercial (nonkomersial)\n' +
        '• ND = NoDerivatives (tidak boleh diadaptasi)\n' +
        'Enam lisensi utama: CC BY, CC BY-SA, CC BY-ND, CC BY-NC, CC BY-NC-SA, CC BY-NC-ND. ' +
        'CC0 adalah pelepasan hak, bukan salah satu dari enam lisensi utama.'
    },
    {
      keywords: ['video', 'interaktif', 'checkpoint', 'kuis', 'menit'],
      answer:
        'Video interaktif memiliki checkpoint kuis setiap 1 menit (60, 120, 180, 240 detik). ' +
        'Saat video mencapai checkpoint, video otomatis berhenti dan menampilkan pertanyaan. ' +
        'Anda wajib menjawab dengan benar untuk melanjutkan video. ' +
        'Jika salah, pertanyaan akan diulang sampai benar.'
    },
    {
      keywords: ['data', 'simpan', 'localstorage', 'backup', 'cadangan', 'ekspor', 'csv', 'json'],
      answer:
        'Semua data (kuesioner, aset, tema) disimpan di localStorage browser Anda. ' +
        'Data tidak dikirim ke server dan tidak tersinkron otomatis antar perangkat. ' +
        'Gunakan tombol "Ekspor CSV" di halaman Hasil atau "Unduh cadangan data JSON" ' +
        'di Pengaturan untuk membuat cadangan. Anda juga bisa memulihkan dari file JSON.'
    },
    {
      keywords: ['responden', 'kuesioner', 'isi', 'mengisi', 'formulir'],
      answer:
        'Untuk mengisi kuesioner SUS: buka menu "Kuesioner SUS", isi nama responden (opsional), ' +
        'jawab 10 pernyataan dengan memilih angka 1–5, centang persetujuan, lalu klik "Kirim & hitung skor". ' +
        'Skor akan otomatis dihitung dan masuk ke riwayat pengujian.'
    },
    {
      keywords: ['aset', 'registri', 'catat', 'tambah aset', 'atribusi'],
      answer:
        'Di menu "Registri Aset" Anda dapat menambah, mengedit, mencari, dan menghapus aset digital. ' +
        'Setiap aset mencatat nama, pencipta, URL sumber, lisensi, dan catatan penggunaan. ' +
        'Anda juga bisa mengekspor registri ke CSV atau mengunduh laporannya.'
    },
    {
      keywords: ['hasil', 'grafik', 'chart', 'riwayat', 'interpretasi', 'label'],
      answer:
        'Menu "Hasil & Grafik" menampilkan jumlah responden, rata-rata skor SUS, interpretasi, ' +
        'rentang skor, grafik batang skor, dan tabel riwayat pengujian. ' +
        'Anda bisa mengekspor riwayat ke CSV atau menghapus semua data.'
    },
    {
      keywords: ['tema', 'gelap', 'terang', 'dark', 'mode', 'tampilan'],
      answer:
        'Anda dapat mengganti mode terang/gelap melalui tombol 🌙 di pojok kanan atas ' +
        'atau di menu "Pengaturan & PWA". Pilihan tema disimpan di browser sehingga ' +
        'tetap digunakan saat halaman dibuka kembali.'
    },
    {
      keywords: ['virtual lab', 'lab', 'simulasi', 'vlab'],
      answer:
        'Virtual Lab adalah halaman simulasi interaktif. Di menu "Virtual Lab" Anda bisa ' +
        'menggeser slider "Kemudahan & Konsistensi" dan "Kerumitan Alur" untuk melihat ' +
        'estimasi skor SUS secara langsung. Ada juga tombol untuk masuk ke Virtual Lab eksternal.'
    },
    {
      keywords: ['pwa', 'offline', 'aplikasi', 'install', 'pasang'],
      answer:
        'Website ini mendukung PWA (Progressive Web App) dan dapat digunakan offline. ' +
        'Data disimpan di localStorage. Gunakan fitur "Unduh cadangan data JSON" di Pengaturan ' +
        'untuk mencadangkan data Anda secara lokal.'
    },
    {
      keywords: ['laporan', 'pdf', 'dokumen', 'report'],
      answer:
        'Menu "Laporan" menampilkan preview laporan proyek website Kelompok 13 dalam format PDF. ' +
        'Anda dapat melihatnya langsung di halaman atau membukanya di tab baru untuk dibaca offline.'
    },
    {
      keywords: ['kelompok', '13', 'tentang', 'siapa', 'profil'],
      answer:
        'Website ini adalah media pembelajaran interaktif Kelompok 13 untuk pengujian SUS ' +
        '(System Usability Scale) dan pemahaman hak cipta. Fiturnya meliputi kuesioner SUS, ' +
        'perhitungan skor, grafik hasil, registri aset, panduan lisensi Creative Commons, ' +
        'video interaktif, virtual lab, dan asisten tanya jawab ini.'
    },
    {
      keywords: ['halo', 'hai', 'hi', 'hello', 'pagi', 'siang', 'sore', 'malam'],
      answer:
        'Halo! 👋 Saya asisten Kelompok 13. Silakan tanya tentang SUS, rumus perhitungan, ' +
        'hak cipta, Creative Commons, video interaktif, data, atau fitur lainnya.'
    },
    {
      keywords: ['terima kasih', 'makasih', 'thanks', 'thank you'],
      answer:
        'Sama-sama! 😊 Semoga membantu. Jika ada pertanyaan lain tentang SUS atau hak cipta, ' +
        'jangan ragu bertanya lagi.'
    },
    {
      keywords: ['bantuan', 'help', 'bingung', 'tidak tahu', 'gimana', 'bagaimana'],
      answer:
        'Saya bisa membantu menjawab pertanyaan seputar:\n' +
        '• SUS & rumus perhitungannya\n' +
        '• Hak cipta & lisensi Creative Commons\n' +
        '• Video interaktif & checkpoint kuis\n' +
        '• Penyimpanan data & backup\n' +
        '• Registri aset & atribusi\n' +
        '• Fitur website lainnya\n\n' +
        'Coba ketik kata kunci seperti "SUS", "rumus", "hak cipta", atau "video".'
    }
  ];

  // ---------- Fungsi Pencocokan ----------
  function findAnswer(userText) {
    const text = userText.toLowerCase().trim();
    if (!text) return null;

    let bestMatch = null;
    let bestScore = 0;

    for (const item of knowledgeBase) {
      let score = 0;
      for (const kw of item.keywords) {
        if (text.includes(kw.toLowerCase())) {
          score += kw.length; // kata kunci lebih panjang = bobot lebih tinggi
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = item;
      }
    }

    return bestMatch ? bestMatch.answer : null;
  }

  // ---------- Fungsi Utilitas ----------
  function getTime() {
    const d = new Date();
    return d.getHours().toString().padStart(2, '0') + ':' +
           d.getMinutes().toString().padStart(2, '0');
  }

  function scrollToBottom(box) {
    box.scrollTop = box.scrollHeight;
  }

  function addBubble(box, text, isUser) {
    const div = document.createElement('div');
    div.className = 'bubble' + (isUser ? ' user' : '');
    div.textContent = text;
    box.appendChild(div);
    scrollToBottom(box);
    return div;
  }

  // ---------- Inisialisasi ----------
  function initAssistant() {
    const chatBox = document.getElementById('chatMessages');
    const form = document.getElementById('chatForm');
    const input = document.getElementById('chatInput');
    const clearBtn = document.getElementById('clearChat');

    if (!chatBox || !form || !input) return;

    // Muat riwayat dari localStorage (opsional)
    const STORAGE_KEY = 'kg13_chat_history';
    let history = [];
    try {
      history = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (e) { history = []; }

    // Render riwayat
    if (history.length > 0) {
      chatBox.innerHTML = '';
      history.forEach(msg => addBubble(chatBox, msg.text, msg.user));
    }

    function saveHistory() {
      try {
        const bubbles = chatBox.querySelectorAll('.bubble');
        const arr = [];
        bubbles.forEach(b => {
          arr.push({ text: b.textContent, user: b.classList.contains('user') });
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(arr.slice(-50))); // maks 50
      } catch (e) {}
    }

    // ---------- Proses Pertanyaan ----------
    function handleQuestion(question) {
      const userBubble = addBubble(chatBox, question, true);
      saveHistory();

      // Indikator mengetik
      const typing = addBubble(chatBox, 'Asisten sedang mengetik…', false);
      typing.classList.add('typing');

      setTimeout(() => {
        typing.remove();
        const answer = findAnswer(question);

        if (answer) {
          addBubble(chatBox, answer, false);
        } else {
          addBubble(
            chatBox,
            'Maaf, saya belum menemukan jawaban untuk pertanyaan itu. 🤔\n\n' +
            'Coba gunakan kata kunci seperti: SUS, rumus, hak cipta, Creative Commons, ' +
            'video, checkpoint, data, aset, atau ketik "bantuan" untuk daftar topik.',
            false
          );
        }
        saveHistory();
        input.focus();
      }, 450);
    }

    // ---------- Submit Form ----------
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      input.value = '';
      handleQuestion(q);
    });

    // ---------- Bersihkan Percakapan ----------
    clearBtn.addEventListener('click', function () {
      chatBox.innerHTML = '';
      addBubble(
        chatBox,
        'Halo! Saya asisten Kelompok 13. Ada yang ingin ditanyakan tentang pengujian SUS, ' +
        'video interaktif, atau hak cipta?',
        false
      );
      localStorage.removeItem(STORAGE_KEY);
      input.focus();
    });

    // ---------- Auto-focus saat halaman asisten dibuka ----------
    // Pantau perubahan class pada section asisten
    const asistenSection = document.getElementById('asisten');
    if (asistenSection && 'MutationObserver' in window) {
      const observer = new MutationObserver(() => {
        if (asistenSection.classList.contains('active')) {
          setTimeout(() => input.focus(), 200);
        }
      });
      observer.observe(asistenSection, { attributes: true, attributeFilter: ['class'] });
    }
  }

  // Jalankan setelah DOM siap
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAssistant);
  } else {
    initAssistant();
  }
})();