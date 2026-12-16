/* ============================================================
   FITUR TAMBAHAN: VIRTUAL LAB, SIMULASI SUS, CEK LISENSI
   ============================================================ */

/* ------------------------------------------------------------
   >>> PASTE LINK VIRTUAL LAB ANDA DI BAWAH INI <<<
   Contoh:
   const VIRTUAL_LAB_URL = "https://phet.colorado.edu/...";
   ------------------------------------------------------------ */
const VIRTUAL_LAB_URL = "https://makristalan2-spec.github.io/virtuallab/"; // <-- GANTI DENGAN LINK VIRTUAL LAB ANDA

/* ---------- Simulasi SUS Virtual Lab ---------- */
window.calcVlabSus = function () {
  const ease = document.getElementById("vlabEase");
  const comp = document.getElementById("vlabComp");
  if (!ease || !comp) return;

  const e = +ease.value;
  const c = +comp.value;

  const easeVal = document.getElementById("vlabEaseVal");
  const compVal = document.getElementById("vlabCompVal");
  if (easeVal) easeVal.textContent = e;
  if (compVal) compVal.textContent = c;

  // Estimasi skor: kemudahan menaikkan, kerumitan menurunkan
  let score = 50 + (e * 0.4) - (c * 0.3);
  score = Math.max(0, Math.min(100, score));

  const scoreEl = document.getElementById("vlabScore");
  const noteEl = document.getElementById("vlabNote");
  if (scoreEl) scoreEl.textContent = score.toFixed(1);
  if (noteEl) {
    let note = "Poor";
    if (score >= 86) note = "Excellent";
    else if (score >= 71) note = "Good / Di atas rata-rata (68)";
    else if (score >= 51) note = "OK / Marginal";
    else note = "Poor / Di bawah rata-rata";
    noteEl.textContent = note;
  }
};

/* ---------- Cek Lisensi Aset Virtual Lab ---------- */
window.calcVlabLic = function () {
  const lic = document.getElementById("vlabLic");
  const use = document.getElementById("vlabUse");
  const res = document.getElementById("vlabLicRes");
  if (!lic || !use || !res) return;

  const l = lic.value;
  const u = use.value; // noncomm | comm

  let msg = "";
  let ok = true;

  if (l === "CC0") {
    msg = "✅ CC0: bebas digunakan untuk komersial maupun nonkomersial, atribusi tidak diwajibkan.";
  } else if (l === "CC BY") {
    msg = "✅ CC BY: boleh digunakan komersial/nonkomersial dengan atribusi.";
  } else if (l === "CC BY-SA") {
    msg = "✅ CC BY-SA: boleh digunakan dengan atribusi; adaptasi harus berlisensi sama.";
  } else if (l === "CC BY-NC") {
    if (u === "comm") { ok = false; msg = "❌ CC BY-NC: TIDAK boleh untuk penggunaan komersial."; }
    else msg = "✅ CC BY-NC: boleh untuk nonkomersial dengan atribusi.";
  } else if (l === "CC BY-ND") {
    msg = "⚠️ CC BY-ND: boleh digunakan dengan atribusi, tetapi TIDAK boleh membagikan adaptasi.";
    if (u === "comm") msg += " Penggunaan komersial diperbolehkan asal tanpa adaptasi.";
  } else if (l === "CC BY-NC-ND") {
    if (u === "comm") { ok = false; msg = "❌ CC BY-NC-ND: TIDAK boleh komersial dan tidak boleh adaptasi."; }
    else msg = "⚠️ CC BY-NC-ND: nonkomersial, atribusi, tanpa adaptasi.";
  } else {
    msg = "ℹ️ Lisensi tidak dikenali. Periksa halaman lisensi asli.";
  }

  res.textContent = msg;
  res.style.borderLeft = ok ? "4px solid #2e7d32" : "4px solid #c62828";
};

/* ---------- Virtual Lab Link Handler ---------- */
document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("virtualLabBtn");
  const copyBtn = document.getElementById("copyVirtualLabBtn");
  const status = document.getElementById("virtualLabLinkStatus");

  if (btn) {
    btn.href = VIRTUAL_LAB_URL;
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener noreferrer");
  }
  if (status) {
    status.textContent = "Link tujuan: " + VIRTUAL_LAB_URL;
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async function () {
      try {
        await navigator.clipboard.writeText(VIRTUAL_LAB_URL);
        copyBtn.textContent = "✅ Link tersalin!";
        setTimeout(() => { copyBtn.textContent = "📋 Salin Link Virtual Lab"; }, 2000);
      } catch (err) {
        const temp = document.createElement("input");
        temp.value = VIRTUAL_LAB_URL;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        copyBtn.textContent = "✅ Link tersalin!";
        setTimeout(() => { copyBtn.textContent = "📋 Salin Link Virtual Lab"; }, 2000);
      }
    });
  }

  // Inisialisasi nilai awal simulasi
  if (typeof window.calcVlabSus === "function") window.calcVlabSus();
  if (typeof window.calcVlabLic === "function") window.calcVlabLic();
});