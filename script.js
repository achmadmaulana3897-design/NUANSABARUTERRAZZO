document.addEventListener("DOMContentLoaded", function () {
  // Menampilkan seluruh bagian website yang sebelumnya tersembunyi
  const sections = document.querySelectorAll(".reveal");

  sections.forEach(function (section) {
    section.classList.add("visible");
  });

  // Menampilkan gambar setelah halaman dimuat
  const images = document.querySelectorAll("img");

  images.forEach(function (img) {
    img.loading = "eager";
  });
});
