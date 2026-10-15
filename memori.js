const $ = s => document.querySelector(s);

// Memori
let first = null, lock = false, moves = 0, found = 0;
function startGame() {
  const cards = CONTENT.pairs.flatMap((p, i) => [{ id: i, ...p }, { id: i, ...p }]);
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  first = null; lock = false; moves = 0; found = 0;
  $("#moves").textContent = 0; $("#found").textContent = 0;
  $("#total").textContent = CONTENT.pairs.length; $("#win").hidden = true;
  const board = $("#board"); board.innerHTML = "";
  cards.forEach(c => {
    const el = document.createElement("button");
    el.className = "card"; el.dataset.id = c.id;
    el.innerHTML = `<div class="in"><div class="face front">?</div><div class="face back"></div></div>`;
    const back = el.querySelector(".back");
    const pic = document.createElement("div");
    pic.className = "pic";
    const img = new Image();
    img.alt = ""; img.src = c.image;
    img.onerror = () => { img.remove(); pic.textContent = c.emoji; pic.classList.add("emoji"); };
    pic.appendChild(img);
    const cap = document.createElement("span");
    cap.textContent = c.term;
    back.append(pic, cap);
    el.onclick = () => flip(el);
    board.appendChild(el);
  });
}
function flip(el) {
  if (lock || el.classList.contains("open") || el.classList.contains("done")) return;
  el.classList.add("open");
  if (!first) { first = el; return; }
  moves++; $("#moves").textContent = moves;
  if (first.dataset.id === el.dataset.id) {
    [first, el].forEach(c => c.classList.replace("open", "done"));
    $("#found").textContent = ++found;
    if (found === CONTENT.pairs.length) { $("#win-moves").textContent = moves; $("#win").hidden = false; }
    first = null;
  } else {
    lock = true;
    const a = first; first = null;
    setTimeout(() => { a.classList.remove("open"); el.classList.remove("open"); lock = false; }, 2000);
  }
}
$("#restart").onclick = startGame;
startGame();
