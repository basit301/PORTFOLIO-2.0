let currentIndex = 0;
const slider = document.getElementById('slider');
const totalSlides = document.querySelectorAll('.slide').length;

function moveSlide(direction) {
  const slideWidth = document.querySelector('.slide').offsetWidth + 20; 
  currentIndex += direction;

  if (currentIndex < 0) {
    currentIndex = 0;
  }
  if (currentIndex >= totalSlides - 1) {
    currentIndex = totalSlides - 1;
  }

  slider.style.transform = `translateX(${-currentIndex * slideWidth}px)`;
}