const id = new URLSearchParams(window.location.search).get("id");
const lang = localStorage.getItem("lang") || "en";

fetch("data/news.json")
  .then(res => res.json())
  .then(data => {
    const news = data.find(n => n.id == id);
    document.getElementById("article").innerHTML = `
      <h2>${news.title[lang]}</h2>
      <p>${news.date}</p>
      <img src="assets/images/${news.image}">
      <p>${news.content[lang]}</p>
    `;

    gsap.from(".article-container", {
      opacity: 0,
      y: 30,
      duration: 0.6
    });
  });
