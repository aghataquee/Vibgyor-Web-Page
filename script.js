document.addEventListener('DOMContentLoaded', () => {
  // Features Carousel
  const featuresTrack = document.getElementById('features-track');
  const featuresPrev = document.getElementById('features-prev');
  const featuresNext = document.getElementById('features-next');
  const features = featuresTrack.getElementsByClassName('feature');
  let featuresIndex = 0;

  function updateFeaturesPosition() {
    const slideWidth = features[0].offsetWidth + 10; // Include gap
    const maxIndex = Math.max(0, features.length - 4); // Slide by 4
    featuresIndex = Math.min(Math.max(featuresIndex, 0), maxIndex);
    featuresTrack.style.transform = `translateX(-${featuresIndex * slideWidth * 4}px)`;
  }

  featuresNext.addEventListener('click', () => {
    featuresIndex++;
    updateFeaturesPosition();
  });

  featuresPrev.addEventListener('click', () => {
    featuresIndex--;
    updateFeaturesPosition();
  });

  // Testimonials Carousel
  const track = document.getElementById('carousel-track');
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  const slides = track.getElementsByClassName('testimonial');
  let currentIndex = 0;

  function updatePosition() {
    const slideWidth = slides[0].offsetWidth;
    track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
  }

  next.addEventListener('click', () => {
    if (currentIndex < slides.length - 3) { // Show 3 slides at a time
      currentIndex++;
      updatePosition();
    }
  });

  prev.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updatePosition();
    }
  });

  // FAQ Toggle
  document.querySelectorAll('.faq-item h3').forEach(item => {
    item.addEventListener('click', () => {
      const faqItem = item.parentElement;
      faqItem.classList.toggle('open');
    });
  });

  // Handle window resize to reset position
  window.addEventListener('resize', updateFeaturesPosition);
});
