function searchVideos() {
  const query = document.getElementById("search").value.toLowerCase();
  const videos = document.querySelectorAll(".col-md-3 box");

  videos.forEach(video => {
    const title = video.dataset.title.toLowerCase();
    if (title.includes(query)) {
      video.style.display = "block";
    } else {
      video.style.display = "none";
    }
  });
}
