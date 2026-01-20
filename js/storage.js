function getFiles() {
  return JSON.parse(localStorage.getItem("files")) || [];
}

function saveFiles(data) {
  localStorage.setItem("files", JSON.stringify(data));
}
