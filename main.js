// Progressive enhancement: only hide sections right before observing them.
// If this script fails to load at all, sections stay visible (see CSS default).
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  revealEls.forEach(el => el.classList.add('pre'));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        e.target.classList.remove('pre');
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));
}

// Review Carousel
let currentReviewIndex = 0;
let reviewAutoPlayInterval;

function goToReview(index) {
  const reviewCards = document.querySelectorAll('.review-card');
  const reviewDots = document.querySelectorAll('.review-dot');
  
  // Exit current review to the left
  reviewCards[currentReviewIndex].classList.add('review-exit-left');
  reviewCards[currentReviewIndex].classList.remove('review-active');
  reviewDots[currentReviewIndex].classList.remove('active');
  
  // Set new active review
  currentReviewIndex = index;
  setTimeout(() => {
    reviewCards[currentReviewIndex].classList.remove('review-exit-left');
    reviewCards[currentReviewIndex].classList.add('review-active');
    reviewDots[currentReviewIndex].classList.add('active');
  }, 10);
  
  // Reset auto-play timer
  clearInterval(reviewAutoPlayInterval);
  startReviewAutoPlay();
}

function nextReview() {
  const nextIndex = (currentReviewIndex + 1) % 3;
  goToReview(nextIndex);
}

function startReviewAutoPlay() {
  reviewAutoPlayInterval = setInterval(nextReview, 6000);
}

// Start auto-play when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startReviewAutoPlay);
} else {
  startReviewAutoPlay();
}