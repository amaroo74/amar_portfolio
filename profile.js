(() => {
  const card = document.querySelector(".letter"),
    button = document.querySelector(".journal-control"),
    note = document.querySelector("#note");
  const notes = [
    note.textContent,
    "Write down the failed experiment, too. The next version starts with what you learned.",
    "Keep building things that someone can use. Start small enough to test the idea.",
  ];
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let active = true,
    visible = false,
    time = 0,
    index = 0;
  button.hidden = false;
  button.onclick = () => {
    active = !active;
    button.textContent = active ? "Pause journal" : "Resume journal";
    card
      .getAnimations({ subtree: true })
      .forEach((a) => (active ? a.play() : a.pause()));
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  }).observe(card);
  setInterval(() => {
    if (!active || !visible || document.hidden) return;
    time++;
    if (time === 8) card.className = "letter folding";
    if (time >= 10) {
      time = 0;
      index = (index + 1) % notes.length;
      note.textContent = notes[index];
      card.className = "letter writing";
    }
  }, 1000);
})();
