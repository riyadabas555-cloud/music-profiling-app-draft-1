const startButton = document.getElementById("start-button");
const welcomeScreen = document.getElementById("welcome-screen");
const questionnaire = document.getElementById("questionnaire");
const musicForm = document.getElementById("music-form");
const resultsScreen = document.getElementById("results-screen");
const profileResults = document.getElementById("profile-results");

// Open questionnaire
startButton.addEventListener("click", function() {
    welcomeScreen.hidden = true;
    questionnaire.hidden = false;
});

// Submit answers to AI
musicForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const answers = {
        genre: document.getElementById("genre").value,
        era: document.getElementById("era").value,
        mood: document.getElementById("mood").value
    };

    profileResults.textContent = "Creating your personalized music profile...";

    questionnaire.hidden = true;
    resultsScreen.hidden = false;

    try {
        const response = await fetch("/generate-profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(answers)
        });

        if (!response.ok) {
            throw new Error("Profile generation failed");
        }

        const profile = await response.json();

        displayProfile(profile);

    } catch (error) {
        console.error(error);
        profileResults.textContent =
            "Something went wrong. Please check the server and try again.";
    }
});

// Display AI results
function displayProfile(profile) {
    profileResults.replaceChildren();

    const summary = document.createElement("p");
    summary.textContent = profile.profile_summary;
    profileResults.appendChild(summary);

    const heading = document.createElement("h2");
    heading.textContent = "Your Recommended Songs";
    profileResults.appendChild(heading);

    profile.playlist.forEach(song => {
        const songElement = document.createElement("p");
        songElement.textContent = `${song.title} — ${song.artist}`;
        profileResults.appendChild(songElement);
    });
}
