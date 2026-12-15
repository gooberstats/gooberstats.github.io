import { client } from "../client.js";
import { generateGoober } from "../goober.js";


const cosmeticLists = document.getElementById("goober-maker-cosmetic-lists");

const cosmeticListDictionary = {
    "hat": document.createElement("div"),
    "suit": document.createElement("div"),
    "hand": document.createElement("div"),
    "color": document.createElement("div"),
    "eyes": document.createElement("div"),
};


for (const cosmeticList of Object.values(cosmeticListDictionary)) {
    cosmeticList.className = "goober-maker-cosmetic-list";
    cosmeticLists.appendChild(cosmeticList);
    cosmeticList.style.display = "none";
}


const cosmeticListButtons = {
    "hat": document.getElementById("goober-maker-hat-button"),
    "suit": document.getElementById("goober-maker-suit-button"),
    "hand": document.getElementById("goober-maker-hand-button"),
    "color": document.getElementById("goober-maker-color-button"),
    "eyes": document.getElementById("goober-maker-eyes-button"),
};


for (const [cosmeticType, cosmeticButton] of Object.entries(cosmeticListButtons)) {
    cosmeticButton.onclick = function(event) {
        for (const otherCosmeticButton of Object.values(cosmeticListButtons)) {
            otherCosmeticButton.disabled = false;
        }
        
        cosmeticButton.disabled = true;
        
        for (const [otherCosmeticType, cosmeticList] of Object.entries(cosmeticListDictionary)) {
            cosmeticList.style.display = otherCosmeticType == cosmeticType ? "" : "none";
        }
    };
}


const cosmetics = client.config["cosmetics"];
cosmetics["eyes_cute"] = { "type": "eyes", "name": "Cute" };
cosmetics["eyes_dead"] = { "type": "eyes", "name": "Dead" };
cosmetics["eyes"] = { "type": "eyes", "name": "Eyes" };

const rarityLookup = {
    "common": "#75a7e0",
    "rare": "#99ff91",
    "epic": "#c786f5",
    "legendary": "#ff8950",
};

const rarityOrder = {
    "common": 0,
    "rare": 1,
    "epic": 2,
    "legendary": 3,
};

const skin = {
    "hat": "hat_default",
    "suit": "suit_default",
    "hand": "hand_default",
    "color": "color_default",
    "eyes": "eyes",
};


const cosmeticsSorted = Object.entries(cosmetics).sort(([aName, a], [bName, b]) =>
    (rarityOrder[a["rarity"]] ?? 0) - (rarityOrder[b["rarity"]] ?? 0)
);


for (const [cosmeticName, cosmetic] of cosmeticsSorted) {
    if (cosmetic["type"] == "body" || cosmetic["type"] == "emote") {
        continue;
    }
    
    let imageUrl = "";
    let backImageUrl = "";
    
    switch (cosmetic["type"]) {
        case "hat":
            const hatFront = [
                "hat_flyhead",
            ];
            
            if (hatFront.includes(cosmeticName)) {
                imageUrl = `../assets/goober/14_hat_front/${cosmeticName}.png`;
                break;
            }
            
            imageUrl = `../assets/goober/10_hat/${cosmeticName}.png`;
            
            const hatBack = [
                "hat_alien",
                "hat_antennae",
                "hat_bunny",
                "hat_monkey",
                "hat_polar",
                "hat_robot",
                "hat_scaryclown",
                "hat_wig",
            ];
            
            if (hatBack.includes(cosmeticName)) {
                backImageUrl = `../assets/goober/3_hat_back/${cosmeticName}.png`;
            }
            
            break;
        case "suit":
            imageUrl = `../assets/goober/8_suit/${cosmeticName}.png`;
            break;
        case "hand":
            if (cosmeticName == "hand_birdwings") {
                imageUrl = `../assets/goober/12_right_hand/right_hand_wing.png`;
                break;
            }
            
            imageUrl = `../assets/goober/11_hand/${cosmeticName}.png`;
            break;
        case "color":
            imageUrl = `../assets/goober/5_color/${cosmeticName}.png`;
            break;
        case "eyes":
            imageUrl = `../assets/goober/7_eyes/${cosmeticName}.png`;
            break;
    }
    
    const button = document.createElement("button");
    button.className = "card";
    
    button.innerHTML = `
        <img src="../assets/cosmetics/${cosmetic["rarity"] ?? "common"}.png">
        ${backImageUrl ? `<img src="${backImageUrl}">` : ""}
        <img src="${imageUrl}">
    `;
    
    cosmeticListDictionary[cosmetic["type"]].appendChild(button);
    
    button.onclick = function(event) {
        skin[cosmetic["type"]] = cosmeticName;
        updateSkin();
    };
}


const hatLabel = document.getElementById("goober-maker-hat");
const suitLabel = document.getElementById("goober-maker-suit");
const handLabel = document.getElementById("goober-maker-hand");
const colorLabel = document.getElementById("goober-maker-color");
const eyesLabel = document.getElementById("goober-maker-eyes");

const gooberCanvas = document.getElementById("goober-maker-goober");
const downloadGooberButton = document.getElementById("goober-maker-download-goober");


function updateSkin() {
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
    
    const eyes = cosmetics[skin["eyes"]];
    eyesLabel.textContent = eyes["name"];
    eyesLabel.style.color = rarityLookup[color["rarity"]] ?? "#75a7e0";
    
    generateGoober(gooberCanvas, skin["hat"], skin["suit"], skin["hand"], skin["color"], skin["eyes"]);
}


updateSkin();
cosmeticListButtons["hat"].onclick();


downloadGooberButton.onclick = function(event) {
    const dataUrl = gooberCanvas.toDataURL("image/png");
    const link = document.createElement("a");
    
    link.href = dataUrl;
    link.download = "goober.png";
    
    link.click();
};