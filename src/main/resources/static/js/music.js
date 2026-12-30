
document.addEventListener("DOMContentLoaded", () => {

    const audio = document.getElementById("backgroundBhajan");
    const musicToggle = document.getElementById("musicToggle");
    const muteToggle = document.getElementById("muteToggle");

    const musicIcon = document.getElementById("musicIcon");
    const musicLabel = document.getElementById("musicLabel");
    const muteIcon = document.getElementById("muteIcon");

    if (!audio || !musicToggle || !muteToggle) return;

    audio.volume = 0.35;

    function updateMusicUI() {
        const playing = !audio.paused;

        musicIcon.textContent = playing ? "♫" : "♪";
        musicLabel.textContent = playing ? "Pause Bhajan" : "Play Bhajan";

        musicToggle.setAttribute("aria-pressed", String(playing));
        musicToggle.setAttribute(
            "aria-label",
            playing ? "Pause background bhajan" : "Play background bhajan"
        );

        musicToggle.classList.toggle("is-playing", playing);
    }

    function updateMuteUI() {
        muteIcon.textContent = audio.muted ? "×" : "◖";

        muteToggle.setAttribute("aria-pressed", String(audio.muted));
        muteToggle.setAttribute(
            "aria-label",
            audio.muted ? "Unmute music" : "Mute music"
        );
    }

    musicToggle.addEventListener("click", async () => {
        if (audio.paused) {
            try {
                await audio.play();
            } catch (error) {
                musicLabel.textContent = "Tap to Play";
                console.error("Unable to play the bhajan:", error);
            }
        } else {
            audio.pause();
        }

        updateMusicUI();
    });

    muteToggle.addEventListener("click", () => {
        audio.muted = !audio.muted;
        updateMuteUI();
    });

    audio.addEventListener("play", updateMusicUI);
    audio.addEventListener("pause", updateMusicUI);
    audio.addEventListener("volumechange", updateMuteUI);

    updateMusicUI();
    updateMuteUI();

});
