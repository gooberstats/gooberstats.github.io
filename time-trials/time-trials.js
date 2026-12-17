import { client } from "../client.js";
import { rankImage, restrictInput, setUrlParameter } from "../helper.js";


const levelIdInput = document.getElementById("time-trials-level-id");
const limitInput = document.getElementById("time-trials-limit");
const searchButton = document.getElementById("time-trials-search")
let currentLevelId;
let currentLimit;


levelIdInput.oninput = function(event) {
    searchButton.disabled = levelIdInput.value == currentLevelId && parseInt(limitInput.value) == currentLimit;
};


limitInput.oninput = function(event) {
    searchButton.disabled = levelIdInput.value == currentLevelId && parseInt(limitInput.value) == currentLimit;
};



function createLeaderboardRecord(record) {
    const anchor = document.createElement("a");
    anchor.className = "leaderboard-player";
    
    if ((!record["owner_id"]) && (!record["user_id"])) {
        anchor.ariaDisabled = true;
    } else {
        anchor.href = `../players/?id=${record["owner_id"] ?? record["user_id"]}`;
    }
    
    anchor.innerHTML = `
        <span>${record["rank"]}</span>
        <img src="https://flagsapi.com/${JSON.parse(record["metadata"])["country"].toUpperCase()}/flat/64.png">
        <span class="font-subtitle">${record["username"]["value"]}</span>
        <img style="right: 6.5rem" src="../assets/awards/seasonglobal${rankImage(record["rank"])}.png">
        <span class="font-subtitle" style="right: 3rem">${record["score"] / 100000}</span>
    `;
    
    results.appendChild(anchor);
}


const results = document.getElementById("time-trials-results");


async function loadTimeTrialLeaderboard() {
    const levelId = levelIdInput.value;
    const limit = parseInt(limitInput.value);
    
    currentLevelId = levelId;
    currentLimit = limit;
    
    searchButton.disabled = true;
    
    setUrlParameter("id", levelId);
    setUrlParameter("limit", limit);
    
    results.replaceChildren([]);
    
    let leaderboard;
    
    try {
        const response = await client.queryTimeTrialLeaderboard(levelId, limit);
        leaderboard = response;
    } catch (error) {
        const noRecordsLabel = document.createElement("span");
        noRecordsLabel.className = "full-width font-title";
        noRecordsLabel.style.textAlign = "center";
        noRecordsLabel.textContent = "No records found";
        
        results.appendChild(noRecordsLabel);
        
        return;
    }
    
    for (const record of leaderboard) {
        createLeaderboardRecord(record, results);
    }
}


const urlSearchParams = new URLSearchParams(window.location.search);


if (urlSearchParams.has("id") || urlSearchParams.has("limit")) {
    if (urlSearchParams.has("id")) {
        const levelId = urlSearchParams.get("id");
        levelIdInput.value = levelId;
    }

    if (urlSearchParams.has("limit")) {
        const limit = urlSearchParams.get("limit");
        limitInput.value = limit;
    }
    
    loadTimeTrialLeaderboard();
}


searchButton.onclick = loadTimeTrialLeaderboard;


levelIdInput.onchange = loadTimeTrialLeaderboard;


limitInput.onchange = function(event) {
    restrictInput(limitInput);
    loadTimeTrialLeaderboard();
};