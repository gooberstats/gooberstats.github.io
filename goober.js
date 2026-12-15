// Original code by Tank8k / GoodGoob


export async function generateGoober(canvas, hat, suit, hand, color, eyes = "eyes") {
    canvas.width = 380;
    canvas.height = 530;
    
    const context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    
    const isSkelly = color == "color_skelly";
    const layers = [];
    
    if (hand == "hand_birdwings") {
        layers.push("0_left_hand/left_hand_wing");
    } else if (suit == "suit_robot") {
        layers.push("0_left_hand/left_hand_robot");
    } else if (isSkelly) {
        layers.push("0_left_hand/left_hand_skelly");
    } else {
        layers.push("0_left_hand/left_hand");
    }
    
    if (suit == "suit_robot") {
        layers.push("1_left_leg/left_leg_robot");
    } else if (isSkelly) {
        layers.push("1_left_leg/left_leg_skelly");
    } else {
        layers.push("1_left_leg/left_leg");
    }
    
    const suitBack = [
        "suit_angel",
        "suit_archer",
        "suit_beaver",
        "suit_bee",
        "suit_bunny",
        "suit_cat",
        "suit_devil",
        "suit_dino",
        "suit_dog",
        "suit_fly",
        "suit_koala",
        "suit_lion",
        "suit_monkey",
        "suit_polar",
    ];
    
    if (suitBack.includes(suit)) {
        layers.push(`2_suit_back/${suit}`);
    }
    
    const handBack = [
        "hand_bow",
        "hand_sai",
    ]
    
    if (handBack.includes(hand)) {
        layers.push(`4_hand_back/${hand}`);
    }
    
    const hatBack = [
        "hat_alien",
        "hat_antennae",
        "hat_bunny",
        "hat_monkey",
        "hat_polar",
        "hat_robot",
        "hat_wig",
        "hat_scaryclown",
    ];
    
    if (hatBack.includes(hat)) {
        layers.push(`3_hat_back/${hat}`);
    }
    
    layers.push(`5_color/${color ? color : "color_default"}`);
    
    if (hat == "hat_scaryclown") {
        layers.push(`10_hat/hat_face_scaryclown`);
    }
    
    if (!isSkelly) {
        layers.push("6_mouth/mouth");
        layers.push(`7_eyes/${eyes}`)
    }
    
    layers.push(`8_suit/${suit ? suit : "suit_default"}`);
    
    if (suit == "suit_robot") {
        layers.push("9_right_leg/right_leg_robot");
    } else if (isSkelly) {
        layers.push("9_right_leg/right_leg_skelly");
    } else {
        layers.push("9_right_leg/right_leg");
    }
    
    if (hat != "hat_flyhead") {
        layers.push(`10_hat/${hat ? hat : "hat_default"}`);
    }
    
    if (hat == "hat_devil") {
        layers.push(`10_hat/hat_devil_ear`);
    }
    
    if (hand != "hand_birdwings") {
        layers.push(`11_hand/${hand ? hand : "hand_default"}`);
    }
    
    if (hand == "hand_birdwings") {
        layers.push("12_right_hand/right_hand_wing");
    } else if (suit == "suit_robot") {
        layers.push("12_right_hand/right_hand_robot");
    } else if (isSkelly) {
        layers.push("12_right_hand/right_hand_skelly");
    } else {
        layers.push("12_right_hand/right_hand");
    }
    
    const suitFront = [
        "suit_viking",
        "suit_wizard",
    ];
    
    if (suitFront.includes(suit)) {
        layers.push(`13_suit_front/${suit}`);
    }
    
    const hatFront = [
        "hat_flyhead",
    ];
    
    if (hatFront.includes(hat)) {
        layers.push(`14_hat_front/${hat}`);
    }
    
    const basePath = "../assets/goober";
    
    for (const path of layers) {
        const image = new Image;
        image.src = `${basePath}/${path}.png`;
        
        await new Promise((resolve) => image.onload = resolve);
        
        if (path == "10_hat/hat_devil_ear") {
            const temporaryCanvas = document.createElement("canvas");
            temporaryCanvas.width = canvas.width;
            temporaryCanvas.height = canvas.height;
            
            const temporaryContext = temporaryCanvas.getContext("2d");
            
            temporaryContext.drawImage(image, 0, 0);
            
            temporaryContext.globalCompositeOperation = "multiply";
            const [r, g, b, a] = context.getImageData(190, 220, 1, 1)["data"];
            
            temporaryContext.fillStyle = `rgba(${r}, ${g}, ${b}, ${a / 255})`;
            temporaryContext.fillRect(0, 0, temporaryCanvas.width, temporaryCanvas.height);
            
            temporaryContext.globalCompositeOperation = "destination-in";
            temporaryContext.drawImage(image, 0, 0);
            context.drawImage(temporaryCanvas, 0, 0);
            continue
        }
        
        context.drawImage(image, 0, 0);
    }
}