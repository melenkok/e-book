const $ = s => document.querySelector(s);
// Prikaži samo lekciju iz adrese, npr. lekcija.html?id=video
const id = new URLSearchParams(location.search).get("id");
const lesson = document.getElementById("lesson-" + id);
if (!lesson) location.replace("learn.html");
else lesson.hidden = false;

// Animacija i video kreću odmah. Ako preglednik to ne dopusti, ostaje dugme ▶.
const video = lesson && lesson.querySelector("video");
if (video) video.play().catch(() => {});

// Prezentacija: slajdovi su slike u mapi media/prezentacija/
if (id === "prezentacija") {
  const P = CONTENT.presentation;
  let cur = 0;
  $("#ppt-download").href = P.file;
  function renderSlide() {
    $("#slide").src = P.slides[cur];
    $("#slide").alt = `Slajd ${cur + 1}`;
    $("#counter").textContent = `${cur + 1} / ${P.slides.length}`;
    $("#prev").disabled = cur === 0;
    $("#next").disabled = cur === P.slides.length - 1;
  }
  $("#prev").onclick = () => { cur = Math.max(0, cur - 1); renderSlide(); };
  $("#next").onclick = () => { cur = Math.min(P.slides.length - 1, cur + 1); renderSlide(); };
  document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") $("#prev").click();
    if (e.key === "ArrowRight") $("#next").click();
  });
  renderSlide();
}
