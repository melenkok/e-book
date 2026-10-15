const $ = s => document.querySelector(s);
// Lekcije
document.querySelectorAll("[data-lesson]").forEach(b => b.onclick = () => {
  document.querySelectorAll(".lesson").forEach(l => l.hidden = true);
  $("#lesson-" + b.dataset.lesson).hidden = false;
  $("#video").pause();
});
const stage = $(".stage");
$("#anim-caption").textContent = CONTENT.animationCaption;
$("#anim-toggle").onclick = e => {
  const on = stage.classList.toggle("playing");
  e.target.textContent = on ? "Pauziraj" : "Pokreni";
};
$("#video").addEventListener("error", () => $("#video-note").hidden = false, true);

// Prezentacija
let cur = 0;
function renderSlide() {
  const s = CONTENT.slides[cur];
  $("#slide").innerHTML = `<h4></h4><p></p>`;
  $("#slide h4").textContent = s.title;
  $("#slide p").textContent = s.text;
  $("#counter").textContent = `${cur + 1} / ${CONTENT.slides.length}`;
}
$("#prev").onclick = () => { cur = Math.max(0, cur - 1); renderSlide(); };
$("#next").onclick = () => { cur = Math.min(CONTENT.slides.length - 1, cur + 1); renderSlide(); };
renderSlide();

