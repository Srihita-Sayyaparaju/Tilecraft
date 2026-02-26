let firstTile = null;
document.querySelectorAll(".tile").forEach(tile => {
  tile.addEventListener("click", () => {
    if (tile.classList.contains("removed")) return;
    if (!firstTile) {
      firstTile = tile;
      tile.classList.add("selected");
      return;
    }
    if (firstTile === tile) return;
    if (firstTile.dataset.symbol === tile.dataset.symbol) {
      firstTile.classList.add("removed");
      tile.classList.add("removed");
      checkWin();
    }
    firstTile.classList.remove("selected");
    firstTile = null;
  });
});
function checkWin() {
  const remaining = document.querySelectorAll(".tile:not(.removed)");
  if (remaining.length === 0) {
    document.getElementById("winScreen").style.display = "flex";
  }
}
function shuffleTiles() {
  const tiles = [...document.querySelectorAll(".tile")];
  const symbols = tiles.map(t => t.dataset.symbol);
  symbols.sort(() => Math.random() - 0.5);
  tiles.forEach((t, i) => {
    t.dataset.symbol = symbols[i];
    t.textContent = symbols[i];
  });
}
function newGame() {
  document.getElementById("winScreen").style.display = "none";
  document.getElementById("startToggle").checked = false;
  document.querySelectorAll(".tile").forEach(tile => {
    tile.classList.remove("removed", "selected");
  });
  shuffleTiles();
  firstTile = null;
}