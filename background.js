const background = document.getElementById("background");
const backgroundSelect = document.getElementById("background-select");


if (backgroundSelect) {
    const theme = localStorage.getItem("background-theme") ?? "lava";
    localStorage.setItem("background-theme", backgroundSelect.value);
    backgroundSelect.value = theme
    
    backgroundSelect.onchange = function(event) {
        localStorage.setItem("background-theme", backgroundSelect.value);
        updateBackground();
    };
}


const gradients = {
    "castle": "#006bc9 0%, #00a5ff 24.4643%, #77d6ff 100%",
    "city": "#270046 0%, #4d0288 18.75%, #a853ff 100%",
    "dungeon": "#51009b 0%, #7b44d1 59.4643%, #ff29ff 100%",
    "grassy": "#3d0f95 0%, #0084ff 23.21423%, #1fc0ff 100%",
    "green": "#0f5dff 0%, #3fb3ff 100%",
    "lava": "#31223c 0%, #e35277 54.3186%, #ffa1a1 100%",
    "meadow": "#3d0f95 0%, #0084ff 51.25%, #52c8ff 100%",
    "sandy": "#2a6abd 0%, #00c0ff 59.501%, #9fe3ff 100%",
    "snow": "#390096 0%, #1ab2f9 60.6526%, #9fe3ff 100%",
};


function updateBackground() {
    const theme = localStorage.getItem("background-theme");
    
    background.style = `
        --gradient: linear-gradient(${gradients[theme]});
        --tiling: url("assets/background/${theme}/tiling.png");
        --clouds: url("assets/background/${theme}/clouds.png");
        --horizon: url("assets/background/${theme}/horizon.png");
    `;
}


updateBackground();