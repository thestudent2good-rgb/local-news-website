gsap.from(".navbar", {
  y: -50,
  opacity: 0,
  duration: 0.8
});

window.addEventListener("load", () => {
  gsap.from(".news-card", {
    opacity: 0,
    y: 40,
    stagger: 0.15,
    duration: 0.6
  });
});
