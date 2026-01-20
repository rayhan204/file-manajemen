let files = getFiles();
const list = document.getElementById("fileList");
const form = document.getElementById("fileForm");
const emptyState = document.getElementById("emptyState");
const fileTable = document.getElementById("fileTable");
const searchInput = document.getElementById("searchInput");
const filterKategori = document.getElementById("filterKategori");

// Update statistics
function updateStats() {
  const total = files.length;
  const totalSize = files.reduce((sum, f) => sum + parseInt(f.ukuran), 0);
  const avgSize = total > 0 ? Math.round(totalSize / total) : 0;

  document.getElementById("statTotal").innerText = total;
  document.getElementById("statSize").innerText = totalSize.toLocaleString("id-ID") + " KB";
  document.getElementById("statAvg").innerText = avgSize.toLocaleString("id-ID") + " KB";
}

// Render dengan filter dan search
function render() {
  let filteredFiles = files;

  // Filter by category
  if (filterKategori.value) {
    filteredFiles = filteredFiles.filter((f) => f.kategori === filterKategori.value);
  }

  // Search by name
  if (searchInput.value) {
    filteredFiles = filteredFiles.filter((f) => f.nama.toLowerCase().includes(searchInput.value.toLowerCase()));
  }

  list.innerHTML = "";

  if (filteredFiles.length === 0) {
    emptyState.style.display = "block";
    fileTable.style.display = "none";
  } else {
    emptyState.style.display = "none";
    fileTable.style.display = "table";

    filteredFiles.forEach((f, i) => {
      const originalIndex = files.indexOf(f);
      const icon = getFileIcon(f.kategori);
      list.innerHTML += `
        <tr>
          <td>${icon} ${f.nama}</td>
          <td><span style="background: #e8ecf1; padding: 4px 12px; border-radius: 4px; font-size: 12px;">${f.kategori}</span></td>
          <td>${formatSize(f.ukuran)}</td>
          <td>${f.tanggal}</td>
          <td>
            <div class="action-buttons">
              <button class="btn-edit" onclick="edit(${originalIndex})" title="Edit berkas">
                <i class="fas fa-edit"></i> Edit
              </button>
              <button class="btn-delete" onclick="hapus(${originalIndex})" title="Hapus berkas">
                <i class="fas fa-trash"></i> Hapus
              </button>
            </div>
          </td>
        </tr>
      `;
    });
  }
}

function getFileIcon(kategori) {
  const icons = {
    Dokumen: "📄",
    Gambar: "🖼️",
    Video: "🎬",
    Audio: "🎵",
    Arsip: "📦",
  };
  return icons[kategori] || "📁";
}

function formatSize(kb) {
  if (kb >= 1024) {
    return (kb / 1024).toFixed(2) + " MB";
  }
  return kb + " KB";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const index = document.getElementById("index").value;
  const file = {
    nama: document.getElementById("nama").value,
    kategori: document.getElementById("kategori").value,
    ukuran: document.getElementById("ukuran").value,
    tanggal: new Date().toLocaleDateString("id-ID"),
  };

  if (index === "") {
    files.push(file);
    showNotification("Berkas ditambahkan successfully!", "success");
  } else {
    files[index] = file;
    showNotification("Berkas diperbarui successfully!", "success");
  }

  saveFiles(files);
  form.reset();
  document.getElementById("index").value = "";
  updateStats();
  render();
});

function edit(i) {
  document.getElementById("index").value = i;
  document.getElementById("nama").value = files[i].nama;
  document.getElementById("kategori").value = files[i].kategori;
  document.getElementById("ukuran").value = files[i].ukuran;
  document.getElementById("nama").focus();
  window.scrollTo(0, 0);
}

function hapus(i) {
  if (confirm("Apakah Anda yakin ingin menghapus berkas ini?")) {
    const namaFile = files[i].nama;
    files.splice(i, 1);
    saveFiles(files);
    updateStats();
    render();
    showNotification(`"${namaFile}" telah dihapus`, "info");
  }
}

function resetFilter() {
  searchInput.value = "";
  filterKategori.value = "";
  render();
}

// Event listeners for search and filter
searchInput.addEventListener("input", render);
filterKategori.addEventListener("change", render);

// Notification function
function showNotification(message, type) {
  const notification = document.createElement("div");
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 6px;
    color: white;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    animation: slideIn 0.3s ease;
    z-index: 1000;
    background: ${type === "success" ? "#27ae60" : "#3498db"};
  `;
  notification.innerHTML = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add animations to style
const style = document.createElement("style");
style.innerHTML = `
  @keyframes slideIn {
    from { transform: translateX(400px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(400px); opacity: 0; }
  }
`;
document.head.appendChild(style);

// Initial render
updateStats();
render();
