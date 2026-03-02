function showToast(message, type = "danger") {
  const toastEl = document.getElementById("liveToast");
  const toastMessage = document.getElementById("toastMessage");

  toastMessage.innerText = message;

  // Remove previous background classes
  toastEl.classList.remove("bg-danger", "bg-success", "bg-warning", "bg-info");

  // Remove previous text color classes
  toastEl.classList.remove("text-light", "text-dark");

  // Add background class
  toastEl.classList.add("bg-" + type);

  // Set text color based on type
  if (type === "danger" || type === "success") {
    toastEl.classList.add("text-light");
  } else if (type === "warning" || type === "info") {
    toastEl.classList.add("text-dark");
  }

  const toast = new bootstrap.Toast(toastEl, {
    delay: 3000,
    autohide: true
  });

  toast.show();
}