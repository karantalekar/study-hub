const materials = [
  { title: "HTML Basics", type: "pdf", link: "../notes/Class Notes.pdf" },
  { title: "HTML Basics", type: "video", link: "https://youtu.be/HcOc7P5BMi4?si=ASK_zS8trE1t8HsL" },
  { title: "CSS Styling ", type: "pdf", link: "../notes/CSS Notes.pdf" },
  { title: "CSS Styling ", type: "video", link: "https://youtu.be/ESnrn1kAD4E?si=4FzsMRr2lCiMaylw" },
  { title: "JavaScript", type: "video", link: "https://youtu.be/VlPiVmYuoqw?si=yMUTiNHkYdtTMFyL" },
  { title: "JavaScript", type: "pdf", link: "../notes/JS1 ClassNotes.pdf" },
  { title: "Core Java", type: "pdf", link: "https://docs.google.com/document/d/1oH3njzRKmyC_igBsCp4b2E3s7GrJdGfIilPAahDV5W8/edit?tab=t.0" },
  { title: "Core Java", type: "video", link: "https://youtu.be/UmnCZ7-9yDY?si=dgu469kpWka7vRzq" },
  { title: "SQL", type: "video", link: "https://youtu.be/hlGoQC332VM?si=89igyubS9DWwxaJn" },
  { title: "SQL", type: "pdf", link: "../notes/SQL (notes) (1).pdf" },
  { title: "GitHub", type: "video", link: "https://youtu.be/Ez8F0nW6S-w?si=4DFYMtgWN6Ezx7FK" },
  { title: "GitHub", type: "pdf", link: "../notes/git-cheat-sheet-education.pdf" },
  { title: "Data Science", type: "video", link: "https://youtu.be/-ETQ97mXXF0?si=dTS6-P5o1hmjQ4Zw" },
];

function renderMaterials(data) {
  const list = document.getElementById("materialList");
  list.innerHTML = "";

  if (data.length === 0) {
    list.innerHTML = "<p>No materials found.</p>";
    return;
  }

  data.forEach(item => {
    const card = document.createElement("div");
    card.className = "material-card";
    card.innerHTML = `
      <div class="material-title"><a href="${item.link}" target="_blank">${item.title}</a></div>
      <div class="material-type">${item.type.toUpperCase()}</div>
    `;
    list.appendChild(card);
  });
}

function filterMaterials() {
  const search = document.getElementById("searchBox").value.toLowerCase();
  const filter = document.getElementById("typeFilter").value;

  const filtered = materials.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(search);
    const matchesType = filter === "all" || item.type === filter;
    return matchesSearch && matchesType;
  });

  renderMaterials(filtered);
}

// Initial load
renderMaterials(materials);
