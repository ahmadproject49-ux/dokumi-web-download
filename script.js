const downloadDialog = document.querySelector("#download-dialog");
const closeButton = downloadDialog.querySelector(".dialog-close");

function openDownloadGuide() {
  if (!downloadDialog.open) {
    downloadDialog.showModal();
    document.body.classList.add("dialog-open");
  }
}

function closeDownloadGuide() {
  downloadDialog.close();
  document.body.classList.remove("dialog-open");
}

document.querySelectorAll("[data-open-download]").forEach((button) => {
  button.addEventListener("click", openDownloadGuide);
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", closeDownloadGuide);
});

closeButton.addEventListener("click", closeDownloadGuide);

downloadDialog.addEventListener("click", (event) => {
  if (event.target === downloadDialog) closeDownloadGuide();
});

downloadDialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
});
