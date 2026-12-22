document.addEventListener("DOMContentLoaded", function () {
  const filterBulan = document.getElementById("filterBulan");
  const filterDropdown = document.getElementById("filterDropdownBulan");
  const currentMonth = document.getElementById("currentMonth");

  filterBulan.addEventListener("click", function (e) {
    e.stopPropagation();
    filterDropdown.style.display = filterDropdown.style.display === "block" ? "none" : "block";
  });

  window.pilihBulan = function (bulan) {
    currentMonth.textContent = bulan;
    filterDropdown.style.display = "none";
  };

  document.addEventListener("click", function (e) {
    if (!filterBulan.contains(e.target)) {
      filterDropdown.style.display = "none";
    }
  });
});
