import { client } from "../client.js";
import { countryToFlagEmoji, rankImage, setUrlParameter } from "../helper.js";


const seasonInput = document.getElementById("crowns-season");
seasonInput.max = client.currentSeason;
seasonInput.value = client.currentSeason;

const leaderboardSelect = document.getElementById("crowns-leaderboard");
const countries = ["AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AR", "AS", "AT", "AU", "AW", "AX", "AZ", "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BR", "BS", "BT", "BV", "BW", "BY", "BZ", "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CW", "CX", "CY", "CZ", "DE", "DJ", "DK", "DM", "DO", "DZ", "EC", "EE", "EG", "ER", "ES", "ET", "EU", "FI", "FJ", "FK", "FM", "FO", "FR", "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GS", "GT", "GU", "GW", "GY", "HK", "HM", "HN", "HR", "HT", "HU", "ID", "IE", "IL", "IM", "IN", "IO", "IQ", "IR", "IS", "IT", "JE", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ", "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME", "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ", "OM", "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PN", "PR", "PS", "PT", "PW", "PY", "QA", "RE", "RO", "RS", "RU", "RW", "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SY", "SZ", "TC", "TD", "TF", "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ", "UA", "UG", "UM", "US", "UY", "UZ", "VA", "VC", "VE", "VG", "VI", "VN", "VU", "WF", "WS", "XK", "YE", "YT", "ZA", "ZM", "ZW"];

for (const country of countries) {
    const countryOption = document.createElement("option");
    countryOption.value = `country.${country}`;
    countryOption.text = `${countryToFlagEmoji(country)} ${country}`;
    leaderboardSelect.appendChild(countryOption);
}

const results = document.getElementById("crowns-results");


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
        <img src="https://flagsapi.com/${record["country"] ?? JSON.parse(record["metadata"])["country"].toUpperCase()}/flat/64.png">
        <span class="font-subtitle">${record["username"]}</span>
        <img src="../assets/awards/seasonglobal${rankImage(record["rank"])}.png">
        <span>${record["score"]}</span>
    `;
    
    results.appendChild(anchor);
}


const corrections = (await (await fetch("https://gist.githubusercontent.com/matrixical/4645c2140e3cfd6d0a664217a660a7d2/raw/crowns.json")).json())["corrections"];


async function loadCrownLeaderboard() {
    const season = seasonInput.value;
    const leaderboardType = leaderboardSelect.value;
    
    setUrlParameter("season", season);
    setUrlParameter("leaderboard", leaderboardType);
    
    results.replaceChildren([]);
    
    let leaderboard;
    let nextCursor;
    
    try {
        const response = await client.getLeaderboard(leaderboardType, season);
            
        if ("next_cursor" in response) {
            leaderboard = response["records"];
            nextCursor = response["next_cursor"];
        } else {
            if ("records" in response) {
                leaderboard = response["records"];
            } else {
                leaderboard = response;
            }
        }
    } catch (error) {
        const noRecordsLabel = document.createElement("span");
        noRecordsLabel.className = "full-width font-title";
        noRecordsLabel.style.textAlign = "center";
        noRecordsLabel.textContent = "No records found";
        
        results.appendChild(noRecordsLabel);
        
        return;
    }
    
    if (season in corrections) {
        for (const correction of corrections[season]) {
            const country = JSON.parse(correction["metadata"])["country"].toUpperCase();
            const countryMatch = leaderboardType.slice("country.".length) != country;
            const isGlobal = leaderboardType == "global";
            
            if (countryMatch && !isGlobal) {
                continue;
            }
            
            const insertIndex = correction["rank"] - 1;
            leaderboard.splice(insertIndex, 0, correction);
        }
            
        for (const [index, user] of leaderboard.entries()) {
            user["rank"] = index + 1;
        }
    }
    
    
    for (const record of leaderboard) {
        createLeaderboardRecord(record);
    }
    
    if (!nextCursor) {
        return;
    }
    
    const moreButton = document.createElement("button");
    moreButton.className = "deep";
    
    moreButton.style.minWidth = "16rem";
    moreButton.style.minHeight = "4rem";
    moreButton.style.marginTop = "2rem";
    
    const moreButtonLabel = document.createElement("span");
    moreButtonLabel.textContent = "Show more";
    
    moreButton.appendChild(moreButtonLabel);
    results.appendChild(moreButton);
    
    moreButton.onclick = async function(event) {
        let moreLeaderboard;
        
        const response = await client.getLeaderboard(leaderboardType, season, nextCursor);
        moreLeaderboard = response["records"];
        nextCursor = response["next_cursor"];
        
        for (const record of moreLeaderboard) {
            createLeaderboardRecord(record);
        }
        
        if (!nextCursor) {
            moreButton.remove();
            
            const noRecordsLabel = document.createElement("span");
            noRecordsLabel.className = "full-width font-title";
            noRecordsLabel.style.textAlign = "center";
            noRecordsLabel.textContent = "No more records";
            noRecordsLabel.style.marginTop = "2rem";
            
            results.appendChild(noRecordsLabel);
            
            return;
        }
        
        moreButton.remove();
        results.append(moreButton);
    }
}


const urlSearchParams = new URLSearchParams(window.location.search);


if (urlSearchParams.has("season")) {
    const season = urlSearchParams.get("season");
    seasonInput.value = season;
}

if (urlSearchParams.has("leaderboard")) {
    const leaderboard = urlSearchParams.get("leaderboard");
    leaderboardSelect.value = leaderboard;
}


loadCrownLeaderboard();


seasonInput.onchange = function(event) {
    const value = parseInt(seasonInput.value);
    const max = parseInt(seasonInput.max);
    const min = parseInt(seasonInput.min);
    
    if (seasonInput.value == "") {
        seasonInput.value = min;
    }
    
    if (value > max) {
        seasonInput.value = max;
    }
    
    if (value < min) {
        seasonInput.value = min;
    }
    
    loadCrownLeaderboard();
};


leaderboardSelect.onchange = loadCrownLeaderboard;