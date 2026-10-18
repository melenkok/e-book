const $ = s => document.querySelector(s);
// Lekcije
document.querySelectorAll("[data-lesson]").forEach(b => b.onclick = () => {
  document.querySelectorAll(".lesson").forEach(l => l.hidden = true);
  $("#lesson-" + b.dataset.lesson).hidden = false;
  document.querySelectorAll("video").forEach(v => v.pause());
});

// Prezentacija: slajdovi su slike u mapi media/prezentacija/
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
  if ($("#lesson-ppt").hidden) return;
  if (e.key === "ArrowLeft") $("#prev").click();
  if (e.key === "ArrowRight") $("#next").click();
});
renderSlide();
