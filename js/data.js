/* ---------- data ---------- */
const PAL={
  coral:{tile:'#f7cdb0',c:'#f0a17a',a:'#d9663a'},
  rose:{tile:'#f4c6cf',c:'#f0a0b2',a:'#cf5877'},
  sage:{tile:'#cfe3d3',c:'#9fcaa9',a:'#4f8f69'},
  sky:{tile:'#cddff2',c:'#9cc2e6',a:'#4678b0'},
  butter:{tile:'#f7e0a8',c:'#f3c969',a:'#b97d0a'},
  lilac:{tile:'#e1d3f0',c:'#bfa8e0',a:'#7455a8'}
};
const mk=(o,pal)=>Object.assign({},PAL[pal],o);
const PRODUCTS=[
  mk({id:'salmon-dry',name:'Salmon & Pumpkin Dry Food',cat:'Food',stage:'adult',art:'bag',icon:'fish',price:24.5,rating:4.8,n:212,badge:'Staff pick',sub:true,
    opts:[{l:'2 kg bag',p:24.5},{l:'5 kg bag',p:52}],blurb:'Grain-free kibble with salmon as the first ingredient and pumpkin for gentle digestion.',
    details:['Salmon, sweet potato and pumpkin','Complete adult diet with added taurine','Resealable bag keeps kibble fresh'],note:'Bell eats this every night and has never complained.'},'coral'),
  mk({id:'kitten-dry',name:'Kitten Growth Dry Food',cat:'Food',stage:'kitten',art:'bag',icon:'paw',price:22,rating:4.7,n:96,badge:'New',sub:true,
    opts:[{l:'1.5 kg bag',p:22},{l:'4 kg bag',p:48}],blurb:'Extra protein and calories for growing kittens, in small kibble sized for small mouths.',
    details:['Chicken and egg recipe','Small kibble for kitten mouths','Suitable until about 12 months'],note:'Waffles tried this and sprinted for an hour.'},'rose'),
  mk({id:'gentle-senior',name:'Gentle Stomach Dry Food',cat:'Food',stage:'senior',art:'bag',icon:'heart',price:26,rating:4.6,n:74,sub:true,
    opts:[{l:'2 kg bag',p:26},{l:'5 kg bag',p:55}],blurb:'An easy-to-digest recipe for senior cats and adults with sensitive stomachs.',
    details:['Chicken and rice','Added glucosamine for joint support','Also suits adults with sensitive stomachs'],note:'Otis gets this with a splash of warm water.'},'sky'),
  mk({id:'chicken-pate',name:'Chicken Pâté, 12 Cans',cat:'Food',stage:'all',art:'can',icon:'chick',price:19.2,rating:4.9,n:318,badge:'Best seller',sub:true,
    blurb:'A smooth pâté in twelve 85 g cans. High moisture helps cats that do not drink much.',
    details:['Complete food for all life stages','Smooth texture, easy for seniors and kittens','Twelve 85 g cans'],note:'Open one and every cat in the building appears.'},'butter'),
  mk({id:'tofu-litter',name:'Tofu Cat Litter',cat:'Litter',stage:'all',art:'bag',icon:'pellet',pellets:true,price:12.9,rating:4.5,n:143,sub:true,
    opts:[{l:'6 L bag',p:12.9},{l:'2 x 6 L bags',p:24}],blurb:'Plant-based pellets that clump fast, with very little dust and a light scent.',
    details:['Clumps quickly and holds odor','Low dust, gentle on paws','Check local rules before flushing'],note:'Switch over gradually, a scoop at a time.'},'sage'),
  mk({id:'hood-box',name:'Hooded Litter Box',cat:'Litter',stage:'all',art:'box',price:34,rating:4.4,n:58,
    blurb:'A roomy hooded box that keeps scatter inside and gives shy cats some privacy.',
    details:['Wide front door suits larger cats','Removable carbon filter in the hood','Scoop included'],note:'Remember the plus-one rule: one box per cat, plus a spare.'},'lilac'),
  mk({id:'feather-wand',name:'Feather Wand',cat:'Toys',stage:'all',art:'wand',price:8.5,rating:4.9,n:401,badge:'Staff pick',
    blurb:'A telescoping wand with a bouncy string and a swappable feather head. The one toy every cat takes seriously.',
    details:['Extends to 90 cm','Replaceable feather heads','Elastic string for pounce and pause play'],note:'Ten minutes of play before dinner works wonders.'},'rose'),
  mk({id:'catnip-mice',name:'Catnip Mice, Set of 3',cat:'Toys',stage:'all',art:'mice',price:9.9,rating:4.6,n:187,
    blurb:'Three felt mice filled with organic catnip. Made to be bitten, carried and abandoned under the sofa.',
    details:['Organic catnip filling','Sturdy stitched seams','Squeeze to refresh the scent'],note:'Not every cat reacts to catnip. Kittens usually do not yet.'},'sage'),
  mk({id:'crinkle-tunnel',name:'Crinkle Tunnel',cat:'Toys',stage:'all',art:'tunnel',price:15,rating:4.7,n:129,
    blurb:'A collapsible tunnel with a crinkly layer and a peek hole. Folds flat when guests come over.',
    details:['90 cm long, 25 cm wide','Crinkle layer and peek hole','Folds flat for storage'],note:'Bell has been seen inside it after closing time.'},'sky'),
  mk({id:'sisal-post',name:'Sisal Scratching Post',cat:'Scratch & climb',stage:'all',art:'post',price:29,rating:4.7,n:164,badge:'Staff pick',
    blurb:'Tall enough for a full stretch, heavy enough that it never wobbles. Wrapped in natural sisal rope.',
    details:['75 cm tall','Weighted base','Replaceable sisal rope'],note:'Put it next to the sofa arm your cat already targets.'},'butter'),
  mk({id:'cat-tree',name:'Five-Level Cat Tree',cat:'Scratch & climb',stage:'adult',art:'tree',price:139,rating:4.8,n:61,badge:'Low stock',
    blurb:'A 150 cm tree with a cave, a perch on every level and two sisal posts. A wall strap keeps it steady.',
    details:['Five levels, 150 cm tall','Cave, hammock and two sisal posts','Wall strap and tools included'],note:'Takes about ten minutes to build. Cats claim it faster.'},'lilac'),
  mk({id:'cloud-bed',name:'Cloud Donut Bed',cat:'Beds',stage:'all',art:'bed',price:38,rating:4.8,n:232,badge:'Best seller',
    opts:[{l:'Small, 45 cm',p:38},{l:'Large, 60 cm',p:52}],blurb:'A deep plush donut with a raised rim for resting a chin. The cover goes in the washing machine.',
    details:['Machine-washable plush cover','Non-slip base','Raised rim for head resting'],note:'Pick the size your cat sleeps curled up in, not stretched out.'},'rose'),
  mk({id:'window-perch',name:'Window Perch',cat:'Beds',stage:'adult',art:'perch',price:31,rating:4.6,n:88,
    blurb:'A hammock that sticks to the window so your cat gets a front-row seat for birds and bin lorries.',
    details:['Strong suction cups','Soft cover unzips for washing','Fits most flat windows'],note:'Clean the glass first so the cups hold properly.'},'sky'),
  mk({id:'fountain',name:'Ceramic Water Fountain',cat:'Bowls & water',stage:'all',art:'fountain',price:36,rating:4.6,n:120,
    blurb:'Moving water tempts many cats to drink more. A quiet pump, a 2 litre ceramic bowl and a filter you can swap.',
    details:['2 litre ceramic bowl','Quiet pump with replaceable filter','Bowl is dishwasher safe'],note:'Wash it weekly and change the filter monthly.'},'sage'),
  mk({id:'slow-bowl',name:'Slow Feeder Bowl',cat:'Bowls & water',stage:'all',art:'bowl',price:14,rating:4.5,n:76,
    blurb:'Raised ridges turn dinner into a puzzle for cats that eat too fast. Shallow enough for sensitive whiskers.',
    details:['Raised ridges slow fast eaters','Shallow so whiskers stay comfortable','Dishwasher-safe stoneware'],note:'A good fix for the "eat fast, then throw up" routine.'},'coral'),
  mk({id:'deshed-brush',name:'Deshedding Brush',cat:'Grooming',stage:'all',art:'brush',price:13.5,rating:4.7,n:205,badge:'Best seller',
    blurb:'A slicker brush with pins that retract at the press of a button, so the fur drops straight into the bin.',
    details:['Retractable pins for easy cleaning','Soft rubber grip','Suits short and long coats'],note:'Short, calm sessions. Stop before your cat does.'},'lilac'),
  mk({id:'carrier',name:'Top-Loading Carrier',cat:'Travel',stage:'all',art:'carrier',price:44,rating:4.8,n:109,
    blurb:'Opens from the top and the front, so even a reluctant cat can be lowered in rather than pushed.',
    details:['Top and front doors','Seat-belt loop for the car','Washable removable pad'],note:'Leave it out at home so it becomes a bed, not a warning sign.'},'butter'),
  mk({id:'harness',name:'Harness & Lead Set',cat:'Travel',stage:'adult',art:'harness',price:22,rating:4.4,n:52,
    opts:[{l:'Small',p:22},{l:'Medium',p:22},{l:'Large',p:24}],blurb:'An escape-resistant H-style harness with a 1.5 m matching lead for slow walks in the garden.',
    details:['Adjustable in three places','1.5 m matching lead','Padded chest strap'],note:'Let them wear it indoors for a week before going out.'},'coral')
];
const PBY=Object.fromEntries(PRODUCTS.map(p=>[p.id,p]));
const CATEGORIES=['Food','Litter','Toys','Scratch & climb','Beds','Bowls & water','Grooming','Travel'];
const STAGE_LABEL={all:'All ages',kitten:'Kitten',adult:'Adult',senior:'Senior'};

const KATS=[
  {id:'mochi',photo:'img/mochi.jpg',pos:'50% 45%',alt:'A white cat sitting on a worn stone step and looking to the left',name:'Mochi',coat:'cap',bg:'#cddff2',stage:'kitten',age:'8 months',sex:'Female',breed:'Domestic shorthair',tags:['Chatty','Playful'],kids:true,dogs:false,fee:90,bio:'Mochi talks through dinner and has strong opinions about curtains. She will want a home with plenty to climb.'},
  {id:'juniper',photo:'img/juniper.jpg',pos:'50% 40%',alt:'A grey tabby cat on a wooden floor, looking straight at the camera',name:'Juniper',coat:'grey',bg:'#cfe3d3',stage:'adult',age:'3 years',sex:'Female',breed:'Tabby',tags:['Shy at first','Gentle'],kids:false,dogs:false,fee:75,bio:'She hides behind the sofa for the first week, then turns up on your lap and refuses to leave. Quiet homes suit her best.'},
  {id:'pepper',photo:'img/pepper.jpg',pos:'50% 55%',alt:'A fluffy black cat with amber eyes sitting on a kitchen counter',name:'Pepper',coat:'black',bg:'#f7e0a8',stage:'adult',age:'2 years',sex:'Male',breed:'Domestic longhair',tags:['Goofy','Confident'],kids:true,dogs:true,fee:75,bio:'Pepper arrived in a cardboard box and has loved boxes ever since. He gets on well with the dog next door.'},
  {id:'clementine',photo:'img/clementine.jpg',pos:'35% 30%',alt:'A calico cat walking through sunlit grass',name:'Clementine',coat:'calico',bg:'#f4c6cf',stage:'adult',age:'5 years',sex:'Female',breed:'Calico',tags:['Lap cat','Bossy'],kids:true,dogs:false,fee:75,bio:'Clementine runs the front window and expects a treat from every visitor. She is happiest as an only cat.'},
  {id:'otis',photo:'img/otis.jpg',pos:'50% 35%',alt:'Close-up of a black and white tuxedo cat with a pink nose',name:'Otis',coat:'tuxedo',bg:'#e1d3f0',stage:'senior',age:'11 years',sex:'Male',breed:'Tuxedo',tags:['Calm','Loves warmth'],kids:true,dogs:true,fee:40,bio:'Otis has lived with children, dogs and one very loud parrot. He wants a heated bed and a slow afternoon.'},
  {id:'waffles',photo:'img/waffles.jpg',pos:'50% 40%',alt:'A pale ginger cat with blue-grey eyes among green leaves',name:'Waffles',coat:'orange',bg:'#f7cdb0',stage:'kitten',age:'6 months',sex:'Male',breed:'Orange tabby',tags:['Zoomies','Cuddly'],kids:true,dogs:true,fee:90,bio:'Waffles sprints at 3 am and naps all afternoon. He will do well with a patient older cat or dog.'},
  {id:'marlowe',photo:'img/marlowe.jpg',pos:'50% 78%',alt:'A cream-coloured cat lying on the floor and looking up',name:'Marlowe',coat:'points',bg:'#cfe3d3',stage:'senior',age:'12 years',sex:'Female',breed:'Abyssinian mix',tags:['Talkative','Routine lover'],kids:false,dogs:false,fee:40,bio:'Marlowe narrates her day in a low voice. She likes a sunny window, regular meals and her own chair.'},
  {id:'ash',photo:'img/ash.jpg',pos:'50% 62%',alt:'A grey, fluffy cat standing on a paved path and looking at the camera',name:'Ash',coat:'smoke',bg:'#f7e0a8',stage:'adult',age:'1 year',sex:'Male',breed:'Domestic mediumhair',tags:['Shy','Affectionate'],kids:true,dogs:false,fee:75,bio:'Ash was found under a porch and is still learning that hands are friendly. Patience is rewarded with a very loud purr.'}
];

const SVC=[
  {id:'groom',name:'Grooming',desc:'Bath, blow-dry and coat care, with a nail trim included.',mins:90,price:38,unit:'visit',len:'90 min',icon:'<path d="M6 6l12 12M6 18L18 6"/><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/>'},
  {id:'hotel',name:'Cat hotel',desc:'Private suites with a window perch and daily play. Vaccination record needed.',mins:30,price:26,unit:'night',len:'per night',icon:'<path d="M3 18V7M3 14h18v4M21 18v-4M7 11h4a2 2 0 0 1 2 2v1H7z"/>'},
  {id:'vet',name:'Vet check-in',desc:'A partner vet visits on Thursdays for wellness checks and vaccines.',mins:30,price:45,unit:'visit',len:'30 min',days:[4],daysText:'Thursdays only',icon:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/><path d="M12 9v5M9.500 11.500h5"/>'},
  {id:'chip',name:'Microchipping',desc:'A quick, one-time chip and help with registration.',mins:20,price:30,unit:'visit',len:'20 min',icon:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>'},
  {id:'behave',name:'Behavior chat',desc:'An hour on scratching, litter trouble or 3 am zoomies.',mins:60,price:60,unit:'visit',len:'60 min',days:[3,6],daysText:'Wednesdays and Saturdays',icon:'<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10h6"/>'}
];

const GUIDES=[
  {id:'switch-food',title:"Switching your cat's food without a tummy ache",mins:3,tease:'A 10-day schedule most cats tolerate.',bg:'#f7cdb0',icon:'<path d="M4 12h16a8 8 0 0 1-16 0zM8 8c0-2 2-2 2-4M13 8c0-2 2-2 2-4"/>',rel:{label:'See cat food',cat:'Food'},body:[
    ['p','Cats can be wary of new food, and a sudden change often upsets their stomach. A gradual switch gives their digestion, and their patience, time to adjust.'],
    ['h','The 10-day mix'],
    ['ol',['Days 1 to 3: 25% new food, 75% old food.','Days 4 to 6: half and half.','Days 7 to 9: 75% new food, 25% old food.','Day 10: all new food.']],
    ['p','If your cat gets loose stools or vomits, go back one step and stay there for a few more days. Mix the foods together instead of serving them side by side, so the new taste arrives slowly.'],
    ['c','Call your vet if your cat stops eating for more than a day. Cats that skip meals can become seriously ill quickly.']]},
  {id:'litter',title:'Litter boxes and the plus-one rule',mins:3,tease:'How many boxes, where to put them and how often to scoop.',bg:'#cfe3d3',icon:'<path d="M4 10l2-4h12l2 4v8H4zM4 10h16"/>',rel:{label:'See litter and boxes',cat:'Litter'},body:[
    ['p','A cat that avoids the litter box is usually telling you something. Before blaming behavior, look at the setup.'],
    ['h','The basics'],
    ['ul',['Keep one box per cat, plus one extra. Two cats means three boxes.','Spread boxes around the home instead of lining them up in one corner.','Choose quiet spots with an easy exit, away from food and water.','Pick a box about one and a half times the length of your cat.','Scoop at least once a day, and wash the box with mild soap every week or two.']],
    ['p','Many cats dislike strong scents, so unscented litter is a safe place to start. If your cat suddenly stops using the box, see your vet, because pain and infections can be the cause.']]},
  {id:'scratch',title:'Why the sofa and not the scratching post?',mins:3,tease:'Make the post the better option.',bg:'#f7e0a8',icon:'<path d="M7 4v16M12 4v16M17 4v16"/>',rel:{label:'See posts and trees',cat:'Scratch & climb'},body:[
    ['p','Scratching is normal. It stretches muscles, wears down claws and leaves a scent mark. The goal is to give the habit a better place to happen.'],
    ['h','What makes a post worth using'],
    ['ul',['Tall enough for a full stretch, around 75 cm for most adult cats.','Heavy or fixed in place, so it does not wobble when pulled.','A rough texture such as sisal, in the direction your cat already scratches.','Right beside the furniture they target, or near where they sleep.']],
    ['p','Reward your cat with a treat or play when they use it, and never punish scratching. To protect the sofa for a while, cover the spot with double-sided tape or a throw until the new habit sticks.']]},
  {id:'kitten',title:"Your kitten's first week at home",mins:4,tease:'Keep it small, calm and well supplied.',bg:'#f4c6cf',icon:'<circle cx="12" cy="13" r="6"/><path d="M7 9L6 4l4 3M17 9l1-5-4 3"/>',rel:{label:'See kitten essentials',stage:'kitten'},body:[
    ['p','A new kitten has just left its family and everything it knows. Keep the first days small and calm.'],
    ['h','Set up'],
    ['ul',['Start in one room with a bed, litter box, water, food and a hiding spot.','Show the litter box first, and again after meals and naps.','Feed kitten food in several small meals through the day.','Tape down cables and remove small objects they could swallow.']],
    ['h','The first days'],
    ['ul',['Book a vet check in the first week. Ask about vaccines, parasite control and when to neuter.','Play with a wand or toys and keep hands out of the game, so fingers do not become prey.','Open the door to the rest of the home gradually.']]]},
  {id:'tail',title:"Reading a cat's tail",mins:2,tease:'The loudest part of your cat.',bg:'#cddff2',icon:'<path d="M6 20c0-8 4-8 6-8s4 0 4-4a3 3 0 0 1 6 0"/>',rel:{label:'Toys for pounce practice',cat:'Toys'},body:[
    ['p','Cats talk with their whole body, and the tail is the loudest part.'],
    ['ul',['Held high, maybe with a curl at the tip: a friendly hello.','Low or tucked: nervous or unwell. Give them space.','Puffed up like a bottle brush: scared or startled.','Fast thrashing or sharp flicks: irritated, so stop petting.','A slow sway while staring at something: focused, often before a pounce.']],
    ['p','Read the tail together with the ears and eyes. Flattened ears and wide pupils point to fear, while slow blinks are a sign of trust. You can blink slowly back.']]},
  {id:'senior',title:'Caring for a senior cat',mins:4,tease:'Small changes that keep older cats comfortable.',bg:'#e1d3f0',icon:'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',rel:{label:'See beds and perches',cat:'Beds'},body:[
    ['p','Cats are often counted as seniors from around 11 years old. Many stay playful and healthy for years, but their needs shift.'],
    ['ul',['Plan vet visits about every six months, since changes can be quiet and gradual.','Use a litter box with a low entry, and keep one on each floor.','Add steps or ramps to favorite sofas and windowsills.','Offer soft, warm beds away from drafts.','Watch for changes in weight, appetite, thirst, grooming and litter habits, and mention them to your vet.','Keep play gentle and short.']]]}
];

const SAFETY=[
  ['Lilies (Easter lily, tiger lily, stargazer, daylily)','toxic','Every part is dangerous, even pollen or vase water, and it can cause kidney failure. See a vet straight away.'],
  ['Sago palm','toxic','All parts are highly toxic, especially the seeds.'],
  ['Tulip and daffodil bulbs','toxic','The bulbs are the most harmful part.'],
  ['Chocolate','toxic','Contains theobromine, which cats cannot handle. Dark chocolate is the worst.'],
  ['Onions, garlic and chives','toxic','They damage red blood cells. Cooked food and powders count too.'],
  ['Coffee, tea and energy drinks','toxic','Caffeine is harmful to cats.'],
  ['Alcohol','toxic','Even a small amount can be dangerous.'],
  ['Raw bread dough','toxic','It can swell in the stomach, and the yeast produces alcohol.'],
  ['Aloe vera','toxic','Can cause vomiting and an upset stomach.'],
  ['Pothos and monstera','toxic','Cause mouth irritation, drooling and vomiting.'],
  ['Tea tree and other essential oils','toxic','Many are harmful on skin or when diffused. Tea tree oil is especially risky. Ask your vet before using any.'],
  ['Grapes and raisins','careful','Known to harm dogs. Evidence in cats is limited, so keep them out of reach.'],
  ['Cooked bones','careful','They can splinter or cause choking.'],
  ['Milk','careful','Many adult cats are lactose intolerant, so milk can cause diarrhea. Fresh water is better.'],
  ['Canned tuna for people','careful','A rare treat is fine. As a regular meal it lacks what cats need.'],
  ['Dog food','careful','Not complete for cats, which need nutrients such as taurine. A stolen bite is harmless, but it is not a diet.'],
  ['Citrus peel','careful','The oils can upset the stomach. Most cats dislike the smell anyway.'],
  ['Cooked plain chicken','ok','Fine as an occasional treat. No bones, skin, salt or seasoning.'],
  ['Cat grass (oats or wheat)','ok','Safe to nibble, and many cats enjoy it.'],
  ['Catnip','ok','Safe. Some cats get playful, some mellow and some do not react at all.'],
  ['Spider plant','ok','Listed as non-toxic to cats. Eating a lot can still upset the stomach.'],
  ['Basil','ok','Listed as non-toxic to cats.']
];
const VD={toxic:'Toxic',careful:'Be careful',ok:'Generally okay'};

const REVIEWS=[
  {who:'Priya, with Juno (6)',photo:'img/rev-juno.jpg',alt:'A fluffy grey cat with green eyes',coat:'grey',bg:'#cfe3d3',what:'Five-Level Cat Tree',text:'The tree took ten minutes to build and Juno claimed the top level before I tightened the last bolt. The staff talked me out of the bigger, pricier one, and I was glad they did.'},
  {who:'Tomás, with Pickle (3)',photo:'img/rev-pickle.jpg',alt:'A small ginger cat sitting on a wicker stool',coat:'orange',bg:'#f4c6cf',what:'Grooming',text:'Pickle usually hates the bath. He came home fluffy and only mildly offended. They sent a note about his coat and a photo.'},
  {who:'Hana, with Noodle (9)',photo:'img/rev-noodle.jpg',alt:'A white and grey cat sitting on a stone wall',coat:'calico',bg:'#f7e0a8',what:'Gentle Stomach Dry Food',text:'I moved Noodle onto the new food with the 10-day schedule from the guide. No upsets at all, and the bag is nearly gone.'},
  {who:'Dev, with Olive (2)',photo:'img/rev-olive.jpg',alt:'A black and white cat looking at the camera',coat:'points',bg:'#cddff2',what:'Cat hotel',text:'Olive spent a long weekend in the cat hotel. She had a window perch, and I checked the webcam link far too often.'}
];

const STAFF=[
  {name:'Biscuit',role:'Floor manager',photo:'img/biscuit.jpg',alt:'A fluffy ginger cat sitting on the pavement',coat:'orange',collar:'#e88aa1',bg:'#f7cdb0',text:'Ginger longhair, age 4. Sleeps on the scratching post display for most of the day and accepts treats as wages.'},
  {name:'Bell',role:'Night security',photo:'img/bell.jpg',alt:'A fluffy black cat with amber eyes',coat:'black',collar:'#f3b13c',bg:'#cddff2',text:'Black cat, age 6. Seen in the window after closing. Nobody has ever seen him arrive.'}
];

const WALL=[
  {img:'img/wall-1.jpg',cap:'Pudding, 4. Supervises every delivery.',alt:'A tabby and white cat with wide green eyes, staring into the camera',r:-3},
  {img:'img/wall-2.jpg',cap:'Maple, 7. Has opinions about the new food.',alt:'Close-up of an orange cat with amber eyes',r:2.5},
  {img:'img/wall-3.jpg',cap:'Gus, 12. Retired from the cat tree, not from complaining.',alt:'A grey tabby cat with a stern expression sitting on tarmac',r:-1.5},
  {img:'img/wall-4.jpg',cap:'Pesto, 3. Loves the orange blanket from the beds aisle.',alt:'A tabby cat stretched out on an orange blanket',r:3.5},
  {img:'img/wall-5.jpg',cap:'Mabel, 10. Sun spot inspector.',alt:'A tortoiseshell tabby curled up on a cushion near a window',r:2},
  {img:'img/wall-6.jpg',cap:'Ziggy, 2. Bike mechanic\'s assistant.',alt:'A striped tabby with pale eyes sitting on a chair beside a bicycle',r:-3},
  {img:'img/wall-7.jpg',cap:'Peaches, 6. Gets a new collar every spring.',alt:'A tortoiseshell cat in a blue collar looking to one side',r:1.5},
  {img:'img/wall-8.jpg',cap:'Ember, 5. This is as close as she allows.',alt:'Extreme close-up of a cat\'s eye with a thin vertical pupil',r:-2}
];

const HOURS={0:[11,16],1:null,2:[10,19],3:[10,19],4:[10,19],5:[10,19],6:[9,18]};
const DAYN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const fmtH=h=>{const hh=Math.floor(h),mm=Math.round((h-hh)*60);return (hh%12||12)+(mm?':'+String(mm).padStart(2,'0'):'')+' '+(hh>=12?'pm':'am')};
function shopStatus(now){
  now=now||new Date();const d=now.getDay(),h=now.getHours()+now.getMinutes()/60,t=HOURS[d];
  if(t&&h>=t[0]&&h<t[1])return {open:true,main:'Open now',sub:'Closes at '+fmtH(t[1])};
  if(t&&h<t[0])return {open:false,main:'Closed right now',sub:'Opens today at '+fmtH(t[0])};
  for(let i=1;i<=7;i++){const dd=(d+i)%7;if(HOURS[dd])return {open:false,main:'Closed right now',sub:'Opens '+(i===1?'tomorrow':DAYN[dd])+' at '+fmtH(HOURS[dd][0])}}
  return {open:false,main:'Closed',sub:''};
}

