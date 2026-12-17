import { percent, rankImage, timeAgo } from "../helper.js";


const leaderboardButton = document.getElementById("speedruns-leaderboard");
const worldRecordsButton = document.getElementById("speedruns-world-records");

const lastUpdatedLabel = document.getElementById("speedruns-last-updated");
const leaderboardResults = document.getElementById("speedruns-leaderboard-results");
const worldRecordsResults = document.getElementById("speedruns-world-records-results");

const nameLabel = document.getElementById("speedruns-name");
const infoButton = document.getElementById("speedruns-info");
const worldRecordsProgressLabel = document.getElementById("speedruns-world-records-progress");
const completedProgressLabel = document.getElementById("speedruns-completed-progress");
const recordsResults = document.getElementById("speedruns-records-results");


leaderboardButton.onclick = function() {
    leaderboardResults.style.display = "";
    worldRecordsResults.style.display = "none";
};


worldRecordsButton.onclick = function() {
    leaderboardResults.style.display = "none";
    worldRecordsResults.style.display = "";
};


leaderboardButton.onclick();


const data = await (await fetch("https://gist.githubusercontent.com/matrixical/4645c2140e3cfd6d0a664217a660a7d2/raw/speedrun.json")).json();
const levelsLength = Object.keys(data["levels"]).length;

lastUpdatedLabel.textContent = `Last Updated: ${timeAgo(data["lastUpdated"])}`;

const allWorldRecords = [];

for (const [userId, user] of Object.entries(data["players"])) {
    const button = document.createElement("a");
    button.className = "leaderboard-player";
    
    button.innerHTML = `
    <span>${user["rank"]}</span>
    <img src="https://flagsapi.com/${user["country"].toUpperCase()}/flat/64.png">
        <span class="font-subtitle">${user["username"]}</span>
        <img style="right: 6.5rem" src="../assets/awards/seasonglobal${rankImage(user["rank"])}.png">
        <span class="font-subtitle" style="right: 3rem">${user["score"]}</span>
    `;
    
    leaderboardResults.appendChild(button);
    
    const worldRecords = user["records"].filter((record) => record[1] == 1);
    
    for (const worldRecord of worldRecords) {
        allWorldRecords.push([user["username"], worldRecord[0], worldRecord[2]]);
    }
    
    button.onclick = function(event) {
        nameLabel.textContent = `${user["username"]}'s records`;
        infoButton.href = `../players/?id=${userId}`;
        
        worldRecordsProgressLabel.textContent = `${worldRecords.length}/${levelsLength} World Records (${percent.format(worldRecords.length / levelsLength)})`
        completedProgressLabel.textContent = `${user["records"].length}/${levelsLength} World Records (${percent.format(user["records"].length / levelsLength)})`
        
        recordsResults.replaceChildren([]);
        
        for (const record of user["records"]) {
            const level = data["levels"][record[0]];
            
            const anchor = document.createElement("a");
            anchor.className = "leaderboard-player";
            
            anchor.href = `../time-trials/?id=${level["uuid"]}`;
            
            anchor.innerHTML = `
                <span style="font-size: 1rem">${level["name"]} by ${level["creator"]}</span>
                <span></span>
                <span></span>
                <img src="../assets/awards/seasonglobal${rankImage(record[1])}.png">
                <span class="font-subtitle">${record[1]}</span>
            `;
            
            recordsResults.appendChild(anchor);
        }
    };
}


const worldRecordsSorted = allWorldRecords.sort(([username1, level1, time1], [username2, level2, time2]) =>
    time2 - time1
);

for (const [username, levelIndex, time] of worldRecordsSorted) {
    const level = data["levels"][levelIndex];
    
    const anchor = document.createElement("a");
    anchor.className = "leaderboard-player";
    
    anchor.href = `../time-trials/?id=${level["uuid"]}`;
    
    anchor.innerHTML = `
        <span style="font-size: 1rem">${username} on ${level["name"]}</span>
        <span></span>
        <span></span>
        <img style="right: 6.5rem" src="../assets/awards/seasonglobal${rankImage(1)}.png">
        <span style="font-size: 1rem; right: 3rem">${timeAgo(time)}</span>
    `;
    
    worldRecordsResults.appendChild(anchor);
}