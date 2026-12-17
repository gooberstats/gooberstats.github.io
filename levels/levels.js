import { client } from "../client.js";
import { decimal, isValidUuid, setUrlParameter, timeAgo } from "../helper.js";


const buttons = {
    "TopRated": document.getElementById("levels-top-rated-button"),
    "MostFavorited": document.getElementById("levels-most-favorited-button"),
    "New": document.getElementById("levels-new-button"),
    "Curated": document.getElementById("levels-certified-button"),
    "Search": document.getElementById("levels-search-button"),
};

let selectedButton;

const timeRange = document.getElementById("levels-time-range");

const searchQuery = document.getElementById("levels-search-query");
const searchQueryInput = document.getElementById("levels-search-query-input");
const searchQueryButton = document.getElementById("levels-search-query-button");

const filterInput = document.getElementById("levels-filter");


for (const [functionName, button] of Object.entries(buttons)) {
    button.onclick = async function(event) {
        if (selectedButton) {
            selectedButton.disabled = false;
        }
        
        button.disabled = true;
        selectedButton = button;
        
        if (functionName == "MostFavorited" || functionName == "TopRated") {
            timeRange.style.display = "";
            
            const levels = await client[`queryLevels${functionName}`](timeRange.value);
            showLevelList(levels);
            sortLevels(selectedSortButton);
            
            return;
        } else {
            timeRange.style.display = "none";
        }
        
        if (functionName == "Search") {
            searchQuery.style.display = "";
            return;
        } else {
            searchQuery.style.display = "none";
        }
        
        const levels = await client[`queryLevels${functionName}`]();
        showLevelList(levels);
        sortLevels(selectedSortButton);
    };
}


timeRange.onchange = function(event) {
    selectedButton.onclick();
};


searchQueryButton.onclick = async function(event) {
    const levels = await client.queryLevelsSearch(searchQueryInput.value);
    showLevelResults(levels);
    sortLevels(selectedSortButton);
};


searchQueryInput.onchange = searchQueryButton.onclick;


const results = document.getElementById("levels-results");
let levelButtons = [];
let selectedLevelButton = null;


const sortNameButton = document.getElementById("levels-sort-name");
const sortTimeButton = document.getElementById("levels-sort-time");
const sortLikeButton = document.getElementById("levels-sort-like");
const sortButtons = [sortNameButton, sortTimeButton, sortLikeButton];
let sortDirection = "down";
let selectedSortButton;


for (const sortButton of sortButtons) {
    sortButton.onclick = function(event) {
        if (selectedSortButton == sortButton) {
            sortDirection = sortDirection == "up" ? "down" : "up";
        }
        
        for (const otherSortButton of sortButtons) {
            otherSortButton.querySelector("img").style.display = "none";
        }
        
        selectedSortButton = sortButton;
        
        sortButton.querySelector("img").style.display = "";
        sortButton.querySelector("img").style.rotate = sortDirection == "up" ? "180deg" : "0deg";
        
        sortLevels(sortButton);
    };
}


function sortLevels(sortButton) {
    let levelButtonsSorted;
    
    switch (sortButton) {
        case sortNameButton:
            levelButtonsSorted = levelButtons.sort((a, b) =>
                sortDirection == "up"
                    ? a.dataset.name.localeCompare(b.dataset.name, undefined, { "numeric": true })
                    : b.dataset.name.localeCompare(a.dataset.name, undefined, { "numeric": true })
            );
            
            break;
            case sortTimeButton:
                levelButtonsSorted = levelButtons.sort((a, b) => {
                    const timeA = new Date(a.dataset.time).getTime();
                    const timeB = new Date(b.dataset.time).getTime();
            
                    return sortDirection == "up"
                        ? timeA - timeB
                        : timeB - timeA;
                });
                break;
            
            case sortLikeButton:
                levelButtonsSorted = levelButtons.sort((a, b) => {
                    const likeA = parseFloat(a.dataset.like);
                    const likeB = parseFloat(b.dataset.like);
            
                    return sortDirection == "up"
                        ? likeA - likeB
                        : likeB - likeA;
                });
                break;
    }
    
    levelButtons = levelButtonsSorted;
    results.append(...levelButtons);
}


sortTimeButton.onclick();


filterInput.oninput = function(event) {
    for (const button of levelButtons) {
        const matches = (
            button.dataset.name.toLowerCase().startsWith(filterInput.value.toLowerCase()) ||
            button.dataset.author.toLowerCase().startsWith(filterInput.value.toLowerCase()) ||
            button.dataset.levelId.toLowerCase().startsWith(filterInput.value.toLowerCase())
        );
        button.style.display = matches ? "" : "none";
    }
};


function showLevelList(levels) {
    results.replaceChildren([]);
    levelButtons = [];
    selectedLevelButton = null;
    
    for (const level of levels) {
        const button = document.createElement("button");
        button.className = "level";
        
        let ratingHtml = "";
        let ratingPercentage;
        let ratingColor = "light-blue"
        
        if (selectedButton == buttons["MostFavorited"]) {
            ratingHtml = `
                <div class="likes-container">
                    <img style="background-color: var(--red); --override: url('assets/icons/heart.png')">
                    <div class="likes">
                        <span class="font-title">${level["favorites_count"]}</span>
                    </div>
                </div>
            `;
        } else {
            ratingPercentage = "rating" in level ? (25 * (level["rating"] - 1)) : "";
            
            if (ratingPercentage) {
                if (ratingPercentage >= 70) {
                    ratingColor = "positive";
                } else if (ratingPercentage >= 50) {
                    ratingColor = "medium";
                } else if (ratingPercentage > 0){
                    ratingColor = "negative";
                }
            }
            
            ratingHtml = `
                <div class="likes-container">
                    <img style="background-color: var(--${ratingColor})">
                    <div class="likes">
                        <span class="font-title" style="color: var(--${ratingColor})">${ratingPercentage ? `${Math.floor(ratingPercentage)}%` : "-"}</span>
                        <span class="font-description">(${level["rating_count"] ?? 0})</span>
                    </div>
                </div>
            `;
        }
        
        button.innerHTML = `
            <div>
                <span>${level["name"]}</span>
                <span style="color: var(--light-blue)">${level["author_name"]}</span>
                <span style="color: var(--green)">${level["game_mode"]} (${level["player_count"]})</span>
            </div>
            
            <div>
                <span>${timeAgo(level["update_time"])}</span>
                ${ratingHtml}
            </div>
        `;
        
        results.appendChild(button);
        levelButtons.push(button);
        
        button.dataset.name = level["name"];
        button.dataset.author = level["author_name"];
        button.dataset.levelId = level["id"];
        
        button.dataset.time = level["update_time"];
        button.dataset.like = level["rating"] ?? level["favorites_count"];
        
        button.onclick = function() {
            if (selectedLevelButton) {
                selectedLevelButton.disabled = false;
            }
            
            selectedLevelButton = button;
            button.disabled = true;
            showLevelInfo(level);
        };
    }
}


const nameLabel = document.getElementById("goober-maker-name");
const levelIdLabel = document.getElementById("goober-maker-level-id");
const creatorLabel = document.getElementById("goober-maker-creator");
const creatorUserIdLabel = document.getElementById("goober-maker-creator-user-id");
const createTimeLabel = document.getElementById("goober-maker-create-time");
const lastUpdatedLabel = document.getElementById("goober-maker-last-updated");
const playerCountLabel = document.getElementById("goober-maker-player-count");
const themeLabel = document.getElementById("goober-maker-theme");
const statusLabel = document.getElementById("goober-maker-status");
const gameModeLabel = document.getElementById("goober-maker-game-mode");
const ratingLabel = document.getElementById("goober-maker-rating");
const ratingCountLabel = document.getElementById("goober-maker-rating-count");

const timeTrialAnchor = document.getElementById("goober-maker-time-trial-anchor");
const creatorAnchor = document.getElementById("goober-maker-creator-anchor");
const playAnchor = document.getElementById("goober-maker-play-anchor");


function showLevelInfo(level) {
    setUrlParameter("id", level["id"]);
    
    const ratingPercentage = "rating" in level ? (25 * (level["rating"] - 1)) : "";
    let ratingColor = "light-blue";
    
    if (ratingPercentage) {
        if (ratingPercentage >= 70) {
            ratingColor = "positive";
        } else if (ratingPercentage >= 50) {
            ratingColor = "medium";
        } else if (ratingPercentage > 0){
            ratingColor = "negative";
        }
    }
    
    nameLabel.textContent = level["name"];
    levelIdLabel.textContent = level["id"];
    creatorLabel.textContent = level["author_name"];
    creatorUserIdLabel.textContent = level["author_id"];
    createTimeLabel.textContent = `${timeAgo(level["create_time"])} (${new Date(level["create_time"]).toUTCString()})`;
    lastUpdatedLabel.textContent = `${timeAgo(level["update_time"])} (${new Date(level["update_time"]).toUTCString()})`;
    playerCountLabel.textContent = level["player_count"];
    themeLabel.textContent = level["theme"].charAt(0).toUpperCase() + level["theme"].slice(1);
    statusLabel.textContent = level["published"] == "Curated" ? "Certified" : level["published"];
    gameModeLabel.textContent = level["game_mode"];
    ratingLabel.textContent = `${decimal.format(ratingPercentage)}%`;
    ratingLabel.style.color = `var(--${ratingColor})`;
    ratingCountLabel.textContent = level["rating_count"];
    
    timeTrialAnchor.href = `../time-trials/?id=${level["id"]}`;
    creatorAnchor.href = `../players/?id=${level["author_id"]}`;
    playAnchor.href = `https://jellycade.com/en/games/goober-dash?g_play=${level["id"]}`;
    
    timeTrialAnchor.ariaDisabled = false;
    creatorAnchor.ariaDisabled = false;
    playAnchor.ariaDisabled = false;
}


const urlSearchParams = new URLSearchParams(window.location.search);

if (urlSearchParams.has("id")) {
    const levelId = urlSearchParams.get("id");
    
    if (isValidUuid(levelId)) {
        const levelSearch = await client.queryLevelsSearch(levelId);
        const level = levelSearch[0];
        showLevelInfo(level);
    }
}