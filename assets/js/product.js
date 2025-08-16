document.addEventListener("DOMContentLoaded", function () {
  // عناصر الـ Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.querySelector(".lightbox-img");
  const closeBtn = document.querySelector(".close-btn");
  const prevBtn = document.querySelector(".left-btn");
  const nextBtn = document.querySelector(".right-btn");

  const images = document.querySelectorAll(".card-img-top");
  let currentIndex = 0;

  images.forEach((img, index) => {
    img.addEventListener("click", (e) => {
      currentIndex = index;
      lightbox.style.display = "flex";
      lightboxImg.src = e.target.src;
    });
  });

function showImage(index) {
  if (index >= images.length) index = 0;
  if (index < 0) index = images.length - 1;
  currentIndex = index;
  lightboxImg.src = images[currentIndex].src;
}

prevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  showImage(currentIndex - 1);
});

nextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  showImage(currentIndex + 1);
});


  closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = "none";
    }
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.style.display === "flex") {
      if (e.key === "ArrowLeft") {
        showImage(currentIndex - 1);
      } else if (e.key === "ArrowRight") {
        showImage(currentIndex + 1);
      } else if (e.key === "Escape") {
        lightbox.style.display = "none";
      }
    }
  });
});
