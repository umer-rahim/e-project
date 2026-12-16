const history=[
{date:"1786",title:"Mont Blanc first climbed",text:"Jacques Balmat and Michel-Gabriel Paccard reached the summit of Mont Blanc on 8 August 1786. Many historians see this as the start of modern alpinism.",alt:"Mont Blanc massif"},
{date:"1977",title:"The First Pakistani Mountaineer",text:"Ashraf Aman, first Pakistani mountaineer who reached the summit of K2 as part of a joint Japan–Pakistan expedition led by Ichiro Yoshizawa. The highest mountain in Pakistan and second-highest in the world.",alt:"Ashraf Aman"},
{date:"1865",title:"Matterhorn first ascent",text:"Edward Whymper's party reached the summit on 14 July 1865. Four climbers died on the descent, which shocked the public and raised safety debates.",alt:"The Matterhorn"},
{date:"1950",title:"First 8,000 m summit",text:"Maurice Herzog and Louis Lachenal of a French expedition climbed Annapurna I, the first of the 14 eight-thousanders to be summited.",alt:"Annapurna massif"},
{date:"1953",title:"Everest first ascent",text:"Edmund Hillary and Tenzing Norgay reached the top of Everest on 29 May 1953, during a British expedition led by John Hunt.",alt:"Tenzing Norgay"},
{date:"1978",title:"Everest without bottled oxygen",text:"Reinhold Messner and Peter Habeler climbed Everest without supplemental oxygen on 8 May 1978, showing that it was humanly possible.",alt:"Mount Everest summit pyramid"},
{date:"Mid-1900s on",title:"Modern equipment",text:"Nylon ropes replaced natural fibre ropes, and later harnesses, helmets, lighter tents and better clothing made climbing safer, though never risk-free.",alt:"Modern climbing equipment"}
];
const types=[
{name:"Rock climbing",alt:"Climber on a rock face",text:"Climbing natural rock faces using hands and feet, protected by ropes.",level:"Grades range from easy scrambles to very hard routes; fall risk is constant.",gear:["Harness","Helmet","Rope","Climbing shoes","Quickdraws"]},
{name:"Ice climbing",alt:"Ice climber on a frozen rock wall",text:"Climbing frozen waterfalls and ice-covered rock with axes and crampons.",level:"Ice quality changes with temperature; falling ice is a major danger.",gear:["Ice tools","Crampons","Ice screws","Helmet"]},
{name:"Alpine climbing",alt:"Climber on a steep alpine rock face with snow",text:"Mixed routes on snow, ice and rock in high mountains, usually done in a day or a few days.",level:"Needs speed, route finding and quick weather judgement.",gear:["Ice axe","Crampons","Rope","Light bivouac gear"]},
{name:"Expedition mountaineering",alt:"Expedition tents on a glacier",text:"Multi-week climbs of large mountains using camps, supplies and a team.",level:"Long exposure to cold, fatigue and logistics risks.",gear:["Expedition tent","Sleeping system","Stove","Radios"]},
{name:"High-altitude mountaineering",alt:"K2 in the Karakoram",text:"Climbing above about 5,500 m, including the 8,000 m peaks, where air has far less oxygen.",level:"Altitude illness is a main risk; slow acclimatization is essential.",gear:["Insulated boots","Down suit","Oxygen system (some climbers)"]},
{name:"Trad and sport climbing",alt:"Rock climber placing protection",text:"Climbing styles, not mountaineering itself. Trad climbers place their own protection; sport climbers clip fixed bolts.",level:"Sport routes suit clipping skills; trad needs skill in placing gear.",gear:["Cams and nuts (trad)","Quickdraws (sport)","Rope","Helmet"]},
{name:"Bouldering",alt:"Climber on a rock wall",text:"Short, powerful climbs on boulders without ropes, protected by crash pads below.",level:"Moves are short but hard; falls onto uneven ground cause most injuries.",gear:["Climbing shoes","Chalk bag","Crash pad","Spotter"]},
{name:"Glacier travel",alt:"Snowy mountain massif",text:"Crossing snow-covered glaciers roped together, often on the way to a higher objective.",level:"Hidden crevasses make this hazardous even on gentle slopes.",gear:["Harness","Rope","Ice axe","Crampons","Crevasse rescue kit"]},
{name:"Ski mountaineering",alt:"Skier on a snowy slope",text:"Climbing and skiing down snowy peaks. Skins on the skis help with uphill travel.",level:"Avalanche risk is the main hazard. Avalanche training and beacons are essential.",gear:["Skis and skins","Avalanche beacon","Probe and shovel","Harness"]},
{name:"Mixed climbing",alt:"Climber on mixed rock and ice",text:"Combining rock and ice on the same route, using ice tools and crampons on mixed ground.",level:"Needs strong skills on both rock and ice. Falls can be serious.",gear:["Ice tools","Crampons","Harness","Helmet"]}
];
const techniques=[
{icon:"fa-link",title:"Rope systems and belaying",text:"Ropes catch falls and connect partners. Belaying means controlling the rope so a falling climber is stopped safely."},
{icon:"fa-helmet-safety",title:"Harnesses and helmets",text:"A harness connects you to the rope. A helmet protects against falling rock, ice and impact in a fall."},
{icon:"fa-snowflake",title:"Crampons and ice axes",text:"Crampons grip hard snow and ice. The ice axe helps balance, cut steps and stop a slide."},
{icon:"fa-compass",title:"Navigation and route planning",text:"Maps, compass, GPS and photos of the route help you plan and find the way back in poor visibility."},
{icon:"fa-cloud-sun-rain",title:"Weather assessment",text:"Read forecasts and watch clouds and wind. Weather can change faster than a team can retreat."},
{icon:"fa-shirt",title:"Layered clothing and footwear",text:"Base layer, insulation and a waterproof shell let you adjust to temperature. Boots must match the terrain."},
{icon:"fa-walkie-talkie",title:"Communication and teamwork",text:"Agree on signals, roles and turnaround times. Good partners talk early about problems."},
{icon:"fa-magnifying-glass",title:"Inspection and preparation",text:"Check ropes, knots, anchors and gear before every climb. Retire worn or damaged equipment."},
{icon:"fa-triangle-exclamation",title:"Avalanche safety equipment",text:"Avalanche transceivers, probes and shovels are essential in avalanche terrain. Learn to use them through practical training before you need them."},
{icon:"fa-kit-medical",title:"First aid and emergency kits",text:"Carry a first-aid kit, an emergency blanket and essential medicines to manage injuries and unexpected situations."},
{icon:"fa-tower-broadcast",title:"Emergency communication devices",text:"Satellite messengers, emergency beacons and radios help teams stay in contact in remote areas where phones do not work."},
{icon:"fa-temperature-low",title:"Snow and ice conditions assessment",text:"Snow quality, ice condition and temperature changes affect how safe travel is. Read the conditions before you commit to a route."},
{icon:"fa-mountain",title:"Glacier travel awareness",text:"Hidden crevasses make glaciers dangerous even on gentle slopes. Travel roped together and only with trained instruction."},
{icon:"fa-weight-hanging",title:"Equipment weight and packing",text:"Spread the weight evenly and keep essential safety gear within easy reach. Heavy or badly packed loads reduce balance and stamina."},
{icon:"fa-screwdriver-wrench",title:"Equipment maintenance and storage",text:"Clean and dry gear after every trip. Store ropes, harnesses, boots and metal equipment as the manufacturer instructs."}
];
const shelter=[
{icon:"fa-campground",title:"Tents and camps",text:"Mountain tents are strong and low-profile. Expedition camps are staged at different heights."},
{icon:"fa-location-dot",title:"Choosing a campsite",text:"Pick flat ground away from avalanche paths, rockfall and ridges where wind is strongest."},
{icon:"fa-wind",title:"Wind, cold and precipitation",text:"Use snow walls, guy lines and good tent orientation. Keep gear and clothing dry."},
{icon:"fa-bed",title:"Sleeping systems",text:"A rated sleeping bag plus an insulated mat keeps heat from escaping into the ground."},
{icon:"fa-bottle-water",title:"Hydration, food and waste",text:"Melt snow carefully, eat regularly, and pack out waste where rules require it."},
{icon:"fa-leaf",title:"Responsible camping",text:"Leave no trace: carry out rubbish, respect local rules and protect fragile ground and water."},
{icon:"fa-house-chimney",title:"Mountain huts",text:"Many alpine clubs run huts on popular routes, giving climbers a warm place to sleep and eat."},
{icon:"fa-moon",title:"Bivouac in an emergency",text:"A bivouac sack and a stove keep a climber warm if a descent is not possible at night."},
{icon:"fa-wind",title:"Tent ventilation and condensation",text:"Keep air moving inside the tent to reduce condensation, so sleeping bags and clothes stay dry."},
{icon:"fa-shield-halved",title:"Camp safety and security",text:"Keep stoves away from tent fabric, and protect the camp from strong wind, falling rocks and other hazards."},
{icon:"fa-fire-burner",title:"Cooking and meal preparation",text:"Carry light stoves and cookware, and prepare high-energy meals to keep your strength up in the cold."},
{icon:"fa-cloud-sun-rain",title:"Weather monitoring",text:"Check forecasts regularly, and be ready to move camp if conditions become dangerous."},
{icon:"fa-mountain",title:"Altitude and acclimatization at camp",text:"Give your body time to adjust to height, and learn the signs of altitude sickness."},
{icon:"fa-lightbulb",title:"Lighting and night navigation",text:"Carry a reliable headlamp with spare batteries to move safely around camp after dark."},
{icon:"fa-screwdriver-wrench",title:"Camp maintenance",text:"Check tent poles, ropes, pegs and sleeping gear regularly so everything stays in good condition."}
];
const hazards=[
{name:"Avalanches",warn:"Recent heavy snow, wind loading, cracking sounds.",prevent:"Read avalanche bulletins, avoid steep loaded slopes, carry beacon, probe and shovel."},
{name:"Rockfall",warn:"Loose rock, warm days melting ice, gullies.",prevent:"Wear a helmet, move early in the day, avoid being under other climbers."},
{name:"Extreme weather",warn:"Rapid cloud build-up, wind rise, falling pressure.",prevent:"Check forecasts, set turnaround times and carry shelter."},
{name:"Altitude illness",warn:"Headache, nausea, confusion, breathlessness at rest.",prevent:"Ascend slowly, rest, stay hydrated, and descend if symptoms worsen."},
{name:"Slips and falls",warn:"Icy slopes, wet rock, tiredness.",prevent:"Use rope and protection, practise self-arrest, move within your ability."},
{name:"Hypothermia and frostbite",warn:"Shivering, numbness, white or waxy skin.",prevent:"Layer clothing, keep dry, protect hands, feet and face, warm up early."},
{name:"Dehydration and exhaustion",warn:"Dark urine, cramps, poor coordination.",prevent:"Drink and eat on schedule and pace yourself."},
{name:"Navigation errors",warn:"Terrain not matching the map, poor visibility.",prevent:"Mark waypoints, carry backups and turn back if unsure."}
];
const records=[
["First ascent of Mont Blanc","Jacques Balmat and Michel-Gabriel Paccard","Mont Blanc","8 Aug 1786","Often seen as the birth of modern alpinism."],
["First ascent of the Matterhorn","Edward Whymper's party","Matterhorn","14 Jul 1865","Four climbers died on the descent."],
["First 8,000 m peak climbed","Maurice Herzog and Louis Lachenal","Annapurna I","3 Jun 1950","French expedition."],
["First ascent of Everest","Edmund Hillary and Tenzing Norgay","Mount Everest","29 May 1953","British expedition led by John Hunt."],
["First ascent of Nanga Parbat","Hermann Buhl","Nanga Parbat","3 Jul 1953","Buhl made the final climb alone."],
["First ascent of K2","Lino Lacedelli and Achille Compagnoni","K2","31 Jul 1954","Italian expedition led by Ardito Desio."],
["First woman on Everest","Junko Tabei","Mount Everest","16 May 1975","Japanese climber."],
["Everest without bottled oxygen","Reinhold Messner and Peter Habeler","Mount Everest","8 May 1978","First climb of Everest without supplemental oxygen."],
["All 14 eight-thousanders climbed","Reinhold Messner","14 peaks","1986","First person to complete all 14."],
["First winter ascent of K2","Team of 10 Nepali climbers","K2","16 Jan 2021","First time K2 was climbed in winter."],
["Most Everest summits (individual)","Kami Rita Sherpa","Mount Everest","17 May 2026","32nd Everest summit, a world record."],
["Most Everest summits by a woman","Lhakpa Sherpa","Mount Everest","17 May 2026","11th Everest summit, a women's record."],
["Most climbers on Everest in one season","Various climbers","Mount Everest","2026 spring season","1,008 summits, a reported record."],
["First Singaporean on Gasherbrum II","Sim Phei Sunn","Gasherbrum II","21 Jul 2026","First Singaporean climber to summit it."],
["K2, 2026 summer season","No confirmed climber","K2","2026 summer season","No confirmed summit record this season."]
];
const orgs=[
{name:"The Alpine Club",country:"United Kingdom",place:"London",text:"Founded in 1857, the world's first mountaineering club.",url:"https://www.alpine-club.org.uk",lat:51.5074,lng:-0.1278},
{name:"Deutscher Alpenverein (DAV)",country:"Germany",place:"Munich",text:"Germany's national alpine club, running huts and trails.",url:"https://www.alpenverein.de",lat:48.1351,lng:11.582},
{name:"Swiss Alpine Club (SAC)",country:"Switzerland",place:"Bern",text:"Swiss club for mountain sports, with a large network of huts.",url:"https://www.sac-cas.ch",lat:46.948,lng:7.4474},
{name:"FFCAM",country:"France",place:"Paris",text:"French federation of alpine clubs and mountain huts.",url:"https://www.ffcam.fr",lat:48.8566,lng:2.3522},
{name:"American Alpine Club",country:"United States",place:"Golden, Colorado",text:"Supports climbers through advocacy, rescue insurance and grants.",url:"https://americanalpineclub.org",lat:39.7555,lng:-105.2211},
{name:"Alpine Ascents International",country:"United States",place:"Seattle, Washington",text:"A guiding company offering climbing courses and expeditions.",url:"https://www.alpineascents.com",lat:47.6062,lng:-122.3321},
{name:"Nepal Mountaineering Association",country:"Nepal",place:"Kathmandu",text:"Nepal's national mountaineering body for Himalayan climbing.",url:"",lat:27.7172,lng:85.324},
{name:"Alpine Club of Pakistan",country:"Pakistan",place:"Islamabad",text:"Pakistan's national mountaineering body, linked to Karakoram climbing.",url:"",lat:33.6844,lng:73.0479},
{name:"The Himalayan Club",country:"India",place:"Mumbai",text:"One of Asia's oldest mountaineering clubs, founded in 1928.",url:"https://www.himalayanclub.org",lat:19.076,lng:72.8777},
{name:"Alpine Club of Pakistan (ACP)",country:"Pakistan",place:"Islamabad",text:"Founded in 1974, the national mountaineering and climbing federation. Member of the UIAA.",url:"https://alpineclub.pk",lat:33.7294,lng:73.0931},
{name:"Alpine Club of Azad Kashmir",country:"Pakistan",place:"Azad Kashmir",text:"Founded in 1988, it promotes mountaineering and training in Kashmir and Pakistan.",url:"https://sites.google.com/view/alpineclubajk/about-us",lat:34.37,lng:73.4711},
{name:"Pakistan Alpine Institute",country:"Pakistan",place:"Islamabad",text:"Non-profit that offers training in climbing, trekking and mountaineering.",url:"https://www.pakistanalpine.com",lat:33.6844,lng:73.0479}
];
const stories=[
{name:"British Everest Expedition 1953",mountain:"Mount Everest",place:"Nepal / Tibet border, Himalayas",alt:"Mount Everest summit",text:"Led by John Hunt, this large expedition used staged camps and bottled oxygen. Hillary and Tenzing made the final summit push.",win:"First confirmed ascent of the world's highest mountain.",hard:"Extreme altitude, cold and a long route."},
{name:"Italian K2 Expedition 1954",mountain:"K2",place:"Karakoram, Pakistan",alt:"K2 in the Karakoram",text:"Led by Ardito Desio, the team climbed K2 and Lacedelli and Compagnoni reached the summit on 31 July 1954.",win:"First ascent of the world's second highest mountain.",hard:"Steep, technical terrain, storms and altitude."},
{name:"French Annapurna Expedition 1950",mountain:"Annapurna I",place:"Nepal, Himalayas",alt:"Annapurna massif",text:"Maurice Herzog's team had no accurate maps, yet Herzog and Lachenal reached the summit on 3 June 1950.",win:"First eight-thousander climbed.",hard:"Poor maps, avalanches, and severe frostbite during the descent."},
{name:"Nepali Winter K2 Team 2021",mountain:"K2",place:"Karakoram, Pakistan",alt:"K2 mountain",text:"A team of ten Nepali climbers reached the summit together on 16 January 2021.",win:"First winter ascent of K2.",hard:"Extreme cold, strong winds and avalanche danger."},
{name:"Nanda Devi First Ascent 1936",mountain:"Nanda Devi",place:"Garhwal, Himalayas, India",alt:"Nanda Devi expedition team, 1936",text:"Bill Tilman and Noel Odell reached the summit of Nanda Devi in August 1936, after a long approach through a remote gorge.",win:"Highest mountain climbed until 1950, at 7,816 m.",hard:"Remote terrain, a long approach and no road access into the region."},
{name:"Messner and Habeler, Everest 1978",mountain:"Mount Everest",place:"Nepal / Tibet border, Himalayas",alt:"Reinhold Messner and Peter Habeler",text:"Reinhold Messner and Peter Habeler reached the summit on 8 May 1978 without supplemental oxygen, a feat many considered impossible.",win:"First ascent of Everest without bottled oxygen.",hard:"Very low oxygen levels at extreme altitude, where the body slowly deteriorates."},
{name:"Women's Everest Expedition 1975",mountain:"Mount Everest",place:"Nepal, Himalayas",alt:"Junko Tabei at the Everest summit",text:"Junko Tabei led the Japanese Women's Everest Expedition, and she reached the summit on 16 May 1975.",win:"First woman to reach the summit of Everest.",hard:"Avalanches in the Khumbu Icefall and long periods spent at high camps."},
{name:"First Ascent of Sat Peak 2026",mountain:"Sat Peak",place:"Sharphu massif, Nepal Himalayas",img:"aimages/sat-peak.jfif",alt:"Sat Peak summit team",text:"A South Korean team led by Ahn Chi-young made the first ascent of Sat Peak on 2 May 2026.",win:"First ascent of Sat Peak (6,220 m).",hard:"Remote Himalayan terrain that had never been climbed before."},
{name:"Mount Pathibhara First Ascent 2025",mountain:"Pathibhara",place:"Nepal, 6,686 m",img:"aimages/pathibhara.jpg",alt:"Pathibhara first ascent team, Autumn 2025",text:"Hernán Leal led a five-member team on a new route via the southeast face, reaching the summit on 14 October 2025.",win:"First recorded ascent of Pathibhara.",hard:"A new route on a face with no previous ascent."},
{name:"Mururaju New Route 2026",mountain:"Mururaju",place:"Peru, 5,688 m",img:"aimages/mururaju.jfif",alt:"Climbers on the Mururaju route",text:"A 2026 expedition established a new route called Gringo Ceviche on the South Face of Mururaju.",win:"New route: Gringo Ceviche, South Face.",hard:"Steep face climbing on a line with no earlier ascent."},
{name:"Nanga Parbat Expedition 2026",mountain:"Nanga Parbat",place:"Pakistan, 8,126 m",img:"aimages/nanga-parbat-2026.jfif",alt:"Nanga Parbat expedition climbers",text:"An international expedition successfully summited Nanga Parbat during the July 2026 climbing season.",win:"Summit success in July 2026.",hard:"Extreme altitude and changing weather on the mountain."},
{name:"Cholatse Expedition 2026",mountain:"Cholatse",place:"Nepal, 6,440 m",img:"aimages/cholatse.jfif",alt:"Cholatse summit team",text:"Five international climbers reached Cholatse's summit during the October 2026 expedition.",win:"Five climbers reached the summit.",hard:"High altitude climbing in October weather."},
{name:"Ama Dablam Expedition 2026",mountain:"Ama Dablam",place:"Nepal, 6,812 m",img:"aimages/ama-dablam.jpg",alt:"Ama Dablam with fixed ropes on the mountain",text:"Madison Mountaineering's team reached the summit on 11 November 2026 and returned safely to base camp.",win:"Summit success, and the whole team returned safely.",hard:"Steep technical ground and high altitude on the upper ridge."},
{name:"Lobuche East Expedition 2026",mountain:"Lobuche East",place:"Nepal, 6,119 m",img:"aimages/lobuche-east.jfif",alt:"Himalayan panorama from Lobuche East",text:"Two climbers, Inanna and Althea Pickering, reached the summit on 24 November 2026.",win:"Summit success for two climbers.",hard:"Late season cold and high altitude."},
{name:"Ànima de Corall, Siula Grande",mountain:"Siula Grande",place:"Cordillera Huayhuash, Peru, 6,344 m",img:"aimages/siula-grande-route.jfif",alt:"Route diagram of Ànima de Corall on the east face of Siula Grande",text:"Roger Cararach, Marc Toralles and Bru Busom climbed Ànima de Corall on the east face of Siula Grande, following the line shown in the route diagram.",win:"Route on the east face: 1,100 m of climbing, graded 7b, A3, M6, AI5.",hard:"Steep mixed terrain on a long east face, with difficult technical climbing."}
];
const gallery=[
{alt:"Everest north face and approach valley",cap:"Mount Fuji, Japan"},
{alt:"The Matterhorn above the Alps",cap:"K2, Pakistan"},
{alt:"Snowy Mont Blanc massif",cap:"Rainbow Mountain, China"},
{alt:"Climber on a frozen waterfall",cap:"Matterhorn, Switzerland and Italy"},
{alt:"Tents at an expedition camp",cap:"Sukakpak, Alaska"},
{alt:"Mountaineering equipment laid out",cap:"Mont Blanc Massif"},
{alt:"Summit pyramid of Mount Everest",cap:"Everest, Nepal"},
{alt:"Ama Dablam with fixed ropes",cap:"Ama Dablam, Nepal · 6,812 m"},
{alt:"Annapurna I expedition",cap:"Annapurna I, Nepal · 8,091 m"},
{alt:"Nanga Parbat",cap:"Nanga Parbat, Pakistan · 8,126 m"},
{alt:"Broad Peak in the Karakoram",cap:"Broad Peak, Pakistan · 8,051 m"},
{alt:"The Eiger north face",cap:"Eiger North Face, Switzerland · 3,967 m"},
{alt:"Cerro Torre",cap:"Cerro Torre, Argentina · 3,128 m"},
{alt:"Denali",cap:"Denali, Alaska, USA · 6,190 m"}
];
const videos=[
{title:"Everest expedition documentaries",q:"Everest expedition documentary",id:"yN2ep_tnztU"},
{title:"Ice climbing basics",q:"ice climbing basics tutorial",id:"WnK3kW3xS8E"},
{title:"Rope and belay safety",q:"belay safety tutorial",id:"H1pjGl4gs0A"},
{title:"K2 winter ascent 2021",q:"K2 winter first ascent 2021",id:"zgGpyr5MFK8"}
];
const news=[
{img:"aimages/news-1.jpg",type:"General information",added:"Oct 2026",title:"Safer and lighter materials",text:"Modern ropes, harnesses and helmets follow safety standards that are tested by organizations such as the UIAA.",url:"https://www.theuiaa.org"},
{img:"aimages/news-2.jpg",type:"General information",added:"Oct 2026",title:"Better mountain forecasts",text:"Forecast services give mountain-specific wind, temperature and snow predictions to help route planning.",url:"https://www.mountain-forecast.com"},
{img:"aimages/news-3.jpg",type:"General information",added:"Oct 2026",title:"Avalanche safety information",text:"Avalanche centres publish regional bulletins, and beacons, probes and shovels are standard safety kit.",url:"https://www.avalanche.org"},
{img:"aimages/news-4.jpg",type:"General information",added:"Oct 2026",title:"Leave No Trace in the mountains",text:"Sustainable expeditions focus on carrying out waste, limiting impact and respecting local communities.",url:"https://lnt.org"},
{img:"aimages/news-5.jpg",type:"Equipment",added:"Nov 2026",title:"Black Diamond Winter 2026–27 collection",text:"Guide-tested backcountry and alpine gear with warmer synthetic insulation and more protective shells.",url:"https://outdoorindustry.org/press-release/black-diamond-equipment-introduces-its-winter-2026-27-collection-designed-for-the-deep/"},
{img:"aimages/news-6.jpg",type:"Safety",added:"Jun 2026",title:"Search-and-rescue reflectors in clothing",text:"Simond's new mountaineering pants include RECCO reflectors, which help rescue teams locate people in remote terrain.",url:"https://recco.com/simond-joins-network-of-brands-integrating-recco-technology/"},
{img:"aimages/news-7.jpg",type:"Equipment",added:"Jul 2026",title:"La Sportiva Challenger 18 alpine pack",text:"La Sportiva's Spring 2027 range adds the Challenger 18 alpine pack and new mountain carry options.",url:"https://outdoorindustry.org/press-release/la-sportiva-introduces-new-trail-running-vests-and-hiking-backpacks-for-spring-2027/"}
];
const guides=[
["Plan a route","Study maps, distances, height gain and escape options."],
["Check weather and conditions","Read forecasts, snow reports and recent trip reports."],
["Assess fitness and experience","Choose objectives that match your real skills."],
["Select suitable equipment","Match gear to terrain, season and altitude."],
["Carry food, water and emergency supplies","Bring extra food, a first-aid kit, a light and a way to call for help."],
["Travel with qualified guides","Guides add safety on unfamiliar or technical terrain."],
["Tell others your itinerary","Share route, team and return time with someone reliable."],
["Respect local rules and the environment","Follow permits, local customs and leave no trace."],
["Know when to turn back","Set a turnaround time and stick to it."]
];

const $ = selector => document.querySelector(selector);
const imageAt = (templateSelector, index) => {
    const images = $(templateSelector).content.querySelectorAll("img");
    return images[index]?.getAttribute("src") || "";
};

const fill = (selector, items, makeItem) => {
    $(selector).innerHTML = items.map(makeItem).join("");
};

const fallback = "data:image/svg+xml;utf8," + encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='100%' height='100%' fill='#536F82'/><text x='50%' y='50%' fill='#D9F0F0' font-size='24' text-anchor='middle'>Image unavailable</text></svg>"
);

document.addEventListener("error", event => {
    const image = event.target;
    if (image.tagName === "IMG" && image.src !== fallback) image.src = fallback;
}, true);

const makeAccordion = (selector, items, getHeading, getBody) => {
    $(selector).innerHTML = items.map((item, index) => {
        const id = selector.slice(1) + index;
        const collapsed = index > 0;

        return `
            <div class="accordion-item">
                <h4 class="accordion-header">
                    <button class="accordion-button${collapsed ? " collapsed" : ""}"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#${id}"
                        aria-expanded="${!collapsed}">
                        ${getHeading(item)}
                    </button>
                </h4>
                <div id="${id}" class="accordion-collapse collapse${collapsed ? "" : " show"}"
                    data-bs-parent="${selector}">
                    <div class="accordion-body">${getBody(item)}</div>
                </div>
            </div>`;
    }).join("");
};

const typeStage=$("#typeStage");
typeStage.innerHTML = types.map((item, index) => `
    <article class="type-card">
        <div class="type-card-img">
            <img src="${imageAt("#typeImagePaths", index)}" alt="${item.alt}" loading="lazy">
            <span class="tc-no">${String(index + 1).padStart(2, "0")}</span>
        </div>
        <div class="type-card-body">
            <h4>${item.name}</h4>
            <p>${item.text}</p>
            <p class="small"><strong>Difficulty:</strong> ${item.level}</p>
            <div class="tc-tags">${item.gear.map(gear => `<span class="tag">${gear}</span>`).join("")}</div>
        </div>
    </article>`).join("");

makeAccordion(
    "#hazardAcc",
    hazards,
    item => item.name,
    item => `
        <p class="mb-2"><strong class="accent-gold">Warning signs:</strong> ${item.warn}</p>
        <p class="mb-0"><strong class="accent-gold">Prevention:</strong> ${item.prevent}</p>`
);

fill("#techList", techniques, item => `
    <li>
        <h4>${item.title}</h4>
        <p>${item.text}</p>
    </li>
`);

fill("#shelterList", shelter, item => `
    <div class="col-md-6 col-lg-4 band-item">
        <h4>${item.title}</h4>
        <p>${item.text}</p>
    </div>
`);

fill("#guideList", guides, item => `
    <li>
        <h4>${item[0]}</h4>
        <p>${item[1]}</p>
    </li>
`);

fill("#timeline", history, item => `
    <div class="tl-row">
        <div>
            <div class="tl-date">${/^\d{4}$/.test(item.date) ? `<span class="history-count" data-target="${item.date}">0</span>` : item.date}</div>
            <h4>${item.title}</h4>
            <p class="mb-0">${item.text}</p>
        </div>
        ${imageAt("#historyImagePaths", history.indexOf(item)) ? `<img src="${imageAt("#historyImagePaths", history.indexOf(item))}" alt="${item.alt}" loading="lazy">` : ""}
    </div>
`);

fill("#recordRows", records, record => `
    <tr>
        ${record.map((value, index) => index === 0
            ? `<th scope="row">${value}</th>`
            : `<td>${value}</td>`
        ).join("")}
    </tr>
`);

fill("#storyList", stories, story => `
    <article class="story">
        ${(story.img || imageAt("#storyImagePaths", stories.indexOf(story))) ? `<img src="${(story.img || imageAt("#storyImagePaths", stories.indexOf(story)))}" alt="${story.alt}" loading="lazy">` : ""}
        <div>
            <span class="tag">Historical</span>
            <h4>${story.name}</h4>
            <p class="where">${story.mountain} &middot; ${story.place}</p>
            <p>${story.text}</p>
            <p class="small mb-1"><strong>Achievement:</strong> ${story.win}</p>
            <p class="small mb-0"><strong>Challenges:</strong> ${story.hard}</p>
        </div>
    </article>
`);

fill("#galleryStrip", gallery, (item, index) => `
    <button class="gal-item" data-i="${index}" aria-label="Open ${item.cap}">
        <img src="${imageAt("#galleryImagePaths", index)}" alt="${item.alt}" loading="lazy">
        <span>${item.cap}</span>
    </button>
`);

fill("#videoList", videos, video => video.id
    ? `
    <li class="video-card">
        <a href="https://www.youtube.com/watch?v=${video.id}" target="_blank" rel="noopener">
            <img src="https://img.youtube.com/vi/${video.id}/hqdefault.jpg" alt="${video.title}" loading="lazy">
            <span class="video-title"><i class="fa-brands fa-youtube"></i> ${video.title}</span>
        </a>
    </li>`
    : `
    <li>
        <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(video.q)}"
            target="_blank" rel="noopener">
            <i class="fa-brands fa-youtube fa-lg"></i>${video.title}
        </a>
    </li>`);

fill("#newsList", news, item => `
    <li class="news-item">
        <img class="news-img" src="${item.img}" alt="${item.title}" loading="lazy">
        <div>
            <span class="tag">${item.type} &middot; Added ${item.added}</span>
            <h4>${item.title}</h4>
            <p class="mb-1">${item.text}</p>
            <a class="small" href="${item.url}" target="_blank" rel="noopener">Source</a>
        </div>
    </li>
`);

try {
    let visits = parseInt(localStorage.getItem("alpineVisits"), 10);
    if (isNaN(visits) || visits < 0) visits = 0;
    visits++;
    localStorage.setItem("alpineVisits", visits);
    $("#visitCount").textContent = visits;
} catch (error) {
    $("#visitCount").textContent = "1";
}

const nav = $("#mainNav");
const topBtn = $("#topBtn");
const navLinks = [...document.querySelectorAll("#navLinks .nav-link")];
const pageSections = navLinks.map(link => $(link.getAttribute("href"))).filter(Boolean);

const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 60);
    topBtn.style.display = window.scrollY > 600 ? "block" : "none";

    let currentSection = pageSections[0];
    pageSections.forEach(section => {
        if (section.getBoundingClientRect().top <= 150) currentSection = section;
    });

    navLinks.forEach(link => {
        const isActive = link.getAttribute("href") === "#" + currentSection.id;
        link.classList.toggle("active", isActive);
        if (isActive) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });
};

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();

topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

navLinks.forEach(link => link.addEventListener("click", () => {
    const menu = $("#navLinks");
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");io.unobserve(e.target)}}),{threshold:.05});
document.querySelectorAll(".block").forEach(b=>{b.classList.add("fade-in");io.observe(b)});

const imageObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("visible");
            imageObserver.unobserve(entry.target);
        }
    });
},{threshold:.12});

document.querySelectorAll("#aboutImg,.acc-img,.tl-row img,.story img,.gal-item img").forEach(img=>{
    img.classList.add("image-reveal");
    imageObserver.observe(img);
});

document.querySelectorAll(".tl-date,.stats span,#visitCount").forEach((number,index)=>{
    number.classList.add("number-pop");
    number.style.animationDelay=`${Math.min(index*.12,.6)}s`;
});

const countObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(!entry.isIntersecting)return;
        const el=entry.target;
        const target=Number(el.dataset.target);
        const decimals=Number(el.dataset.decimals||0);
        const suffix=el.dataset.suffix||"";
        const start=performance.now();
        const duration=1700;
        const update=now=>{
            const progress=Math.min((now-start)/duration,1);
            const eased=1-Math.pow(1-progress,3);
            const value=target*eased;
            el.textContent=value.toLocaleString(undefined,{minimumFractionDigits:decimals,maximumFractionDigits:decimals})+suffix;
            if(progress<1)requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
        countObserver.unobserve(el);
    });
},{threshold:.6});
document.querySelectorAll(".count-up,.history-count").forEach(el=>countObserver.observe(el));

const strip=$("#galleryStrip");
$("#stripPrev").addEventListener("click",()=>strip.scrollBy({left:-440,behavior:"smooth"}));
$("#stripNext").addEventListener("click",()=>strip.scrollBy({left:440,behavior:"smooth"}));

let current=0;
const lb=$("#lightbox");
const showImg=i=>{current=(i+gallery.length)%gallery.length;const g=gallery[current];$("#lbImg").src=imageAt("#galleryImagePaths", current);$("#lbImg").alt=g.alt;$("#lbCap").textContent=g.cap};
const openLb=i=>{showImg(i);lb.hidden=false;lb.querySelector(".lb-close").focus()};
const closeLb=()=>{lb.hidden=true;const b=document.querySelector(`.gal-item[data-i="${current}"]`);if(b)b.focus()};
document.querySelectorAll(".gal-item").forEach(b=>b.addEventListener("click",()=>openLb(+b.dataset.i)));
lb.querySelector(".lb-close").addEventListener("click",closeLb);
lb.querySelector(".lb-prev").addEventListener("click",()=>showImg(current-1));
lb.querySelector(".lb-next").addEventListener("click",()=>showImg(current+1));
lb.addEventListener("click",e=>{if(e.target===lb)closeLb()});
document.addEventListener("keydown",e=>{
if(lb.hidden)return;
if(e.key==="Escape")closeLb();
if(e.key==="ArrowLeft")showImg(current-1);
if(e.key==="ArrowRight")showImg(current+1);
});

const mapMsg=$("#mapMsg");
const map=L.map("map",{scrollWheelZoom:false}).setView([35,50],2);
const topo=L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",{subdomains:"abc",maxZoom:17,attribution:"Map data &copy; OpenStreetMap contributors, SRTM | Style &copy; <a href='https://opentopomap.org'>OpenTopoMap</a> (CC-BY-SA)"});
const esri=L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",{maxZoom:17,attribution:"Tiles &copy; Esri, USGS, NOAA"});
const osm=L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:"&copy; OpenStreetMap contributors"});
topo.addTo(map);
L.control.layers({"Terrain (OpenTopoMap)":topo,"Topographic (Esri)":esri,"Street (OpenStreetMap)":osm}).addTo(map);
let tileErrors=0;
topo.on("tileerror",()=>{
tileErrors++;
if(tileErrors===6){map.removeLayer(topo);esri.addTo(map);mapMsg.textContent="OpenTopoMap tiles did not load, so the Esri topographic map is shown instead."}
});
const markers=orgs.map(o=>L.marker([o.lat,o.lng]).addTo(map).bindPopup(`<strong>${o.name}</strong><br>${o.place}, ${o.country}<br>${o.text}`));
map.on("click",()=>map.scrollWheelZoom.enable());
map.on("mouseout",()=>map.scrollWheelZoom.disable());
window.addEventListener("load",()=>map.invalidateSize());
new ResizeObserver(()=>map.invalidateSize()).observe($("#map"));

fill("#orgList",orgs,(o,i)=>`<li><button class="org-btn" data-i="${i}"><b>${o.name}</b><small>${o.place}, ${o.country}</small></button><div class="small pb-2">${o.text} ${o.url?`<a class="org-link" href="${o.url}" target="_blank" rel="noopener">Website</a>`:`<span class="soft">Website not listed</span>`}</div></li>`);
document.querySelectorAll(".org-btn").forEach(b=>b.addEventListener("click",()=>{
const i=+b.dataset.i;
map.setView([orgs[i].lat,orgs[i].lng],6);
markers[i].openPopup();
$("#map").scrollIntoView({behavior:"smooth",block:"center"});
}));

let userMarker=null,placeName="Location unavailable",placeLoaded=false;
const userIcon=L.divIcon({className:"",html:"<div style='width:16px;height:16px;border-radius:50%;background:#729DB8;border:3px solid #F0F5F4;box-shadow:0 0 0 2px #172D3B'></div>",iconSize:[16,16]});
const locate=()=>new Promise(res=>{
if(!navigator.geolocation){mapMsg.textContent="Geolocation is not supported by this browser. Organization markers still work.";return res(null)}
navigator.geolocation.getCurrentPosition(p=>res(p.coords),()=>{mapMsg.textContent="Location permission was denied or unavailable. Organization markers still work.";res(null)},{timeout:10000});
});
const reverse=async c=>{
if(placeLoaded)return;
placeLoaded=true;
try{
const r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=10&lat=${c.latitude}&lon=${c.longitude}`);
const a=(await r.json()).address||{};
placeName=[a.city||a.town||a.village||a.county,a.country].filter(Boolean).join(", ")||"Location unavailable";
}catch(e){placeName="Location unavailable"}
};
const useLocation=async()=>{
const c=await locate();
if(!c)return;
if(userMarker)map.removeLayer(userMarker);
userMarker=L.marker([c.latitude,c.longitude],{icon:userIcon}).addTo(map).bindPopup("You are here");
map.setView([c.latitude,c.longitude],5);
mapMsg.textContent="Your position is shown in blue, separate from the organization markers.";
await reverse(c);
};
$("#locateBtn").addEventListener("click",useLocation);
$("#tickerLocBtn").addEventListener("click",useLocation);

const items=document.querySelectorAll(".ticker-item");
const tick=()=>{
const d=new Date();
const text=`${d.toLocaleDateString(undefined,{weekday:"long",year:"numeric",month:"long",day:"numeric"})}   |   ${d.toLocaleTimeString()}   |   Your location: ${placeName}`;
items.forEach(i=>i.textContent=text);
};
tick();
setInterval(tick,1000);
const ticker=$(".ticker"),pauseBtn=$("#pauseBtn");
pauseBtn.addEventListener("click",()=>{
const p=ticker.classList.toggle("paused");
pauseBtn.setAttribute("aria-pressed",p);
pauseBtn.innerHTML=p?'<i class="fa-solid fa-play"></i>':'<i class="fa-solid fa-pause"></i>';
});

const form = $("#contactForm");
const rules = {
    fName: value => value.trim().length >= 2,
    fEmail: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    fCountry: value => value.trim().length >= 2,
    fInterest: value => value !== "",
    fLevel: value => value !== "",
    fMsg: value => value.trim().length >= 10
};

form.addEventListener("submit", async event => {
    event.preventDefault();
    let isValid = true;

    Object.keys(rules).forEach(id => {
        const field = $("#" + id);
        const fieldIsValid = rules[id](field.value);
        field.classList.toggle("is-invalid", !fieldIsValid);
        if (!fieldIsValid) isValid = false;
    });

    const message = $("#formMsg");
    if (!isValid) {
        message.className = "mt-3 small err";
        message.textContent = "Please correct the highlighted fields.";
        return;
    }

    const submission = {
        name: $("#fName").value.trim(),
        email: $("#fEmail").value.trim(),
        country: $("#fCountry").value.trim(),
        interest: $("#fInterest").value,
        experienceLevel: $("#fLevel").value,
        message: $("#fMsg").value.trim()
    };

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    message.className = "mt-3 small";
    message.textContent = "Saving your message...";

    try {
        const response = await fetch("/api/submissions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(submission)
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || "Could not save your submission.");

        message.className = "mt-3 small ok";
        message.textContent = "Thank you! Your message has been received.";
        form.reset();
    } catch (error) {
        message.className = "mt-3 small err";
        message.textContent = "Could not save the form. Please open the site using the Node.js server and try again.";
    } finally {
        submitButton.disabled = false;
    }
});
form.addEventListener("input", event => {
    if (rules[event.target.id]) event.target.classList.remove("is-invalid");
});
