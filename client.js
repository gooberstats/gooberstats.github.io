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
            "cosmetics":{"body_default":{"level":1,"name":"Normal","type":"body"},"color_beige":{"color":"beige","level":3,"name":"Beige","type":"color"},"color_blue_bone":{"color":"blue","level":13,"name":"BlueBone","type":"color"},"color_blue_pink":{"color":"blue-pink","level":4,"name":"Blue/Pink","type":"color"},"color_brown":{"color":"brown","level":3,"name":"Brown","type":"color"},"color_cyan_pink":{"color":"cyan-pink","level":5,"name":"Cyan/Pink","rarity":"epic","type":"color"},"color_cyan_yellow":{"color":"cyan-yellow","level":6,"name":"Cyan/Yellow","type":"color"},"color_default":{"color":"blue","level":1,"name":"Blue","type":"color"},"color_dots_blue_pink":{"color":"blue-pink","level":10,"name":"Blue/PinkDots","type":"color"},"color_dots_cyan_pink":{"color":"cyan-pink","level":11,"name":"Cyan/PinkDots","rarity":"epic","type":"color"},"color_dots_cyan_yellow":{"color":"cyan-yellow","level":12,"name":"Cyan/YellowDots","type":"color"},"color_dots_indigo_green":{"color":"indigo-green","level":12,"name":"Indigo/GreenDots","type":"color"},"color_dots_lemon_lime":{"color":"lemon-lime","level":12,"name":"Lemon/LimeDots","rarity":"epic","type":"color"},"color_dots_lime_lemon":{"color":"lime-lemon","level":10,"name":"Lime/LemonDots","type":"color"},"color_dots_navy_peach":{"color":"navy-peach","level":11,"name":"Navy/PeachDots","rarity":"rare","type":"color"},"color_dots_pink_cyan":{"color":"pink-cyan","level":10,"name":"Pink/CyanDots","rarity":"rare","type":"color"},"color_dots_purple_gold":{"color":"purple-gold","level":11,"name":"Purple/GoldDots","type":"color"},"color_dots_purple_teal":{"color":"purple-teal","level":10,"name":"Purple/TealDots","rarity":"epic","type":"color"},"color_dots_red_yellow":{"color":"red-yellow","level":11,"name":"Red/YellowDots","type":"color"},"color_dots_yellow_pink":{"color":"yellow-pink","level":12,"name":"Yellow/PinkDots","rarity":"rare","type":"color"},"color_green":{"color":"green","level":1,"name":"Green","type":"color"},"color_green_bone":{"color":"green","level":13,"name":"GreenBone","type":"color"},"color_indigo_green":{"color":"indigo-green","level":6,"name":"Indigo/Green","type":"color"},"color_lemon_lime":{"color":"lemon-lime","level":6,"name":"Lemon/Lime","rarity":"epic","type":"color"},"color_lime_lemon":{"color":"lime-lemon","level":4,"name":"Lime/Lemon","type":"color"},"color_navy":{"color":"blue_dark","level":2,"name":"Navy","rarity":"epic","type":"color"},"color_navy_peach":{"color":"navy-peach","level":5,"name":"Navy/Peach","rarity":"rare","type":"color"},"color_orange":{"color":"orange","level":2,"name":"Orange","type":"color"},"color_pink":{"color":"pink","level":2,"name":"Pink","type":"color"},"color_pink_cyan":{"color":"pink-cyan","level":4,"name":"Pink/Cyan","rarity":"rare","type":"color"},"color_purple":{"color":"purple","level":2,"name":"Purple","rarity":"rare","type":"color"},"color_purple_gold":{"color":"purple-gold","level":5,"name":"Purple/Gold","type":"color"},"color_purple_teal":{"color":"purple-teal","level":4,"name":"Purple/Teal","rarity":"epic","type":"color"},"color_red":{"color":"red","level":1,"name":"Red","type":"color"},"color_red_bone":{"color":"red","level":13,"name":"RedBone","rarity":"rare","type":"color"},"color_red_yellow":{"color":"red-yellow","level":5,"name":"Red/Yellow","type":"color"},"color_rose":{"color":"rose","level":3,"name":"Rose","rarity":"rare","type":"color"},"color_skelly":{"level":1,"name":"Skelly","rarity":"legendary","type":"color"},"color_stripes_blue_pink":{"color":"blue-pink","level":7,"name":"Blue/PinkStripes","type":"color"},"color_stripes_cyan_pink":{"color":"cyan-pink","level":8,"name":"Cyan/PinkStripes","rarity":"epic","type":"color"},"color_stripes_cyan_yellow":{"color":"cyan-yellow","level":9,"name":"Cyan/YellowStripes","type":"color"},"color_stripes_indigo_green":{"color":"indigo-green","level":9,"name":"Indigo/GreenStripes","type":"color"},"color_stripes_lemon_lime":{"color":"lemon-lime","level":9,"name":"Lemon/LimeStripes","rarity":"epic","type":"color"},"color_stripes_lime_lemon":{"color":"lime-lemon","level":7,"name":"Lime/LemonStripes","type":"color"},"color_stripes_navy_peach":{"color":"navy-peach","level":8,"name":"Navy/PeachStripes","rarity":"rare","type":"color"},"color_stripes_pink_cyan":{"color":"pink-cyan","level":7,"name":"Pink/CyanStripes","rarity":"rare","type":"color"},"color_stripes_purple_gold":{"color":"purple-gold","level":8,"name":"Purple/GoldStripes","type":"color"},"color_stripes_purple_teal":{"color":"purple-teal","level":7,"name":"Purple/TealStripes","rarity":"epic","type":"color"},"color_stripes_red_yellow":{"color":"red-yellow","level":8,"name":"Red/YellowStripes","type":"color"},"color_stripes_yellow_pink":{"color":"yellow-pink","level":9,"name":"Yellow/PinkStripes","rarity":"rare","type":"color"},"color_white":{"color":"white","level":3,"name":"White","rarity":"epic","type":"color"},"color_yellow":{"color":"yellow","level":1,"name":"Yellow","type":"color"},"color_yellow_bone":{"color":"yellow","level":13,"name":"YellowBone","rarity":"epic","type":"color"},"color_yellow_pink":{"color":"yellow-pink","level":6,"name":"Yellow/Pink","rarity":"rare","type":"color"},"emote_anger":{"level":7,"name":"TheRage","rarity":"common","type":"emote"},"emote_boo":{"level":12,"name":"Boourns","rarity":"common","type":"emote"},"emote_bullseye":{"level":12,"name":"Bullseye!","rarity":"legendary","type":"emote"},"emote_certified":{"level":1,"name":"Certified!","rarity":"legendary","type":"emote"},"emote_crownround":{"level":13,"name":"CrownRound","rarity":"epic","type":"emote"},"emote_cry":{"level":6,"name":"Cry","rarity":"epic","type":"emote"},"emote_dizzy":{"level":11,"name":"Dizzy","rarity":"epic","type":"emote"},"emote_dogpoop":{"level":10,"name":"Dogpoop","rarity":"rare","type":"emote"},"emote_easypeasy":{"level":13,"name":"Easy-Peasy","rarity":"common","type":"emote"},"emote_egg":{"level":1,"name":"Egg","rarity":"legendary","type":"emote"},"emote_facepalm":{"level":11,"name":"Facepalm","rarity":"rare","type":"emote"},"emote_flex":{"level":11,"name":"TheFlex","rarity":"common","type":"emote"},"emote_foamfinger":{"level":9,"name":"TheFinger","rarity":"rare","type":"emote"},"emote_giveup":{"level":9,"name":"TheFlag","rarity":"common","type":"emote"},"emote_golf":{"level":1,"name":"HoleInOne","rarity":"legendary","type":"emote"},"emote_goodluck":{"level":5,"name":"GoodLuck","rarity":"common","type":"emote"},"emote_haha":{"level":8,"name":"Haha","rarity":"rare","type":"emote"},"emote_handshake":{"level":7,"name":"Mhhmmm","rarity":"common","type":"emote"},"emote_hatred":{"level":10,"name":"TheHate","rarity":"common","type":"emote"},"emote_heartbroken":{"level":5,"name":"Heartbroken","rarity":"rare","type":"emote"},"emote_high5":{"level":8,"name":"The5","rarity":"common","type":"emote"},"emote_hohoho":{"level":12,"name":"HoHoHo","rarity":"legendary","type":"emote"},"emote_judge":{"level":1,"name":"Overruled!","rarity":"legendary","type":"emote"},"emote_kingme":{"level":12,"name":"KingMe!","rarity":"epic","type":"emote"},"emote_kiss":{"level":7,"name":"Kiss","rarity":"epic","type":"emote"},"emote_lag":{"level":6,"name":"Lag","rarity":"rare","type":"emote"},"emote_laugh":{"level":5,"name":"Laugh","rarity":"epic","type":"emote"},"emote_letsgo":{"level":1,"name":"Let'sGo!","rarity":"legendary","type":"emote"},"emote_lol":{"level":13,"name":"LOL","rarity":"common","type":"emote"},"emote_nap":{"level":8,"name":"Nap","rarity":"common","type":"emote"},"emote_ok":{"level":7,"name":"Niiiiice","rarity":"rare","type":"emote"},"emote_onenil":{"level":12,"name":"1-0","rarity":"rare","type":"emote"},"emote_pixelcat":{"level":9,"name":"TheCat","rarity":"common","type":"emote"},"emote_poop":{"level":10,"name":"Poop","rarity":"common","type":"emote"},"emote_prayer":{"level":11,"name":"Please...","rarity":"common","type":"emote"},"emote_rage":{"level":10,"name":"Rage","rarity":"epic","type":"emote"},"emote_skull":{"level":12,"name":"Skull","rarity":"legendary","type":"emote"},"emote_stunned":{"level":9,"name":"Stunned","rarity":"epic","type":"emote"},"emote_surprised":{"level":12,"name":"What!?","rarity":"common","type":"emote"},"emote_swat":{"level":1,"name":"Swat","rarity":"legendary","type":"emote"},"emote_thumbsup":{"level":5,"name":"Thumbsup","rarity":"common","type":"emote"},"emote_trophy":{"level":6,"name":"#1","rarity":"common","type":"emote"},"emote_wheel":{"level":13,"name":"PrizeRound","rarity":"rare","type":"emote"},"emote_wink":{"level":8,"name":"Wink","rarity":"epic","type":"emote"},"emote_zz":{"level":6,"name":"Zz","rarity":"common","type":"emote"},"hand_balloon":{"dance":"Balloon","level":1,"name":"Balloon","rarity":"legendary","type":"hand"},"hand_bamboo":{"level":8,"name":"Bamboo","type":"hand"},"hand_banana":{"level":13,"name":"Banana","rarity":"common","type":"hand"},"hand_bat":{"level":9,"name":"Bat","rarity":"rare","type":"hand"},"hand_birdwings":{"dance":"Flying","level":1,"name":"Wings","rarity":"legendary","type":"hand"},"hand_bone":{"level":4,"name":"Bone","type":"hand"},"hand_bow":{"dance":"ShootArrow","level":12,"name":"BowandArrow","rarity":"legendary","type":"hand"},"hand_bowlingpin":{"level":10,"name":"BowlingPin","type":"hand"},"hand_briefcase":{"level":11,"name":"Briefcase","rarity":"common","type":"hand"},"hand_carrot":{"level":9,"name":"Carrot","rarity":"epic","type":"hand"},"hand_chainsaw":{"dance":"itemtoss","level":1,"name":"Chainsaw","rarity":"legendary","type":"hand"},"hand_dark_knight":{"level":3,"name":"DarkSword","rarity":"epic","type":"hand"},"hand_default":{"level":3,"name":"None","type":"hand"},"hand_devil":{"level":9,"name":"Devil'sFork","type":"hand"},"hand_driver":{"dance":"golfswing","level":1,"name":"Driver","rarity":"legendary","type":"hand"},"hand_fairy":{"level":3,"name":"Wand","type":"hand"},"hand_fish":{"level":13,"name":"Fish","rarity":"rare","type":"hand"},"hand_football":{"level":5,"name":"Football","type":"hand"},"hand_fudgepop":{"level":10,"name":"FudgePop","rarity":"common","type":"hand"},"hand_gavel":{"dance":"judge","level":1,"name":"Gavel","rarity":"legendary","type":"hand"},"hand_goldstatue":{"level":12,"name":"GoldStatue","rarity":"rare","type":"hand"},"hand_hammer":{"level":1,"name":"Hammer","rarity":"legendary","type":"hand"},"hand_harp":{"level":9,"name":"Harp","type":"hand"},"hand_hockeystick":{"level":7,"name":"HockeyStick","rarity":"rare","type":"hand"},"hand_knife":{"dance":"backflip","level":1,"name":"Knife","rarity":"legendary","type":"hand"},"hand_laserblade":{"level":3,"name":"LaserBlade","rarity":"legendary","type":"hand"},"hand_light_knight":{"level":5,"name":"LightSword","rarity":"rare","type":"hand"},"hand_lollipop":{"level":13,"name":"Lollipop","rarity":"common","type":"hand"},"hand_lunchbox":{"level":11,"name":"LunchBox","rarity":"common","type":"hand"},"hand_magnifier":{"level":5,"name":"MagnifyingGlass","rarity":"epic","type":"hand"},"hand_maracas":{"level":3,"name":"Maracas","rarity":"rare","type":"hand"},"hand_microphone":{"level":8,"name":"Microphone","rarity":"epic","type":"hand"},"hand_paintbrush":{"level":11,"name":"PaintBrush","rarity":"rare","type":"hand"},"hand_phone":{"level":4,"name":"SmartPhone","rarity":"epic","type":"hand"},"hand_pickaxe":{"level":13,"name":"Pickaxe","rarity":"epic","type":"hand"},"hand_pirate":{"level":6,"name":"Pirate","rarity":"epic","type":"hand"},"hand_plunger":{"dance":"CoinJump","level":1,"name":"Plunger","rarity":"legendary","type":"hand"},"hand_rattle":{"level":5,"name":"Rattle","rarity":"common","type":"hand"},"hand_raygun":{"level":7,"name":"RayGun","rarity":"epic","type":"hand"},"hand_rose":{"level":7,"name":"Rose","rarity":"common","type":"hand"},"hand_royalsceptre":{"level":12,"name":"RoyalSceptre","rarity":"epic","type":"hand"},"hand_sai":{"level":8,"name":"Sai","rarity":"rare","type":"hand"},"hand_santa":{"dance":"bellring","level":12,"name":"SantaBell","rarity":"legendary","type":"hand"},"hand_sceptre":{"level":3,"name":"Sceptre","type":"hand"},"hand_scientist":{"level":10,"name":"Flask","rarity":"epic","type":"hand"},"hand_scuba":{"level":6,"name":"SpearGun","rarity":"rare","type":"hand"},"hand_scythe":{"dance":"grimslash","level":12,"name":"Scythe","rarity":"legendary","type":"hand"},"hand_soap":{"level":8,"name":"Soap","type":"hand"},"hand_spatula":{"level":4,"name":"Spatula","rarity":"rare","type":"hand"},"hand_spoon":{"level":12,"name":"Spoon","rarity":"common","type":"hand"},"hand_staff":{"level":11,"name":"Staff","rarity":"epic","type":"hand"},"hand_stick":{"level":12,"name":"Stick","type":"hand"},"hand_swatter":{"dance":"Swat","level":1,"name":"Swatter","rarity":"legendary","type":"hand"},"hand_viking":{"level":10,"name":"Axe","rarity":"rare","type":"hand"},"hand_waterbottle":{"level":6,"name":"WaterBottle","type":"hand"},"hand_woodaxe":{"level":6,"name":"WoodAxe","type":"hand"},"hand_wrench":{"level":7,"name":"Wrench","type":"hand"},"hand_yarn":{"level":4,"name":"YarnBall","rarity":"common","type":"hand"},"hat_alien":{"level":7,"name":"AntennaeEyes","rarity":"epic","type":"hat"},"hat_angel":{"level":9,"name":"Angel","type":"hat"},"hat_antennae":{"level":2,"name":"Antennae","rarity":"epic","type":"hat"},"hat_aviator":{"level":1,"name":"Aviator","rarity":"legendary","type":"hat"},"hat_baby":{"level":5,"name":"Baby","type":"hat"},"hat_baseball":{"level":9,"name":"BaseballCap","rarity":"rare","type":"hat"},"hat_beaver":{"level":12,"name":"Beaver","type":"hat"},"hat_bunny":{"level":9,"name":"Bunny","rarity":"epic","type":"hat"},"hat_cat":{"level":4,"name":"Cat","type":"hat"},"hat_chef":{"level":4,"name":"Chef","rarity":"rare","type":"hat"},"hat_chicken":{"level":1,"name":"Chicken","rarity":"rare","type":"hat"},"hat_cowboyhat":{"level":2,"name":"Cowboy","rarity":"rare","type":"hat"},"hat_crown":{"level":12,"name":"Crown","rarity":"epic","type":"hat"},"hat_dark_knight":{"level":3,"name":"DarkKnight","rarity":"epic","type":"hat"},"hat_default":{"level":1,"name":"None","type":"hat"},"hat_devil":{"level":9,"name":"DevilHorns","type":"hat"},"hat_dino":{"level":10,"name":"Dino","type":"hat"},"hat_dog":{"level":4,"name":"Dog","type":"hat"},"hat_fairy":{"level":3,"name":"FairyMask","type":"hat"},"hat_feathercap":{"level":12,"name":"FeatherCap","rarity":"legendary","type":"hat"},"hat_fedora":{"level":11,"name":"Fedora","rarity":"common","type":"hat"},"hat_firefighter":{"level":1,"name":"Firefighter","type":"hat"},"hat_flower":{"level":1,"name":"Flower","type":"hat"},"hat_flyhead":{"level":1,"name":"HouseFly","rarity":"legendary","type":"hat"},"hat_football":{"level":5,"name":"FootballHelmet","type":"hat"},"hat_glasses":{"level":11,"name":"Glasses","type":"hat"},"hat_goalie":{"level":1,"name":"Goalie","rarity":"legendary","type":"hat"},"hat_golfhat":{"level":1,"name":"GolfHat","rarity":"legendary","type":"hat"},"hat_hardhat":{"level":7,"name":"HardHat","type":"hat"},"hat_headband":{"level":8,"name":"Headband","rarity":"rare","type":"hat"},"hat_hockey":{"level":7,"name":"HockeyHelmet","rarity":"rare","type":"hat"},"hat_horse":{"level":12,"name":"Horse","type":"hat"},"hat_koala":{"level":13,"name":"Koala","rarity":"common","type":"hat"},"hat_light_knight":{"level":5,"name":"LightKnight","rarity":"rare","type":"hat"},"hat_lion":{"level":7,"name":"Lion","type":"hat"},"hat_lumberjack":{"level":6,"name":"CapNStache","type":"hat"},"hat_monkey":{"level":13,"name":"Monkey","rarity":"common","type":"hat"},"hat_moustache":{"level":4,"name":"Moustache","rarity":"epic","type":"hat"},"hat_panda":{"level":8,"name":"Panda","type":"hat"},"hat_pencil":{"level":1,"name":"Pencil","rarity":"legendary","type":"hat"},"hat_perm":{"level":11,"name":"Perm","rarity":"rare","type":"hat"},"hat_pharaoh":{"level":3,"name":"Pharaoh","type":"hat"},"hat_pirate":{"level":6,"name":"Pirate","rarity":"epic","type":"hat"},"hat_plumber":{"level":1,"name":"Plumber","rarity":"legendary","type":"hat"},"hat_polar":{"level":13,"name":"Polar","rarity":"rare","type":"hat"},"hat_police":{"level":2,"name":"Police","type":"hat"},"hat_pompadour":{"level":8,"name":"Pompadour","rarity":"epic","type":"hat"},"hat_pumpkin":{"level":1,"name":"PumpkinHead","rarity":"legendary","type":"hat"},"hat_rainbow":{"level":10,"name":"RainbowWig","type":"hat"},"hat_robot":{"level":2,"name":"Robot","type":"hat"},"hat_santa":{"level":12,"name":"SantaHat","rarity":"legendary","type":"hat"},"hat_scaryclown":{"level":1,"name":"ScaryClown","rarity":"legendary","type":"hat"},"hat_scientist":{"level":10,"name":"Scientist","rarity":"epic","type":"hat"},"hat_scuba":{"level":6,"name":"ScubaMask","rarity":"rare","type":"hat"},"hat_sherlock":{"level":5,"name":"Sherlock","rarity":"epic","type":"hat"},"hat_showercap":{"level":8,"name":"ShowerCap","type":"hat"},"hat_skullhood":{"level":12,"name":"SkullHood","rarity":"legendary","type":"hat"},"hat_sombrero":{"level":3,"name":"Sombrero","rarity":"rare","type":"hat"},"hat_space":{"level":1,"name":"Space","type":"hat"},"hat_sweatband":{"level":6,"name":"Sweatband","type":"hat"},"hat_tophat":{"level":12,"name":"TopHat","rarity":"rare","type":"hat"},"hat_toucan":{"level":13,"name":"Toucan","rarity":"epic","type":"hat"},"hat_unicorn":{"level":1,"name":"Unicorn","rarity":"epic","type":"hat"},"hat_viking":{"level":10,"name":"Viking","rarity":"rare","type":"hat"},"hat_wig":{"level":1,"name":"Wig","rarity":"legendary","type":"hat"},"hat_wizard":{"level":11,"name":"Wizard","rarity":"epic","type":"hat"},"suit_alien":{"level":7,"name":"Alien","rarity":"epic","type":"suit"},"suit_angel":{"level":9,"name":"Angel","type":"suit"},"suit_apron":{"level":4,"name":"Apron","rarity":"rare","type":"suit"},"suit_archer":{"level":12,"name":"Archer","rarity":"legendary","type":"suit"},"suit_baby":{"level":5,"name":"Diaper","type":"suit"},"suit_banana":{"level":4,"name":"Banana","rarity":"epic","type":"suit"},"suit_baseball":{"level":9,"name":"Baseball","rarity":"rare","type":"suit"},"suit_beaver":{"level":12,"name":"Beaver","type":"suit"},"suit_bee":{"level":2,"name":"Bee","rarity":"epic","type":"suit"},"suit_birdsuit":{"level":1,"name":"BirdSuit","rarity":"legendary","type":"suit"},"suit_bunny":{"level":9,"name":"Bunny","rarity":"epic","type":"suit"},"suit_cat":{"level":4,"name":"Cat","type":"suit"},"suit_cloak":{"level":12,"name":"DarkCloak","rarity":"legendary","type":"suit"},"suit_clownpants":{"level":10,"name":"ClownPants","type":"suit"},"suit_construction":{"level":7,"name":"ReflectiveVest","type":"suit"},"suit_corn":{"level":11,"name":"Corn","type":"suit"},"suit_cowboy":{"level":2,"name":"Cowboy","rarity":"rare","type":"suit"},"suit_dark_knight":{"level":3,"name":"DarkKnight","rarity":"epic","type":"suit"},"suit_default":{"level":1,"name":"None","type":"suit"},"suit_devil":{"level":9,"name":"Devil'sUndies","type":"suit"},"suit_dino":{"level":10,"name":"Dino","type":"suit"},"suit_dog":{"level":4,"name":"Dog","type":"suit"},"suit_fairy":{"level":3,"name":"Fairy","type":"suit"},"suit_firefighter":{"level":1,"name":"Firefighter","type":"suit"},"suit_flysuit":{"level":1,"name":"HouseFly","rarity":"legendary","type":"suit"},"suit_football":{"level":5,"name":"Footballer","type":"suit"},"suit_frank":{"level":1,"name":"Frank","type":"suit"},"suit_greenjacket":{"level":1,"name":"GreenJacket","rarity":"legendary","type":"suit"},"suit_hockey":{"level":7,"name":"HockeySweater","rarity":"rare","type":"suit"},"suit_judge":{"level":1,"name":"JudgeRobes","rarity":"legendary","type":"suit"},"suit_jumpsuit":{"level":8,"name":"Jumpsuit","rarity":"epic","type":"suit"},"suit_koala":{"level":13,"name":"Koala","rarity":"common","type":"suit"},"suit_light_knight":{"level":5,"name":"LightKnight","rarity":"rare","type":"suit"},"suit_lion":{"level":7,"name":"Lion","type":"suit"},"suit_lumberjack":{"level":6,"name":"Lumberjack","type":"suit"},"suit_monkey":{"level":13,"name":"Monkey","rarity":"common","type":"suit"},"suit_mummy":{"level":3,"name":"Mummy","type":"suit"},"suit_ninja":{"level":8,"name":"Ninja","rarity":"rare","type":"suit"},"suit_overalls":{"level":1,"name":"Overalls","rarity":"legendary","type":"suit"},"suit_painter":{"level":11,"name":"Painter","rarity":"rare","type":"suit"},"suit_panda":{"level":8,"name":"Panda","type":"suit"},"suit_pea_pod":{"level":12,"name":"PeaPod","rarity":"rare","type":"suit"},"suit_pirate":{"level":6,"name":"Pirate","rarity":"epic","type":"suit"},"suit_polar":{"level":13,"name":"PolarBear","rarity":"rare","type":"suit"},"suit_police":{"level":2,"name":"Police","type":"suit"},"suit_poncho":{"level":3,"name":"Poncho","rarity":"rare","type":"suit"},"suit_prisoner":{"level":1,"name":"Prisoner","rarity":"legendary","type":"suit"},"suit_robot":{"level":2,"name":"Robot","type":"suit"},"suit_royalrobes":{"level":12,"name":"RoyalRobes","rarity":"epic","type":"suit"},"suit_santa":{"level":12,"name":"Santa","rarity":"legendary","type":"suit"},"suit_scarecrow":{"level":1,"name":"Scarecrow","rarity":"legendary","type":"suit"},"suit_scaryclown":{"level":1,"name":"Clowny","rarity":"legendary","type":"suit"},"suit_scientist":{"level":10,"name":"Scientist","rarity":"epic","type":"suit"},"suit_scuba":{"level":6,"name":"ScubaDiver","rarity":"rare","type":"suit"},"suit_sherlock":{"level":5,"name":"Sherlock","rarity":"epic","type":"suit"},"suit_space":{"level":1,"name":"Space","type":"suit"},"suit_suit":{"level":11,"name":"Suit","rarity":"common","type":"suit"},"suit_toolbelt":{"level":1,"name":"ToolBelt","rarity":"legendary","type":"suit"},"suit_toucan":{"level":13,"name":"Toucan","rarity":"epic","type":"suit"},"suit_towel":{"level":8,"name":"Towel","type":"suit"},"suit_tracksuit":{"level":6,"name":"TrackSuit","type":"suit"},"suit_tux":{"level":12,"name":"Tuxedo","rarity":"rare","type":"suit"},"suit_viking":{"level":10,"name":"Viking","rarity":"rare","type":"suit"},"suit_wizard":{"level":11,"name":"Wizard","rarity":"epic","type":"suit"}},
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