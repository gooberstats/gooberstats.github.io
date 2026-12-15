import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";


export class NoLevelsFoundError extends Error {
    constructor(message) {
        super(message);
        this.name = "NoLevelsFoundError";
    }
}


export class NoRecordsFoundError extends Error {
    constructor(message) {
        super(message);
        this.name = "NoRecordsFoundError";
    }
}


export class RequestError extends Error {
    constructor(message) {
        super(message);
        this.name = "RequestError";
    }
}


class Client {
    #baseUrl;
    #githubSeasonsUrl;
    #supabaseUrl;
    #supabaseKey;
    
    
    constructor() {
        this.#baseUrl = "https://goob-api.matrixical-gd.workers.dev";
        this.#githubSeasonsUrl = "https://raw.githubusercontent.com/matrixical/goober-dash-info/refs/heads/main/seasons/";
        
        this.#supabaseUrl = "https://agsmibwempzwmmfegycl.supabase.co";
        this.#supabaseKey = "sb_publishable_1rQ_SBRlq7T0JAMe6z4ehw_CS-iLxFH";
        this.supabase = null;
        
        this.config = {};
        
        this.currentSeason = 0;
        
        this.init();
    }
    
    
    async init() {
        this.config = {
            "cosmetics":{"body_default":{"level":1,"name":"Normal","type":"body"},"color_beige":{"level":3,"name":"Beige","type":"color"},"color_blue_bone":{"level":13,"name":"Blue Bone","type":"color"},"color_blue_pink":{"level":4,"name":"Blue/Pink","type":"color"},"color_brown":{"level":3,"name":"Brown","type":"color"},"color_cyan_pink":{"level":5,"name":"Cyan/Pink","type":"color","rarity":"epic"},"color_cyan_yellow":{"level":6,"name":"Cyan/Yellow","type":"color"},"color_default":{"level":1,"name":"Blue","type":"color"},"color_dots_blue_pink":{"level":10,"name":"Blue/Pink Dots","type":"color"},"color_dots_cyan_pink":{"level":11,"name":"Cyan/Pink Dots","type":"color","rarity":"epic"},"color_dots_cyan_yellow":{"level":12,"name":"Cyan/Yellow Dots","type":"color"},"color_dots_indigo_green":{"level":12,"name":"Indigo/Green Dots","type":"color"},"color_dots_lemon_lime":{"level":12,"name":"Lemon/Lime Dots","type":"color","rarity":"epic"},"color_dots_lime_lemon":{"level":10,"name":"Lime/Lemon Dots","type":"color"},"color_dots_navy_peach":{"level":11,"name":"Navy/Peach Dots","type":"color","rarity":"rare"},"color_dots_pink_cyan":{"level":10,"name":"Pink/Cyan Dots","type":"color","rarity":"rare"},"color_dots_purple_gold":{"level":11,"name":"Purple/Gold Dots","type":"color"},"color_dots_purple_teal":{"level":10,"name":"Purple/Teal Dots","type":"color","rarity":"epic"},"color_dots_red_yellow":{"level":11,"name":"Red/Yellow Dots","type":"color"},"color_dots_yellow_pink":{"level":12,"name":"Yellow/Pink Dots","type":"color","rarity":"rare"},"color_green":{"level":1,"name":"Green","type":"color"},"color_green_bone":{"level":13,"name":"Green Bone","type":"color"},"color_indigo_green":{"level":6,"name":"Indigo/Green","type":"color"},"color_lemon_lime":{"level":6,"name":"Lemon/Lime","type":"color","rarity":"epic"},"color_lime_lemon":{"level":4,"name":"Lime/Lemon","type":"color"},"color_navy":{"level":2,"name":"Navy","type":"color","rarity":"epic"},"color_navy_peach":{"level":5,"name":"Navy/Peach","type":"color","rarity":"rare"},"color_orange":{"level":2,"name":"Orange","type":"color"},"color_pink":{"level":2,"name":"Pink","type":"color"},"color_pink_cyan":{"level":4,"name":"Pink/Cyan","type":"color","rarity":"rare"},"color_purple":{"level":2,"name":"Purple","type":"color","rarity":"rare"},"color_purple_gold":{"level":5,"name":"Purple/Gold","type":"color"},"color_purple_teal":{"level":4,"name":"Purple/Teal","type":"color","rarity":"epic"},"color_red":{"level":1,"name":"Red","type":"color"},"color_red_bone":{"level":13,"name":"Red Bone","type":"color","rarity":"rare"},"color_red_yellow":{"level":5,"name":"Red/Yellow","type":"color"},"color_rose":{"level":3,"name":"Rose","type":"color","rarity":"rare"},"color_skelly":{"level":1,"name":"Skelly","type":"color","rarity":"legendary"},"color_stripes_blue_pink":{"level":7,"name":"Blue/Pink Stripes","type":"color"},"color_stripes_cyan_pink":{"level":8,"name":"Cyan/Pink Stripes","type":"color","rarity":"epic"},"color_stripes_cyan_yellow":{"level":9,"name":"Cyan/Yellow Stripes","type":"color"},"color_stripes_indigo_green":{"level":9,"name":"Indigo/Green Stripes","type":"color"},"color_stripes_lemon_lime":{"level":9,"name":"Lemon/Lime Stripes","type":"color","rarity":"epic"},"color_stripes_lime_lemon":{"level":7,"name":"Lime/Lemon Stripes","type":"color"},"color_stripes_navy_peach":{"level":8,"name":"Navy/Peach Stripes","type":"color","rarity":"rare"},"color_stripes_pink_cyan":{"level":7,"name":"Pink/Cyan Stripes","type":"color","rarity":"rare"},"color_stripes_purple_gold":{"level":8,"name":"Purple/Gold Stripes","type":"color"},"color_stripes_purple_teal":{"level":7,"name":"Purple/Teal Stripes","type":"color","rarity":"epic"},"color_stripes_red_yellow":{"level":8,"name":"Red/Yellow Stripes","type":"color"},"color_stripes_yellow_pink":{"level":9,"name":"Yellow/Pink Stripes","type":"color","rarity":"rare"},"color_white":{"level":3,"name":"White","type":"color","rarity":"epic"},"color_yellow":{"level":1,"name":"Yellow","type":"color"},"color_yellow_bone":{"level":13,"name":"Yellow Bone","type":"color","rarity":"epic"},"color_yellow_pink":{"level":6,"name":"Yellow/Pink","type":"color","rarity":"rare"},"emote_anger":{"level":7,"name":"The Rage","type":"emote","rarity":"common"},"emote_boo":{"level":12,"name":"Boourns","type":"emote","rarity":"common"},"emote_bullseye":{"level":12,"name":"Bullseye!","type":"emote","rarity":"legendary"},"emote_certified":{"level":1,"name":"Certified!","type":"emote","rarity":"legendary"},"emote_crownround":{"level":13,"name":"Crown Round","type":"emote","rarity":"epic"},"emote_cry":{"level":6,"name":"Cry","type":"emote","rarity":"epic"},"emote_dizzy":{"level":11,"name":"Dizzy","type":"emote","rarity":"epic"},"emote_dogpoop":{"level":10,"name":"Dog poop","type":"emote","rarity":"rare"},"emote_easypeasy":{"level":13,"name":"Easy-Peasy","type":"emote","rarity":"common"},"emote_egg":{"level":1,"name":"Egg","type":"emote","rarity":"legendary"},"emote_facepalm":{"level":11,"name":"Facepalm","type":"emote","rarity":"rare"},"emote_flex":{"level":11,"name":"The Flex","type":"emote","rarity":"common"},"emote_foamfinger":{"level":9,"name":"The Finger","type":"emote","rarity":"rare"},"emote_giveup":{"level":9,"name":"The Flag","type":"emote","rarity":"common"},"emote_golf":{"level":1,"name":"Hole In One","type":"emote","rarity":"legendary"},"emote_goodluck":{"level":5,"name":"Good Luck","type":"emote","rarity":"common"},"emote_haha":{"level":8,"name":"Ha ha","type":"emote","rarity":"rare"},"emote_handshake":{"level":7,"name":"Mhhmmm","type":"emote","rarity":"common"},"emote_hatred":{"level":10,"name":"The Hate","type":"emote","rarity":"common"},"emote_heartbroken":{"level":5,"name":"Heartbroken","type":"emote","rarity":"rare"},"emote_high5":{"level":8,"name":"The 5","type":"emote","rarity":"common"},"emote_hohoho":{"level":12,"name":"Ho Ho Ho","type":"emote","rarity":"legendary"},"emote_judge":{"level":1,"name":"Overruled!","type":"emote","rarity":"legendary"},"emote_kingme":{"level":12,"name":"King Me!","type":"emote","rarity":"epic"},"emote_kiss":{"level":7,"name":"Kiss","type":"emote","rarity":"epic"},"emote_lag":{"level":6,"name":"Lag","type":"emote","rarity":"rare"},"emote_laugh":{"level":5,"name":"Laugh","type":"emote","rarity":"epic"},"emote_letsgo":{"level":1,"name":"Let's Go!","type":"emote","rarity":"legendary"},"emote_lol":{"level":13,"name":"LOL","type":"emote","rarity":"common"},"emote_nap":{"level":8,"name":"Nap","type":"emote","rarity":"common"},"emote_ok":{"level":7,"name":"Niiiiice","type":"emote","rarity":"rare"},"emote_onenil":{"level":12,"name":"1-0","type":"emote","rarity":"rare"},"emote_pixelcat":{"level":9,"name":"The Cat","type":"emote","rarity":"common"},"emote_poop":{"level":10,"name":"Poop","type":"emote","rarity":"common"},"emote_prayer":{"level":11,"name":"Please...","type":"emote","rarity":"common"},"emote_rage":{"level":10,"name":"Rage","type":"emote","rarity":"epic"},"emote_skull":{"level":12,"name":"Skull","type":"emote","rarity":"legendary"},"emote_stunned":{"level":9,"name":"Stunned","type":"emote","rarity":"epic"},"emote_surprised":{"level":12,"name":"What!?","type":"emote","rarity":"common"},"emote_swat":{"level":1,"name":"Swat","type":"emote","rarity":"legendary"},"emote_thumbsup":{"level":5,"name":"Thumbs up","type":"emote","rarity":"common"},"emote_trophy":{"level":6,"name":"#1","type":"emote","rarity":"common"},"emote_wheel":{"level":13,"name":"Prize Round","type":"emote","rarity":"rare"},"emote_wink":{"level":8,"name":"Wink","type":"emote","rarity":"epic"},"emote_zz":{"level":6,"name":"Zz","type":"emote","rarity":"common"},"hand_balloon":{"level":1,"name":"Balloon","type":"hand","rarity":"legendary"},"hand_bamboo":{"level":8,"name":"Bamboo","type":"hand"},"hand_banana":{"level":13,"name":"Banana","type":"hand","rarity":"common"},"hand_bat":{"level":9,"name":"Bat","type":"hand","rarity":"rare"},"hand_birdwings":{"level":1,"name":"Wings","type":"hand","rarity":"legendary"},"hand_bone":{"level":4,"name":"Bone","type":"hand"},"hand_bow":{"level":12,"name":"Bow and Arrow","type":"hand","rarity":"legendary"},"hand_bowlingpin":{"level":10,"name":"Bowling Pin","type":"hand"},"hand_briefcase":{"level":11,"name":"Briefcase","type":"hand","rarity":"common"},"hand_carrot":{"level":9,"name":"Carrot","type":"hand","rarity":"epic"},"hand_chainsaw":{"level":1,"name":"Chainsaw","type":"hand","rarity":"legendary"},"hand_dark_knight":{"level":3,"name":"Dark Sword","type":"hand","rarity":"epic"},"hand_default":{"level":3,"name":"None","type":"hand"},"hand_devil":{"level":9,"name":"Devil's Fork","type":"hand"},"hand_driver":{"level":1,"name":"Driver","type":"hand","rarity":"legendary"},"hand_fairy":{"level":3,"name":"Wand","type":"hand"},"hand_fish":{"level":13,"name":"Fish","type":"hand","rarity":"rare"},"hand_football":{"level":5,"name":"Football","type":"hand"},"hand_fudgepop":{"level":10,"name":"Fudge Pop","type":"hand","rarity":"common"},"hand_gavel":{"level":1,"name":"Gavel","type":"hand","rarity":"legendary"},"hand_goldstatue":{"level":12,"name":"Gold Statue","type":"hand","rarity":"rare"},"hand_hammer":{"level":1,"name":"Hammer","type":"hand","rarity":"legendary"},"hand_harp":{"level":9,"name":"Harp","type":"hand"},"hand_hockeystick":{"level":7,"name":"Hockey Stick","type":"hand","rarity":"rare"},"hand_knife":{"level":1,"name":"Knife","type":"hand","rarity":"legendary"},"hand_laserblade":{"level":3,"name":"Laser Blade","type":"hand","rarity":"legendary"},"hand_light_knight":{"level":5,"name":"Light Sword","type":"hand","rarity":"rare"},"hand_lollipop":{"level":13,"name":"Lollipop","type":"hand","rarity":"common"},"hand_lunchbox":{"level":11,"name":"Lunch Box","type":"hand","rarity":"common"},"hand_magnifier":{"level":5,"name":"Magnifying Glass","type":"hand","rarity":"epic"},"hand_maracas":{"level":3,"name":"Maracas","type":"hand","rarity":"rare"},"hand_microphone":{"level":8,"name":"Microphone","type":"hand","rarity":"epic"},"hand_paintbrush":{"level":11,"name":"Paint Brush","type":"hand","rarity":"rare"},"hand_phone":{"level":4,"name":"Smart Phone","type":"hand","rarity":"epic"},"hand_pickaxe":{"level":13,"name":"Pickaxe","type":"hand","rarity":"epic"},"hand_pirate":{"level":6,"name":"Pirate","type":"hand","rarity":"epic"},"hand_plunger":{"level":1,"name":"Plunger","type":"hand","rarity":"legendary"},"hand_rattle":{"level":5,"name":"Rattle","type":"hand","rarity":"common"},"hand_raygun":{"level":7,"name":"Ray Gun","type":"hand","rarity":"epic"},"hand_rose":{"level":7,"name":"Rose","type":"hand","rarity":"common"},"hand_royalsceptre":{"level":12,"name":"Royal Sceptre","type":"hand","rarity":"epic"},"hand_sai":{"level":8,"name":"Sai","type":"hand","rarity":"rare"},"hand_santa":{"level":12,"name":"Santa Bell","type":"hand","rarity":"legendary"},"hand_sceptre":{"level":3,"name":"Sceptre","type":"hand"},"hand_scientist":{"level":10,"name":"Flask","type":"hand","rarity":"epic"},"hand_scuba":{"level":6,"name":"Spear Gun","type":"hand","rarity":"rare"},"hand_scythe":{"level":12,"name":"Scythe","type":"hand","rarity":"legendary"},"hand_soap":{"level":8,"name":"Soap","type":"hand"},"hand_spatula":{"level":4,"name":"Spatula","type":"hand","rarity":"rare"},"hand_spoon":{"level":12,"name":"Spoon","type":"hand","rarity":"common"},"hand_staff":{"level":11,"name":"Staff","type":"hand","rarity":"epic"},"hand_stick":{"level":12,"name":"Stick","type":"hand"},"hand_swatter":{"level":1,"name":"Swatter","type":"hand","rarity":"legendary"},"hand_viking":{"level":10,"name":"Axe","type":"hand","rarity":"rare"},"hand_waterbottle":{"level":6,"name":"Water Bottle","type":"hand"},"hand_woodaxe":{"level":6,"name":"Wood Axe","type":"hand"},"hand_wrench":{"level":7,"name":"Wrench","type":"hand"},"hand_yarn":{"level":4,"name":"Yarn Ball","type":"hand","rarity":"common"},"hat_alien":{"level":7,"name":"Antennae Eyes","type":"hat","rarity":"epic"},"hat_angel":{"level":9,"name":"Angel","type":"hat"},"hat_antennae":{"level":2,"name":"Antennae","type":"hat","rarity":"epic"},"hat_aviator":{"level":1,"name":"Aviator","type":"hat","rarity":"legendary"},"hat_baby":{"level":5,"name":"Baby","type":"hat"},"hat_baseball":{"level":9,"name":"Baseball Cap","type":"hat","rarity":"rare"},"hat_beaver":{"level":12,"name":"Beaver","type":"hat"},"hat_bunny":{"level":9,"name":"Bunny","type":"hat","rarity":"epic"},"hat_cat":{"level":4,"name":"Cat","type":"hat"},"hat_chef":{"level":4,"name":"Chef","type":"hat","rarity":"rare"},"hat_chicken":{"level":1,"name":"Chicken","type":"hat","rarity":"rare"},"hat_cowboyhat":{"level":2,"name":"Cowboy","type":"hat","rarity":"rare"},"hat_crown":{"level":12,"name":"Crown","type":"hat","rarity":"epic"},"hat_dark_knight":{"level":3,"name":"Dark Knight","type":"hat","rarity":"epic"},"hat_default":{"level":1,"name":"None","type":"hat"},"hat_devil":{"level":9,"name":"Devil Horns","type":"hat"},"hat_dino":{"level":10,"name":"Dino","type":"hat"},"hat_dog":{"level":4,"name":"Dog","type":"hat"},"hat_fairy":{"level":3,"name":"Fairy Mask","type":"hat"},"hat_feathercap":{"level":12,"name":"Feather Cap","type":"hat","rarity":"legendary"},"hat_fedora":{"level":11,"name":"Fedora","type":"hat","rarity":"common"},"hat_firefighter":{"level":1,"name":"Firefighter","type":"hat"},"hat_flower":{"level":1,"name":"Flower","type":"hat"},"hat_flyhead":{"level":1,"name":"House Fly","type":"hat","rarity":"legendary"},"hat_football":{"level":5,"name":"Football Helmet","type":"hat"},"hat_glasses":{"level":11,"name":"Glasses","type":"hat"},"hat_goalie":{"level":1,"name":"Goalie","type":"hat","rarity":"legendary"},"hat_golfhat":{"level":1,"name":"Golf Hat","type":"hat","rarity":"legendary"},"hat_hardhat":{"level":7,"name":"Hard Hat","type":"hat"},"hat_headband":{"level":8,"name":"Headband","type":"hat","rarity":"rare"},"hat_hockey":{"level":7,"name":"Hockey Helmet","type":"hat","rarity":"rare"},"hat_horse":{"level":12,"name":"Horse","type":"hat"},"hat_koala":{"level":13,"name":"Koala","type":"hat","rarity":"common"},"hat_light_knight":{"level":5,"name":"Light Knight","type":"hat","rarity":"rare"},"hat_lion":{"level":7,"name":"Lion","type":"hat"},"hat_lumberjack":{"level":6,"name":"Cap N Stache","type":"hat"},"hat_monkey":{"level":13,"name":"Monkey","type":"hat","rarity":"common"},"hat_moustache":{"level":4,"name":"Moustache","type":"hat","rarity":"epic"},"hat_panda":{"level":8,"name":"Panda","type":"hat"},"hat_pencil":{"level":1,"name":"Pencil","type":"hat","rarity":"legendary"},"hat_perm":{"level":11,"name":"Perm","type":"hat","rarity":"rare"},"hat_pharaoh":{"level":3,"name":"Pharaoh","type":"hat"},"hat_pirate":{"level":6,"name":"Pirate","type":"hat","rarity":"epic"},"hat_plumber":{"level":1,"name":"Plumber","type":"hat","rarity":"legendary"},"hat_polar":{"level":13,"name":"Polar","type":"hat","rarity":"rare"},"hat_police":{"level":2,"name":"Police","type":"hat"},"hat_pompadour":{"level":8,"name":"Pompadour","type":"hat","rarity":"epic"},"hat_pumpkin":{"level":1,"name":"Pumpkin Head","type":"hat","rarity":"legendary"},"hat_rainbow":{"level":10,"name":"Rainbow Wig","type":"hat"},"hat_robot":{"level":2,"name":"Robot","type":"hat"},"hat_santa":{"level":12,"name":"Santa Hat","type":"hat","rarity":"legendary"},"hat_scaryclown":{"level":1,"name":"Scary Clown","type":"hat","rarity":"legendary"},"hat_scientist":{"level":10,"name":"Scientist","type":"hat","rarity":"epic"},"hat_scuba":{"level":6,"name":"Scuba Mask","type":"hat","rarity":"rare"},"hat_sherlock":{"level":5,"name":"Sherlock","type":"hat","rarity":"epic"},"hat_showercap":{"level":8,"name":"Shower Cap","type":"hat"},"hat_skullhood":{"level":12,"name":"Skull Hood","type":"hat","rarity":"legendary"},"hat_sombrero":{"level":3,"name":"Sombrero","type":"hat","rarity":"rare"},"hat_space":{"level":1,"name":"Space","type":"hat"},"hat_sweatband":{"level":6,"name":"Sweatband","type":"hat"},"hat_tophat":{"level":12,"name":"Top Hat","type":"hat","rarity":"rare"},"hat_toucan":{"level":13,"name":"Toucan","type":"hat","rarity":"epic"},"hat_unicorn":{"level":1,"name":"Unicorn","type":"hat","rarity":"epic"},"hat_viking":{"level":10,"name":"Viking","type":"hat","rarity":"rare"},"hat_wig":{"level":1,"name":"Wig","type":"hat","rarity":"legendary"},"hat_wizard":{"level":11,"name":"Wizard","type":"hat","rarity":"epic"},"suit_alien":{"level":7,"name":"Alien","type":"suit","rarity":"epic"},"suit_angel":{"level":9,"name":"Angel","type":"suit"},"suit_apron":{"level":4,"name":"Apron","type":"suit","rarity":"rare"},"suit_archer":{"level":12,"name":"Archer","type":"suit","rarity":"legendary"},"suit_baby":{"level":5,"name":"Diaper","type":"suit"},"suit_banana":{"level":4,"name":"Banana","type":"suit","rarity":"epic"},"suit_baseball":{"level":9,"name":"Baseball","type":"suit","rarity":"rare"},"suit_beaver":{"level":12,"name":"Beaver","type":"suit"},"suit_bee":{"level":2,"name":"Bee","type":"suit","rarity":"epic"},"suit_birdsuit":{"level":1,"name":"Bird Suit","type":"suit","rarity":"legendary"},"suit_bunny":{"level":9,"name":"Bunny","type":"suit","rarity":"epic"},"suit_cat":{"level":4,"name":"Cat","type":"suit"},"suit_cloak":{"level":12,"name":"Dark Cloak","type":"suit","rarity":"legendary"},"suit_clownpants":{"level":10,"name":"Clown Pants","type":"suit"},"suit_construction":{"level":7,"name":"Reflective Vest","type":"suit"},"suit_corn":{"level":11,"name":"Corn","type":"suit"},"suit_cowboy":{"level":2,"name":"Cowboy","type":"suit","rarity":"rare"},"suit_dark_knight":{"level":3,"name":"Dark Knight","type":"suit","rarity":"epic"},"suit_default":{"level":1,"name":"None","type":"suit"},"suit_devil":{"level":9,"name":"Devil's Undies","type":"suit"},"suit_dino":{"level":10,"name":"Dino","type":"suit"},"suit_dog":{"level":4,"name":"Dog","type":"suit"},"suit_fairy":{"level":3,"name":"Fairy","type":"suit"},"suit_firefighter":{"level":1,"name":"Firefighter","type":"suit"},"suit_flysuit":{"level":1,"name":"House Fly","type":"suit","rarity":"legendary"},"suit_football":{"level":5,"name":"Footballer","type":"suit"},"suit_frank":{"level":1,"name":"Frank","type":"suit"},"suit_greenjacket":{"level":1,"name":"Green Jacket","type":"suit","rarity":"legendary"},"suit_hockey":{"level":7,"name":"Hockey Sweater","type":"suit","rarity":"rare"},"suit_judge":{"level":1,"name":"Judge Robes","type":"suit","rarity":"legendary"},"suit_jumpsuit":{"level":8,"name":"Jumpsuit","type":"suit","rarity":"epic"},"suit_koala":{"level":13,"name":"Koala","type":"suit","rarity":"common"},"suit_light_knight":{"level":5,"name":"Light Knight","type":"suit","rarity":"rare"},"suit_lion":{"level":7,"name":"Lion","type":"suit"},"suit_lumberjack":{"level":6,"name":"Lumberjack","type":"suit"},"suit_monkey":{"level":13,"name":"Monkey","type":"suit","rarity":"common"},"suit_mummy":{"level":3,"name":"Mummy","type":"suit"},"suit_ninja":{"level":8,"name":"Ninja","type":"suit","rarity":"rare"},"suit_overalls":{"level":1,"name":"Overalls","type":"suit","rarity":"legendary"},"suit_painter":{"level":11,"name":"Painter","type":"suit","rarity":"rare"},"suit_panda":{"level":8,"name":"Panda","type":"suit"},"suit_pea_pod":{"level":12,"name":"Pea Pod","type":"suit","rarity":"rare"},"suit_pirate":{"level":6,"name":"Pirate","type":"suit","rarity":"epic"},"suit_polar":{"level":13,"name":"Polar Bear","type":"suit","rarity":"rare"},"suit_police":{"level":2,"name":"Police","type":"suit"},"suit_poncho":{"level":3,"name":"Poncho","type":"suit","rarity":"rare"},"suit_prisoner":{"level":1,"name":"Prisoner","type":"suit","rarity":"legendary"},"suit_robot":{"level":2,"name":"Robot","type":"suit"},"suit_royalrobes":{"level":12,"name":"Royal Robes","type":"suit","rarity":"epic"},"suit_santa":{"level":12,"name":"Santa","type":"suit","rarity":"legendary"},"suit_scarecrow":{"level":1,"name":"Scarecrow","type":"suit","rarity":"legendary"},"suit_scaryclown":{"level":1,"name":"Clowny","type":"suit","rarity":"legendary"},"suit_scientist":{"level":10,"name":"Scientist","type":"suit","rarity":"epic"},"suit_scuba":{"level":6,"name":"Scuba Diver","type":"suit","rarity":"rare"},"suit_sherlock":{"level":5,"name":"Sherlock","type":"suit","rarity":"epic"},"suit_space":{"level":1,"name":"Space","type":"suit"},"suit_suit":{"level":11,"name":"Suit","type":"suit","rarity":"common"},"suit_toolbelt":{"level":1,"name":"Tool Belt","type":"suit","rarity":"legendary"},"suit_toucan":{"level":13,"name":"Toucan","type":"suit","rarity":"epic"},"suit_towel":{"level":8,"name":"Towel","type":"suit"},"suit_tracksuit":{"level":6,"name":"Track Suit","type":"suit"},"suit_tux":{"level":12,"name":"Tuxedo","type":"suit","rarity":"rare"},"suit_viking":{"level":10,"name":"Viking","type":"suit","rarity":"rare"},"suit_wizard":{"level":11,"name":"Wizard","type":"suit","rarity":"epic"}},
            "template": {
                "duration": 1209600,
                "start_number": 2,
                "start_time": 1699047550,
            }
        };
        
        this.currentSeason = this.getCurrentSeason();
        
        this.supabase = createClient(this.#supabaseUrl, this.#supabaseKey);
    }
    
    
    async #httpsSend(urlEnding, method, payload) {
        const url = `${this.#baseUrl}${urlEnding}`;
        
        const parameters = { "method": method };
        
        if (payload) {
            parameters["body"] = JSON.stringify(payload);
        }
        
        let response = null;
        
        try {
            response = await fetch(url, parameters);
        } catch (error) {
            throw new RequestError("Error while sending HTTPS request!");
        }
        
        if (!response.ok) {
            throw new RequestError("Error while sending HTTPS request!");
        }
        
        const json = await response.json();
        return json;
    }
    
    
    async usernameToUuids(username) {
        const response = await this.#httpsSend("/uuid", "POST", { "username": username });
        return response;
    }
    
    
    async getUsers(uuids) {
        const response = await this.#httpsSend("/getUsers", "POST", { "uuids": uuids });
        return response;
    }
    
    
    async getFullUser(uuid) {
        const response = await this.#httpsSend("/getUser", "POST", { "uuid": uuid });
        return response;
    }
    
    
    async queryLevelsTopRated(timeRange) {
        const response = await this.#httpsSend("/getLevelsTopRated", "POST", {
            "timeRange": timeRange,
        });
        return response;
    }
    
    
    async queryLevelsMostFavorited(timeRange) {
        const response = await this.#httpsSend("/getLevelsMostFavorited", "POST", {
            "timeRange": timeRange,
        });
        return response;
    }
    
    
    async queryLevelsNew() {
        const response = await this.#httpsSend("/getLevelsNew", "GET");
        return response;
    }
    
    
    async queryLevelsCurated() {
        const response = await this.#httpsSend("/getLevelsCertified", "GET");
        return response;
    }
    
    
    async queryLevelsSearch(query) {
        try {
            const response = await this.#httpsSend("/getLevelsSearch", "POST", {
                "query": query,
            });
            return response;
        } catch (error) {
            throw new NoLevelsFoundError("No levels found!");
        }
    }
    
    
    async queryTimeTrialLeaderboard(uuid, limit = 25) {
        try {
            const response = await this.#httpsSend("/getTimeTrial", "POST", {
                "uuid": uuid,
                "limit": limit,
            });
            return response;
        } catch (error) {
            throw new NoRecordsFoundError("Could not find time trial leaderboard!");
        }
    }
    
    
    getCurrentSeason() {
        const currentSeasonTemplate = this.config["template"];
        const elapsed = Math.floor(Date.now() / 1000) - currentSeasonTemplate["start_time"];
        
        return Math.floor(elapsed / currentSeasonTemplate["duration"]) + currentSeasonTemplate["start_number"];
    }
    
    
    async getLeaderboard(leaderboardType, season, cursor = "") {
        let response = null;
        
        try {
            if (season < this.currentSeason) {
                response = await (await fetch(`${this.#githubSeasonsUrl}${season}.json`, { "Cache-Control": "public, max-age=31536000" })).json();
                
                if (leaderboardType.includes("country")) {
                    const country = leaderboardType.split(".")[1];
                    const newLeaderboard = [];
                    
                    for (const record of response) {
                        if (record["country"] == country) {
                            newLeaderboard.push(record);
                            newLeaderboard.at(-1)["rank"] = newLeaderboard.length;
                        }
                    }
                    
                    if (newLeaderboard.length == 0) {
                        throw new RequestError();
                    }
                    
                    response = newLeaderboard;
                }
            } else {
                response = await this.#httpsSend("/getLeaderboard", "POST", {
                    "leaderboardType": leaderboardType,
                    "season": season,
                    "limit": 100,
                    "cursor": cursor,
                });
            }
        } catch (error) {
            if (error instanceof RequestError) {
                throw new NoRecordsFoundError("Could not find leaderboard!");
            }
        }
        
        return response;
    }
    
    
    async getUserRecords(uuid) {
        const response = await this.supabase
            .from("records")
            .select("season, rank, score")
            .eq("user_id", uuid)
            .order("season", { "ascending": false });
        
        return response["data"];
    }
}


export const client = new Client();