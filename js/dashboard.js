// Function to update all dashboard data
function updateDashboard() {
  const files = getFiles(); // Always get fresh data from localStorage

  // Total Files
  document.getElementById("totalFiles").innerText = files.length;

  // Total Size
  const totalSize = files.reduce((sum, f) => sum + parseInt(f.ukuran), 0);
  document.getElementById("totalSize").innerText = totalSize.toLocaleString("id-ID") + " KB";

  // Calculate top category
  let categories = {};
  files.forEach((f) => {
    categories[f.kategori] = (categories[f.kategori] || 0) + 1;
  });

  let top = "-";
  let max = 0;
  for (let k in categories) {
    if (categories[k] > max) {
      max = categories[k];
      top = k;
    }
  }

  document.getElementById("topCategory").innerText = top;

  // Display category statistics
  const categoryStats = document.getElementById("categoryStats");
  if (Object.keys(categories).length > 0) {
    let html = '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">';

    for (let k in categories) {
      const count = categories[k];
      const percentage = ((count / files.length) * 100).toFixed(1);
      const icons = {
        Dokumen: "📄",
        Gambar: "🖼️",
        Video: "🎬",
        Audio: "🎵",
        Arsip: "📦",
      };
      const icon = icons[k] || "📁";

      html += `
        <div style="
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 20px;
          border-radius: 8px;
          text-align: center;
        ">
          <div style="font-size: 32px; margin-bottom: 10px;">${icon}</div>
          <h4 style="margin: 10px 0 5px 0; font-size: 16px;">${k}</h4>
          <p style="margin: 0; font-size: 20px; font-weight: bold;">${count} berkas</p>
          <p style="margin: 5px 0 0 0; opacity: 0.9; font-size: 12px;">${percentage}%</p>
        </div>
      `;
    }

    html += "</div>";
    categoryStats.innerHTML = html;
  } else {
    categoryStats.innerHTML = '<p style="text-align: center; color: #999;">Belum ada data. Mulai dengan menambahkan berkas baru!</p>';
  }
}

// Update dashboard saat halaman load
updateDashboard();

// Refresh dashboard setiap 1 detik untuk real-time update
setInterval(updateDashboard, 1000);

// Juga update saat user kembali ke halaman ini
document.addEventListener("visibilitychange", function () {
  if (!document.hidden) {
    updateDashboard();
  }
});
