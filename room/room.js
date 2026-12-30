(() => {
  const toast = document.getElementById("toast");
  let hideTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { toast.hidden = true; }, 2200);
  }

  document.querySelectorAll("[data-pending]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showToast(el.getAttribute("data-pending") || "待定入口");
    });
  });
})();
