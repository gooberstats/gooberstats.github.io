import { client } from "../client.js";
import { generateGoober } from "../goober.js";
import { percent, decimal, isValidUuid, rankImage, setUrlParameter, timeAgo } from "../helper.js";


const userIdOrUsernameInput = document.getElementById("players-user-id-or-username");
const searchButton = document.getElementById("players-search");

const resultsList = document.getElementById("players-results-list");
const addedUserIds = [];

let selectedPlayerButton;


userIdOrUsernameInput.oninput = function(event) {
    const noCharacters = userIdOrUsernameInput.value.length == 0;
    const tooManyCharacters = userIdOrUsernameInput.value.length >= 32;
    const validUuid = isValidUuid(userIdOrUsernameInput.value);
    searchButton.disabled = noCharacters || (tooManyCharacters && !validUuid);
};


function createUserButton(userId, username) {
    const button = document.createElement("button");
    button.className = "deep full-width";
    resultsList.appendChild(button);
    
    const usernameLabel = document.createElement("span");
    usernameLabel.textContent = username;
    button.appendChild(usernameLabel);
    
    button.onclick = async function(event) {
        if (selectedPlayerButton) {
            selectedPlayerButton.disabled = false;
        }
        
        button.disabled = true;
        selectedPlayerButton = button;
        
        showPlayerInfo(userId);
    };
    
    return button;
}


searchButton.onclick = async function(event) {
    if (searchButton.disabled) {
        return;
    }
    
    searchButton.disabled = true;
    
    let users = {};
    
    if (isValidUuid(userIdOrUsernameInput.value)) {
        // User ID search
        const result = await client.getUsers([userIdOrUsernameInput.value]);
        users[userIdOrUsernameInput.value] = result[0]["display_name"];
    } else {
        // Username search
        const result = await client.usernameToUuids(userIdOrUsernameInput.value);
        users = result;
    }
    
    for (const [userId, username] of Object.entries(users)) {
        if (addedUserIds.includes(userId)) {
            continue;
        }
        
        addedUserIds.push(userId);
        
        createUserButton(userId, username);
    }
    
    searchButton.disabled = false;
};


userIdOrUsernameInput.onchange = searchButton.onclick;


const usernameLabel = document.getElementById("players-username");
const displayNameLabel = document.getElementById("players-display-name");
const userIdLabel = document.getElementById("players-user-id");
const levelLabel = document.getElementById("players-level");
const createTimeLabel = document.getElementById("players-create-time");
const currentWinstreakLabel = document.getElementById("players-current-winstreak");
const highestWinstreakLabel = document.getElementById("players-highest-winstreak");
const gamesLabel = document.getElementById("players-games");
const winsLabel = document.getElementById("players-wins");
const winrateLabel = document.getElementById("players-winrate");
const deathsLabel = document.getElementById("players-deaths");
const deathrateLabel = document.getElementById("players-deathrate");
const bestRankLabel = document.getElementById("players-best-rank");
const bestCrownsLabel = document.getElementById("players-best-crowns");
const worldRecordsLabel = document.getElementById("players-world-records");
const certifiedMapsLabel = document.getElementById("players-certified-maps");

const hatLabel = document.getElementById("players-hat");
const suitLabel = document.getElementById("players-suit");
const handLabel = document.getElementById("players-hand");
const colorLabel = document.getElementById("players-color");

const gooberCanvas = document.getElementById("players-goober");
const downloadGooberButton = document.getElementById("players-download-goober");

const awardGrid = document.getElementById("players-award-grid");

const pastSeasonsGrid = document.getElementById("players-past-seasons-grid");

const rarityLookup = {
    "common": "#75a7e0",
    "rare": "#99ff91",
    "epic": "#c786f5",
    "legendary": "#ff8950",
};

const developerUserIds = [
    "00000000-0000-0000-0000-000000000001", // Winterpixel
    "fedba0ba-d288-41b6-9056-f0bca6ce9faf", // Typixel
    "4fe69bd2-4293-435d-bef1-c405688ee6d8", // TEKNO
];

const awardDescriptions = await (await fetch("../assets/awards/descriptions.json")).json();


async function showPlayerInfo(userId) {
    setUrlParameter("id", userId);
    
    const user = await client.getFullUser(userId);
    
    usernameLabel.textContent = user["username"];
    displayNameLabel.textContent = user["display_name"];
    userIdLabel.textContent = user["id"];
    levelLabel.textContent = user["level"];
    createTimeLabel.textContent = `${timeAgo(user["create_time"])} (${new Date(user["create_time"]).toUTCString()})`;
    currentWinstreakLabel.textContent = user["stats"]["CurrentWinstreak"] ?? "-";
    highestWinstreakLabel.textContent = user["stats"]["Winstreak"] ?? "-";
    gamesLabel.textContent = user["stats"]["GamesPlayed"] ?? "-";
    
    winsLabel.textContent = user["stats"]["GamesWon"] ?? "-";
    const winrate = user["stats"]["GamesPlayed"] ? ((user["stats"]["GamesWon"] ?? 0) / user["stats"]["GamesPlayed"]) : null;
    winrateLabel.textContent = winrate ? percent.format(winrate) : "-";
    
    if (winrate >= 0.5) {
        winrateLabel.style.color = "#00ff66";
    } else if (winrate >= 0.3) {
        winrateLabel.style.color = "#55ff00";
    } else if (winrate >= 0.25) {
        winrateLabel.style.color = "#a6ff00";
    } else {
        winrateLabel.style.color = "#ffe600";
    }
    
    deathsLabel.textContent = user["stats"]["Deaths"];
    const deathrate = user["stats"]["GamesPlayed"] ? ((user["stats"]["Deaths"] ?? 0) / user["stats"]["GamesPlayed"]) : null;
    deathrateLabel.textContent = deathrate ? `${decimal.format(deathrate)} / Game` : "-";
    
    const records = await client.getUserRecords(user["id"]);
    if (records.length != 0) {
        const highestRankRecord = records.reduce((record, current) => record["rank"] > current["rank"] ? current : record);
        bestRankLabel.textContent = `${highestRankRecord["rank"]} (S${highestRankRecord["season"]} C${highestRankRecord["score"]})`;
        
        const highestCrownsRecord = records.reduce((record, current) => record["score"] < current["score"] ? current : record);
        bestCrownsLabel.textContent = `${highestCrownsRecord["score"]} (S${highestCrownsRecord["season"]} R${highestCrownsRecord["rank"]})`;
    } else {
        bestRankLabel.textContent = "-";
        bestCrownsLabel.textContent = "-";
    }
    
    // worldRecordsLabel.textContent = user["world_records"];
    // certifiedMapsLabel.textContent = user["certified_maps"];
    
    const cosmetics = client.config["cosmetics"];
    const skin = user["skin"];
    
    const hat = cosmetics[skin["hat"]];
    hatLabel.textContent = hat["name"];
    hatLabel.style.color = rarityLookup[hat["rarity"]] ?? "#75a7e0";
    
    const suit = cosmetics[skin["suit"]];
    suitLabel.textContent = suit["name"];
    suitLabel.style.color = rarityLookup[suit["rarity"]] ?? "#75a7e0";
    
    const hand = cosmetics[skin["hand"]];
    handLabel.textContent = hand["name"];
    handLabel.style.color = rarityLookup[hand["rarity"]] ?? "#75a7e0";
    
    const color = cosmetics[skin["color"]];
    colorLabel.textContent = color["name"];
    colorLabel.style.color = rarityLookup[color["rarity"]] ?? "#75a7e0";
    
    generateGoober(gooberCanvas, skin["hat"], skin["suit"], skin["hand"], skin["color"]);

    awardGrid.replaceChildren([]);
    if (developerUserIds.includes(user["id"])) {
        awardGrid.appendChild(createAward("developer", { "count": 1 }));
    }
    
    const awards = Object.fromEntries(Object.entries(user["awards"]).sort(([aName, a], [bName, b]) =>
        awardDescriptions[a["award"]]["priority"] - awardDescriptions[b["award"]]["priority"]
    ));
    
    for (const awardName in awards) {
        awardGrid.appendChild(createAward(awardName, awards[awardName]));
    }
    
    
    pastSeasonsGrid.replaceChildren([]);
    for (const record of records) {
        const recordAnchor = document.createElement("a");
        recordAnchor.className = "deep square";
        
        recordAnchor.href = `../crowns/?season=${record["season"]}&leaderboard=global`
        
        if (record["rank"] == 1) {
            recordAnchor.style = "--color: var(--yellow); --dark-color: var(--dark-yellow)";
        }
        
        recordAnchor.innerHTML = `
            <img src="../assets/awards/seasonglobal${rankImage(record["rank"])}.png">
            <span>Season ${record["season"]}</span>
            <span>${record["rank"]} place</span>
            <span>${record["score"]} crowns</span>
        `;
        
        pastSeasonsGrid.appendChild(recordAnchor);
    }
}


function createAward(awardName, awardData) {
    const award = document.createElement("div");
    award.className = "award hoverable";
    
    award.innerHTML = `
        <img src="../assets/awards/${awardName}.png">
        <span>x${awardData["count"]}</span>
        <span class="hover-text font-description">${awardDescriptions[awardName]["description"]}</span>
    `;
    
    return award;
}


downloadGooberButton.onclick = function(event) {
    const dataUrl = gooberCanvas.toDataURL("image/png");
    const link = document.createElement("a");
    
    link.href = dataUrl;
    link.download = "goober.png";
    
    link.click();
};


const urlSearchParams = new URLSearchParams(window.location.search);

if (urlSearchParams.has("id")) {
    const userId = urlSearchParams.get("id");
    
    if (isValidUuid(userId)) {
        const result = await client.getUsers([userId]);
        const username = result[0]["display_name"];
        
        addedUserIds.push(userId);
        
        createUserButton(userId, username).onclick();
    }
} else {
    generateGoober(gooberCanvas);
}