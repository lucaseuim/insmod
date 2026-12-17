// The play action stays disabled until a tested Web build is deployed.
const playButton = document.querySelector("#play");
if (playButton) {
  playButton.addEventListener("click", () => {
    playButton.textContent = "A BUILD JOGÁVEL AINDA NÃO FOI PUBLICADA";
  });
}
