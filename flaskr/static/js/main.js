
//Dictionary in the form "skill name : max level of that skill"
const skill_max_levels = {
    "Adaptability" : 2,
    "Adrenaline Rush" : 5,
    "Agitator" : 5,
    "Airborne" : 1,
    "Ambush" : 3,
    "Antivirus" : 3,
    "Aquatic/Oilsilt Mobility" : 2,
    "Artillery" : 3,
    "Attack Boost" : 5,
    "Ballistics" : 3,
    "Bind Resistance" : 3,
    "Bladescale Honing" : 1,
    "Bladescale Loading" : 1,
    "Blast Attack" : 3,
    "Blast Functionality" : 1,
    "Blast Resistance" : 3,
    "Bleeding Resistance" : 3,
    "Blight Resistance" : 3,
    "Blindsider" : 1,
    "Bludgeoner" : 3,
    "Bombardier" : 3,
    "Botanist" : 4,
    "Burst" : 5,
    "Charge Master" : 3,
    "Charge Up" : 1,
    "Cliffhanger" : 1,
    "Coalescence" : 3,
    "Constitution" : 5,
    "Convert Element" : 3,
    "Convert Thunder Resistance" : 1,
    "Counterstrike" : 3,
    "Crackling Cornpopper" : 1,
    "Critical Boost" : 5,
    "Critical Draw" : 3,
    "Critical Element" : 3,
    "Critical Eye" : 5,
    "Critical Status" : 3,
    "Defense Boost" : 5,
    "Divine Blessing" : 3,
    "Dragon Attack" : 3,
    "Dragon Resistance" : 3,
    "Earplugs" : 3,
    "Elemental Absorption" : 3,
    "Entomologist" : 1,
    "Evade Extender" : 3,
    "Evade Window" : 5,
    "Evading Reload" : 1,
    "Exhaust Functionality" : 1,
    "Fire Attack" : 3,
    "Fire Resistance" : 3,
    "Flayer" : 5,
    "Flinch Free" : 3,
    "Focus" : 3,
    "Foray" : 5,
    "Free Meal" : 3,
    "Geologist" : 3,
    "Guard" : 3,
    "Guard Up" : 3,
    "Handicraft" : 5,
    "Heroics" : 5,
    "Horn Maestro" : 2,
    "Hunger Resistance" : 3,
    "Ice Attack" : 3,
    "Ice Resistance" : 3,
    "Intimidator" : 3,
    "Iron Skin" : 3,
    "Item Prolonger" : 3,
    "Jump Master" : 1,
    "Latent Power" : 5,
    "Leap of Faith" : 1,
    "Load Shells" : 2,
    "Marathon Runner" : 3,
    "Master's Touch" : 1,
    "Maximum Might" : 3,
    "Mind's Eye" : 3,
    "Mushroomancer" : 3,
    "Normal Shots" : 1,
    "Offensive Guard" : 3,
    "Opening Shot" : 3,
    "Outdoorsman" : 1,
    "Palico Rally" : 5,
    "Para Functionality" : 1,
    "Paralysis Attack" : 3,
    "Paralysis Resistance" : 3,
    "Partbreaker" : 3,
    "Peak Performance" : 5,
    "Piercing Shots" : 1,
    "Poison Attack" : 3,
    "Poison Duration Up" : 1,
    "Poison Functionality" : 1,
    "Poison Resistance" : 3,
    "Power Prolonger" : 3,
    "Protective Polish" : 3,
    "Punishing Draw" : 3,
    "Quick Sheathe" : 3,
    "Rapid Fire Up" : 1,
    "Rapid Morph" : 3,
    "Razor Sharp" : 3,
    "Recovery Speed" : 3,
    "Recovery Up" : 3,
    "Resentment" : 5,
    "Rice Ball" : 1,
    "Self-Improvement" : 1,
    "Shock Absorber" : 1,
    "Sleep Attack" : 3,
    "Sleep Functionality" : 1,
    "Sleep Resistance" : 3,
    "Slicked Blade" : 3,
    "Slugger" : 3,
    "Special Ammo Boost" : 2,
    "Speed Eating" : 3,
    "Speed Sharpening" : 2,
    "Spread/Power Shots" : 1,
    "Stamina Surge" : 3,
    "Stamina Thief" : 3,
    "Stench Resistance" : 2,
    "Stun Resistance" : 3,
    "Survival Expert" : 3,
    "Tetrad Shot" : 3,
    "Thunder Attack" : 3,
    "Thunder Resistance" : 3,
    "Tool Specialist" : 3,
    "Tremor Resistance" : 3,
    "Water Attack" : 3,
    "Water Resistance" : 3,
    "Weakness Exploit" : 5,
    "Whiteflame Torrent" : 1,
    "Wide-Range" : 5,
    "Windproof" : 3,
    "Doshaguma's Might" : 4,
    "Rey Dau's Voltage" : 4,
    "Uth Duna's Cover" : 4,
    "Nu Udra's Mutiny" : 4,
    "Rathalos's Flare" : 4,
    "Ebony Odogaron's Power" : 4,
    "Guardian Arkveld's Vitality" : 4,
    "Jin Dahaad's Revolt" : 4,
    "Gravios's Protection" : 4,
    "Blangonga's Spirit" : 4,
    "Gore Magala's Tyranny" : 4,
    "Arkveld's Hunger" : 4,
    "Xu Wu's Vigor" : 4,
    "Fulgur Anjanath's Will" : 4,
    "Mizutsune's Prowess" : 4,
    "Zoh Shia's Pulse" : 4,
    "Blossomdance Prayer" : 4,
    "Seregios's Tenacity" : 4,
    "Leviathan's Fury" : 4,
    "Flamefete Prayer" : 4,
    "Scaling Prowess" : 3,
    "Fortifying Pelt" : 3,
    "Flexible Leathercraft" : 3,
    "Neopteron Alert" : 3,
    "Lord's Favor" : 3,
    "Guardian's Pulse" : 3,
    "Neopteron Camouflage" : 3,
    "Buttery Leathercraft" : 3,
    "Scale Layering" : 3,
    "Alluring Pelt" : 3,
    "Lord's Fury" : 3,
    "Guardian's Protection" : 3,
    "Imparted Wisdom" : 3,
    "Glory's Favor" : 3,
    "Festival Spirit" : 3,
    "Lord's Soul" : 3,
    "Master of the Fist" : 3
};

//A dict to track the category each skill is in
//0 = Armor, 1 = Weapon, 2 = Exceptional Armor, 3 = Exceptional Weapon
//An "exceptional" skill is one that can only be found on a few select items
const skill_categories = {
    "Adaptability": 0,
    "Adrenaline Rush": 0,
    "Agitator": 0,
    "Airborne": 1,
    "Ambush": 0,
    "Antivirus": 0,
    "Aquatic/Oilsilt Mobility": 0,
    "Artillery": 1,
    "Attack Boost": 1,
    "Ballistics": 1,
    "Bind Resistance": 0,
    "Bladescale Honing": 3,
    "Bladescale Loading": 3,
    "Blast Attack": 1,
    "Blast Functionality": 1,
    "Blast Resistance": 0,
    "Bleeding Resistance": 0,
    "Blight Resistance": 2,
    "Blindsider": 0,
    "Bludgeoner": 1,
    "Bombardier": 0,
    "Botanist": 0,
    "Burst": 0,
    "Charge Master": 1,
    "Charge Up": 1,
    "Cliffhanger": 0,
    "Coalescence": 0,
    "Constitution": 0,
    "Convert Element": 0,
    "Convert Thunder Resistance": 3,
    "Counterstrike": 0,
    "Crackling Cornpopper": 3,
    "Critical Boost": 1,
    "Critical Draw": 1,
    "Critical Element": 1,
    "Critical Eye": 1,
    "Critical Status": 1,
    "Defense Boost": 0,
    "Divine Blessing": 0,
    "Dragon Attack": 1,
    "Dragon Resistance": 0,
    "Earplugs": 0,
    "Elemental Absorption": 0,
    "Entomologist": 0,
    "Evade Extender": 0,
    "Evade Window": 0,
    "Evading Reload": 3,
    "Exhaust Functionality": 1,
    "Fire Attack": 1,
    "Fire Resistance": 0,
    "Flayer": 0,
    "Flinch Free": 0,
    "Focus": 1,
    "Foray": 0,
    "Free Meal": 0,
    "Geologist": 0,
    "Guard": 1,
    "Guard Up": 1,
    "Handicraft": 1,
    "Heroics": 0,
    "Horn Maestro": 1,
    "Hunger Resistance": 0,
    "Ice Attack": 1,
    "Ice Resistance": 0,
    "Intimidator": 0,
    "Iron Skin": 0,
    "Item Prolonger": 0,
    "Jump Master": 0,
    "Latent Power": 0,
    "Leap of Faith": 0,
    "Load Shells": 1,
    "Marathon Runner": 0,
    "Master's Touch": 0,
    "Maximum Might": 0,
    "Mind's Eye": 1,
    "Mushroomancer": 0,
    "Normal Shots": 1,
    "Offensive Guard": 1,
    "Opening Shot": 1,
    "Outdoorsman": 0,
    "Palico Rally": 2,
    "Para Functionality": 1,
    "Paralysis Attack": 1,
    "Paralysis Resistance": 0,
    "Partbreaker": 0,
    "Peak Performance": 0,
    "Piercing Shots": 1,
    "Poison Attack": 1,
    "Poison Duration Up": 1,
    "Poison Functionality": 1,
    "Poison Resistance": 0,
    "Power Prolonger": 1,
    "Protective Polish": 1,
    "Punishing Draw": 1,
    "Quick Sheathe": 0,
    "Rapid Fire Up": 1,
    "Rapid Morph": 1,
    "Razor Sharp": 1,
    "Recovery Speed": 0,
    "Recovery Up": 0,
    "Resentment": 0,
    "Rice Ball": 2,
    "Self-Improvement": 0,
    "Shock Absorber": 0,
    "Sleep Attack": 1,
    "Sleep Functionality": 1,
    "Sleep Resistance": 0,
    "Slicked Blade": 3,
    "Slugger": 1,
    "Special Ammo Boost": 1,
    "Speed Eating": 0,
    "Speed Sharpening": 1,
    "Spread/Power Shots": 1,
    "Stamina Surge": 0,
    "Stamina Thief": 1,
    "Stench Resistance": 0,
    "Stun Resistance": 0,
    "Survival Expert": 0,
    "Tetrad Shot": 1,
    "Thunder Attack": 1,
    "Thunder Resistance": 0,
    "Tool Specialist": 0,
    "Tremor Resistance": 0,
    "Water Attack": 1,
    "Water Resistance": 0,
    "Weakness Exploit": 0,
    "Whiteflame Torrent": 3,
    "Wide-Range": 0,
    "Windproof": 0,
    "Doshaguma's Might": 2,
    "Rey Dau's Voltage": 2,
    "Uth Duna's Cover": 2,
    "Nu Udra's Mutiny": 2,
    "Rathalos's Flare": 2,
    "Ebony Odogaron's Power": 2,
    "Guardian Arkveld's Vitality": 2,
    "Jin Dahaad's Revolt": 2,
    "Gravios's Protection": 2,
    "Blangonga's Spirit": 2,
    "Gore Magala's Tyranny": 2,
    "Arkveld's Hunger": 2,
    "Xu Wu's Vigor": 2,
    "Fulgur Anjanath's Will": 2,
    "Mizutsune's Prowess": 2,
    "Zoh Shia's Pulse": 2,
    "Blossomdance Prayer": 2,
    "Seregios's Tenacity": 2,
    "Leviathan's Fury": 2,
    "Flamefete Prayer": 2,
    "Scaling Prowess": 2,
    "Fortifying Pelt": 2,
    "Flexible Leathercraft": 2,
    "Neopteron Alert": 2,
    "Lord's Favor": 2,
    "Guardian's Pulse": 2,
    "Neopteron Camouflage": 2,
    "Buttery Leathercraft": 2,
    "Scale Layering": 2,
    "Alluring Pelt": 2,
    "Lord's Fury": 2,
    "Guardian's Protection": 2,
    "Imparted Wisdom": 2,
    "Glory's Favor": 2,
    "Festival Spirit": 2,
    "Lord's Soul": 2,
    "Master of the Fist": 2
};

//Dict keeping track of the relative values of each skill when scoring
//(Generally) based on the size of the decoration which grants the skill
const armor_skill_scores = {
    "Adaptability": 1,
    "Adrenaline Rush": 3,
    "Agitator": 3,
    "Ambush": 2,
    "Antivirus": 1,
    "Aquatic/Oilsilt Mobility": 1,
    "Bind Resistance": 1,
    "Blast Resistance": 1,
    "Bleeding Resistance": 1,
    "Blight Resistance": 0, //Exceptional armor pieces bypass normal score-culling
    "Blindsider": 1,
    "Bombardier": 1,
    "Botanist": 1,
    "Burst": 3,
    "Cliffhanger": 1,
    "Coalescence": 2,
    "Constitution": 1,
    "Convert Element": 0, //Exceptional armor pieces bypass normal score-culling
    "Counterstrike": 2,
    "Defense Boost": 1,
    "Divine Blessing": 1,
    "Dragon Resistance": 1,
    "Earplugs": 2,
    "Elemental Absorption": 0, //Exceptional armor pieces bypass normal score-culling
    "Entomologist": 1,
    "Evade Extender": 2,
    "Evade Window": 2,
    "Fire Resistance": 1,
    "Flayer": 3,
    "Flinch Free": 1,
    "Foray": 3,
    "Free Meal": 1,
    "Geologist": 1,
    "Heroics": 2,
    "Hunger Resistance": 1,
    "Ice Resistance": 1,
    "Intimidator": 1,
    "Iron Skin": 1,
    "Item Prolonger": 1,
    "Jump Master": 1,
    "Latent Power": 3,
    "Leap of Faith": 1,
    "Marathon Runner": 1,
    "Master's Touch": 3,
    "Maximum Might": 2,
    "Mushroomancer": 2,
    "Outdoorsman": 1,
    "Palico Rally": 0, //Exceptional armor pieces bypass normal score-culling
    "Paralysis Resistance": 1,
    "Partbreaker": 2,
    "Peak Performance": 2,
    "Poison Resistance": 1,
    "Quick Sheathe": 1,
    "Recovery Speed": 1,
    "Recovery Up": 1,
    "Resentment": 2,
    "Rice Ball": 50, //Akuma armor - Not sure how to handle this
    "Self-Improvement": 1,
    "Shock Absorber": 1,
    "Sleep Resistance": 1,
    "Speed Eating": 1,
    "Stamina Surge": 2,
    "Stench Resistance": 1,
    "Stun Resistance": 1,
    "Survival Expert": 1,
    "Thunder Resistance": 1,
    "Tool Specialist": 2,
    "Tremor Resistance": 1,
    "Water Resistance": 1,
    "Weakness Exploit": 3,
    "Wide-Range": 1,
    "Windproof": 1,
    "Doshaguma's Might": 0, //Exceptional armor pieces bypass normal score-culling
    "Rey Dau's Voltage": 0, 
    "Uth Duna's Cover": 0, 
    "Nu Udra's Mutiny": 0, 
    "Rathalos's Flare": 0, 
    "Ebony Odogaron's Power": 0,
    "Guardian Arkveld's Vitality": 0,
    "Jin Dahaad's Revolt": 0,
    "Gravios's Protection": 0,
    "Blangonga's Spirit": 0,
    "Gore Magala's Tyranny": 0,
    "Arkveld's Hunger": 0,
    "Xu Wu's Vigor": 0,
    "Fulgur Anjanath's Will": 0,
    "Mizutsune's Prowess": 0,
    "Zoh Shia's Pulse": 0,
    "Blossomdance Prayer": 0,
    "Seregios's Tenacity": 0,
    "Leviathan's Fury": 0,
    "Flamefete Prayer": 0,
    "Scaling Prowess": 0, 
    "Fortifying Pelt": 0,
    "Flexible Leathercraft": 0,
    "Neopteron Alert": 0,
    "Lord's Favor": 0,
    "Guardian's Pulse": 0,
    "Neopteron Camouflage": 0,
    "Buttery Leathercraft": 0,
    "Scale Layering": 0,
    "Alluring Pelt": 0,
    "Lord's Fury": 0,
    "Guardian's Protection": 0,
    "Imparted Wisdom": 0,
    "Glory's Favor": 0,
    "Festival Spirit": 0,
    "Lord's Soul": 0,
    "Master of the Fist": 0
};


const datalist = document.getElementById("skills_datalist");
for (const key in skill_max_levels){
    const option = document.createElement("option");
    option.value = key;
    option.textContent = key;
    datalist.appendChild(option);
}

const skill_form = document.getElementById("skill_picker");
const skill_input = document.getElementById("skill_input");
const skill_field = document.getElementById("skill_field");


//A listener on the skill search text box. When submit is selected,
//calls addItem with the search texts value and resets the text box
skill_form.addEventListener('submit', function(event) {
    event.preventDefault();
    const value = skill_input.value.trim();
    if (value) {
        addItem(value);
        skill_input.value = '';
    }
});


//A listener for the skill submission form
document.getElementById('skill_submission_form').addEventListener("submit", async(event) => {
    event.preventDefault();

    //empty list of skill jsons to be filled, represents skills to search for
    const prime_skills = [];

    //select all items in the container named displayed_skill_field with the class skill_entity, do something to each
    document.querySelectorAll("#displayed_skill_field .skill_entity").forEach(container => {
        prime_skills.push({ //push the following data to the skills array
            name: container.getAttribute("displayed_skill_name"), //get the name of the skill_entity
            level: parseInt(container.getAttribute("displayed_skill_level"), 10) //parse the level of the skill_entity as int
        });
    });

    //console.log("Prime SKills:", prime_skills);

    const candidate_armor = await get_candidate_armor(prime_skills);
    const candidate_decos = await get_candidate_decos(prime_skills);
    const candidate_charms = await get_candidate_charms(prime_skills);

    for(let piece of candidate_armor){
        score_piece(piece, prime_skills);
    }

    console.log("Candidate Armor after scoring:", candidate_armor);
    
})

//Function to retrieve candidate armor
async function get_candidate_armor(prime_skills){
    try{
        const response = await fetch("/get_armor", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({prime_skills})
        });

        const text = await response.text();
        //console.log("Raw response:", text); //DEBUG

        const data = JSON.parse(text);
        //console.log("Parsed response: ", data);
        return data;
    } catch (err) {
        console.error("Error fetching candidate armor:", err);
    }
}

//Function to retrieve candidate decos
async function get_candidate_decos(prime_skills){
    try{
        const response = await fetch("/get_decos", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({prime_skills})
        });

        const text = await response.text();
        //console.log("Raw response:", text); //DEBUG

        const data = JSON.parse(text);
        return data;
    } catch (err) {
        console.error("Error fetching candidate decos:", err);
    }
}

//Function to retrieve candidate charms
async function get_candidate_charms(prime_skills) {
    try{
        const response = await fetch("/get_charms", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({prime_skills})
        });

        const text = await response.text();
        //console.log("Raw response:", text); //DEBUG

        const data = JSON.parse(text);
        return data;
    } catch (err) {
        console.error("Error fetching candidate charms:", err);
    }
}



//A function which takes an armor piece and scores it according to the prime_skills
function score_armor_piece(piece, prime_skills){
    //console.log("Scoring piece:", piece.name, "...");
    //console.log("Prime skills:", prime_skills);

    piece.score = 0; //Give the piece json a new "score" attribute
    piece.exceptional = 0; //"exceptional" armor pieces are those with skills that only exist on a small number of specific pieces. They will bypass score-culling

    armor_slots = JSON.parse(piece.slots);
    //console.log("Armor slots:", armor_slots);
    for(let slot of armor_slots){
        piece.score += slot;
    }

    //get the names of the skills in prime_skills which are armor skills
    prime_skill_names = prime_skills.filter(skl => skl.name in armor_skill_scores).map(skl => skl.name);
    //console.log("Prime skill names: ", prime_skill_names);

    //iterate through each armor skill (first parsing the string into an array of jsons)
    for(let armor_skill of JSON.parse(piece["skills"].trim())){

        

        //If the current armor skill is a match for one of the prime skills,
        if(prime_skill_names.includes(armor_skill.name)){
            //console.log(armor_skill.name, " is a skill in common");

            //Check if this skill is exceptional
            if(skill_categories[armor_skill.name] == 2){
            piece.exceptional = 1;
            }

            //find the max level of the prime_skill
            const prime_max_level = prime_skills.find(skl => skl.name === armor_skill.name).level;
            //score += armor_skill_score * (armor_skill_level no greater than prime_skill_level)
            piece.score += armor_skill_scores[armor_skill.name] * Math.min(armor_skill.level, prime_max_level);
        } 
    }
}

function discover_sets(){
    //TODO
}

//TODO: A function to display discovered armor sets on the screen
function displayResults(data){
    console.log("Displaying results...");
    console.log(data);
}

//Create a series of elements and tie them to the container as children.
//Adds that container to the skill display field.
function addItem(text){

    const skill_field = document.getElementById("displayed_skill_field");

    let max_level;
    
    if (skill_max_levels.hasOwnProperty(text)){
        max_level = skill_max_levels[text];
    } else {
        highlight_red(skill_form);
        return;
    }
     

    //document.querySelector() is a method used to select the first element within 
    //the document that matches a specified CSS selector or group of CSS selectors.
    //It returns the first matching Element object, or null if no matches are found. 
    const existing = document.querySelector(`[displayed_skill_name="${text}"]`);
    if (existing) {
        highlight_yellow(existing);
        return;
    }
    
    const container = document.createElement('div');
    container.setAttribute("displayed_skill_name", text);
    container.setAttribute("displayed_skill_level", 0);
    container.className = 'skill_entity';

    const label = document.createElement('span');
    label.textContent = text;
    label.className = 'skill_name';

    const counter = document.createElement('span');
    counter.style.marginLeft = "10px";
    counter.style.marginRight = "10px";
    counter.textContent = '0';
    counter.className = 'level_counter';

    const increment_button = document.createElement('button');
    increment_button.textContent = '+';
    increment_button.onclick = () => {
        let current = parseInt(counter.textContent)
        if(current < max_level) {
            counter.textContent = current + 1;
            container.setAttribute("displayed_skill_level", current + 1);
        };
    };

    const decrement_button = document.createElement('button');
    decrement_button.textContent = '-';
    decrement_button.onclick = () => {
        let current = parseInt(counter.textContent);
        if (current > 0) {
            counter.textContent = current -1;
            container.setAttribute("displayed_skill_level", current -1);
        }
    };

    const delete_button = document.createElement('button');
    delete_button.textContent = "Delete";
    delete_button.onclick = () => {
        skill_field.removeChild(container);
    }

    container.appendChild(label);
    container.appendChild(counter);
    container.appendChild(increment_button);
    container.appendChild(decrement_button);
    container.appendChild(delete_button)

    skill_field.appendChild(container);

}

//Function to take user data and return armor sets!
function search_for_set() {
    prepare_skill_data();
}


// PROBABLY DEFUNCT takes data fram the skill_entity containers in displayed_skill_field, and turns that into a json
function prepare_skill_data(debug = false){
    const skills = [];
    document.querySelectorAll("#displayed_skill_field .skill_entity").forEach(container => {
        const name = container.getAttribute("displayed_skill_name");
        const level = parseInt(container.getAttribute("displayed_skill_level"), 10);
        skills.push({name, level});
    });

    document.getElementById("skills_json").value = JSON.stringify(skills);

    if(debug){
        console.log("Prepared skills JSON:", document.getElementById("skills_json").value);
    }
    
}



//Works with cs to temporarily highlight and element ("Flashing" it)
function highlight_yellow(element) {
    element.classList.add('highlighted_yellow');
    setTimeout(() => {
        element.classList.remove('highlighted_yellow');
    }, 800); // flash duration in ms
}

function highlight_red(element) {
    element.classList.add('highlighted_red');
    setTimeout(() => {
        element.classList.remove('highlighted_red');
    }, 800); // flash duration in ms
}