let currentLang = localStorage.getItem("lang") || "en";

function loadNews() {
  fetch("data/news.json")
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("newsContainer");
      container.innerHTML = "";

      data.forEach(news => {
        container.innerHTML += `
          <div class="news-card">
            <img src="assets/images/${news.image}">
            <h3>${news.title[currentLang]}</h3>
            <p>${news.content[currentLang]}</p>
            <a href="article.html?id=${news.id}">Read More</a>
          </div>
        `;
      });
    });
}

loadNews();
