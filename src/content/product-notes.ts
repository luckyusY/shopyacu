/**
 * Words for products that have none of their own yet, by product address.
 * They say only what the photos and the boxes show. As soon as the owner
 * writes a description in the admin, that one is used instead.
 */
export type ProductNote = {
  /** Used only while the product is still called "Product 14" or similar. */
  name?: string;
  text: string;
  points: string[];
};

export const productNotes: Record<string, ProductNote> = {
  "multi-function-chopping-vegetable-cutter": {
    text: "Put half an onion on the grid, close the lid, and it falls into the box in small, even cubes. The same set also slices, grates and peels, so one tool does the work of four.",
    points: [
      "Two grids, for small and for bigger cubes",
      "Extra blades for slices and thin strips",
      "A peeler, a draining basket and a hand guard are in the set",
      "The photos show green and pink. Ask which one we have today",
      "The blades are sharp. Use the hand guard, and keep the set away from children",
    ],
  },
  "toilet-paper-basket-holder": {
    text: "A tall, narrow basket with a lid for your spare toilet paper. It stands in the small space next to the toilet or the sink, keeps dust and splashes off the rolls, and you can put things on top.",
    points: [
      "Cloth that water runs off, with a bamboo frame",
      "Handles at the sides to carry it",
      "Good for towels or toys too",
      "The photos show black, cream, grey and white. Ask which one we have today",
    ],
  },
  "double-pole-telescopic-clothes-rack": {
    text: "A clothes rail with two bars, so shirts, dresses and coats hang in one place. You set the height you need and roll it where you want it.",
    points: [
      "Two bars that pull out to get longer",
      "The height changes",
      "Four wheels",
      "Low bars for shoes, bags or a box",
      "Hang the heavy coats in the middle, so that it stands steady",
    ],
  },
  "mini-steppers": {
    text: "Climb the stairs without leaving your room. You stand on the two pedals and press them down one after the other, while you watch a film or wait for the rain to stop.",
    points: [
      "Small screen between the pedals",
      "Rough pedals, so that your shoes don't slip",
      "One photo shows bands for the arms. Ask if today's model has them",
      "First time? Start with five minutes, next to a wall you can hold",
    ],
  },
  "4pcs-washing-machine-feet-pad": {
    text: "Four pads for under your washing machine. They hold the floor and soften the shaking, so the machine moves less and makes less noise when it spins.",
    points: [
      "4 pads, one for each leg",
      "They also go under a fridge",
      "The machine stands a little higher, so you can dry the floor under it",
      "Make the machine level first. Pads can't fix a machine that stands crooked",
    ],
  },
  "multifunctional-movable-base-stand": {
    text: "A strong frame that stands under a washing machine or a fridge. It has wheels to pull the machine out when you clean, and feet that keep it in its place the rest of the time.",
    points: [
      "The size changes: four corners, joined by metal bars",
      "Keeps the machine above a wet floor",
      "Measure the width and the depth of your machine and send them to us. We tell you if it fits",
      "Lift the machine onto it with two people",
    ],
  },
  "clothes-drying-rack": {
    text: "Dry a whole wash in one corner of the house. Three levels of bars take towels, sheets and shirts, and the arms at the top take clothes on hangers.",
    points: [
      "Wheels, so you can roll it out of the rain",
      "Low bars for shoes",
      "Stands by itself, nothing to fix to the wall",
      "Open a window while it dries. Moving air does half the work",
    ],
  },
  "resistance-band-exercise-straps-set-of-5-home-gym-yoga-fitness-accessories-heavy-duty-elastic-s": {
    text: "Five rubber loops for training at home. Put one around your legs for squats, or pull one between your hands for your arms and shoulders. They weigh almost nothing, so they travel with you.",
    points: [
      "Five colours, five strengths, from very light to very strong",
      "Start with the lightest, and change when it gets easy",
      "Made of latex. Don't use them if you are allergic to it",
      "Look for small tears before you pull hard",
    ],
  },
  "rain-coat-available": {
    text: "A long raincoat with a hood, for the walk to the bus, the market or a moto ride in the rain. It closes at the front and covers you past the knees.",
    points: [
      "The photos show green, blue and dark grey. Ask which one we have today",
      "Tell us your height and we help you with the size",
      "Hang it up to dry before you fold it, and it will last longer",
    ],
  },
  "shower-caddy-5-pack-adhesive-shower-organizer-bathroom-shelves": {
    text: "Five black metal baskets that take the shampoo, soap and sponges off the floor. They stick to the wall with pads, so nobody has to drill the tiles.",
    points: [
      "3 shelves of about 30 to 32 cm, 1 soap holder and 1 holder for toothbrushes or tubes",
      "Hooks for sponges, brushes and razors",
      "Good in the kitchen too, for spices and oil",
      "The pads need a clean, dry and smooth wall. Rough paint won't hold them",
    ],
  },
  "adjustable-laptop-bed-table": {
    text: "A small table for the bed, the sofa or the floor. Work on your laptop, eat breakfast in bed or let a child do homework. When you are done, the legs fold flat.",
    points: [
      "Table top of about 60 × 40 cm",
      "A place for your cup and a slot for a phone or tablet",
      "A handle in the table top to carry it",
      "Rubber on the legs, so that it doesn't slide",
    ],
  },
  "gushyushya-amazi": {
    text: "Gushyushya amazi means heating water, and that is what it does: cold water goes in, warm water comes out of the shower. There is no tank to wait for.",
    points: [
      "SHARB RYK-002, with the shower head, hose and tap in the photo",
      "Plus and minus buttons for the temperature, and a screen that shows it",
      "The box says it protects itself against too much heat",
      "It needs a strong socket with an earth wire. Let an electrician check yours and connect it",
    ],
  },
  "3-nozzle-electric-air-pumps": {
    text: "Fills an air mattress, a swimming ring or a children's pool, so that nobody has to blow. Plug it in, choose the nozzle that fits and switch it on.",
    points: [
      "3 nozzles, for small and large valves",
      "Works on a wall socket",
      "Not for car or bicycle tyres. They need a stronger pump",
    ],
  },
  "product-14": {
    name: "Garden Hose Spray Gun",
    text: "One gun, many kinds of rain. Turn the head from a soft shower for young plants to a thin, strong jet for dirty wheels.",
    points: [
      "Sprays in the photo: shower, fan, thin jet, strong jet, many points and full flow",
      "A handle to press, and soft rubber to hold",
      "Tell us the size of your garden hose first",
    ],
  },
  "furniture-mover-price": {
    text: "Two metal bars with rollers for under a heavy machine. Put the washing machine or the fridge on them once, and after that you can roll it out to clean behind it.",
    points: [
      "Each bar opens from about 50 to 75 cm",
      "Black pads on top, so that the machine stays where it is",
      "The photos show silver and black. Ask which one we have today",
      "Measure the depth of your machine before you order",
    ],
  },
  "stainless-steel-shoes-rack": {
    text: "Five levels for the shoes that now lie at the door. Air goes through the bars, so wet shoes dry, and the dust falls to the floor where you can sweep it.",
    points: [
      "Two pairs on each level in the photo, so about ten pairs",
      "Stainless steel. Wipe it with a cloth",
      "Use the top for a bag, a plant or the keys",
    ],
  },
  "multifunction-8-in-1-blender": {
    text: "One motor and three jars. The big one makes juice, smoothies and soup for the family, the second one chops, and the small one grinds coffee, groundnuts or spices.",
    points: [
      "Bardefu BF-5042, with a big jar of 3 litres",
      "A knob for the speed and buttons at the front",
      "Cut hard fruit into pieces first, and never run it empty",
      "Let hot soup cool down before you blend it",
    ],
  },
  "garden-hose-water-spray-gun-8-mode": {
    text: "For the garden, the car and the dusty terrace. Turn the head and choose between eight sprays, from soft rain for flowers to a hard jet for mud.",
    points: [
      "8 sprays in one gun",
      "Press the handle and the water runs. Let go and it stops, so you waste less",
      "Goes on a garden hose. Tell us the size of yours",
    ],
  },
  "silver-crest-air-fryer-2400-watts": {
    text: "Chips, chicken, fish and sambusa with little or no oil. Hot air goes all around the food, so it gets crisp on every side, and you can watch it through the window in the drawer.",
    points: [
      "8 ready programmes: chips, sweet potato, fish, cake, shrimp, chicken wings, meat and nuts",
      "From 80 to 200 °C, on a touch screen",
      "Extra large basket",
      "Plug it straight into the wall, not into an extension cable",
    ],
  },
  "toilet-rack": {
    text: "Three shelves above the toilet, where you had only an empty wall. Towels, paper, soap and washing powder get a place of their own.",
    points: [
      "Stands on the floor, around the toilet",
      "Hooks and a toilet roll holder at the side",
      "Measure the width of your toilet and send it to us before you order",
    ],
  },
  "corner-shower-caddy": {
    text: "The corner is the one place in the shower that nobody uses. These shelves fit right into it and hold the big bottles, and the small holders take the soap.",
    points: [
      "Black metal that sticks to the wall without drilling",
      "Hooks for sponges and razors",
      "The photos show two corner shelves with up to three small holders. Ask how many pieces today's set has",
      "Clean and dry the wall first, so that the pads hold",
    ],
  },
  "double-pole-telescopic": {
    text: "A wardrobe without the walls. Two long bars on four wheels give a student room, a guest room or a small shop a place for clothes, without buying a cupboard.",
    points: [
      "Both bars pull out to get longer",
      "The poles go up and down",
      "Room under the clothes for boxes and bags",
      "Silver poles with black joints",
    ],
  },
  "abdominal-wheels": {
    text: "Kneel down, hold the handles, roll forward and come back. It looks easy. Tomorrow your stomach, arms and back will tell you that it wasn't.",
    points: [
      "Two wheels side by side, steadier than one",
      "Soft handles that don't slip in wet hands",
      "A soft ring around the wheels, for less noise on the floor",
      "Comes apart, so it is easy to carry",
      "Put a towel under your knees, and begin with short rolls",
    ],
  },
  "furniture-mover": {
    text: "Move the wardrobe or the sofa without carrying it. Lift one corner with the bar, push a small plate with wheels under it, do the same at the other corners, and roll.",
    points: [
      "1 lifting bar and 4 plates with wheels",
      "Made so that it doesn't scratch the floor",
      "Empty the wardrobe first. It is safer, and much lighter",
      "Work with two people, and keep fingers and feet away from the edge",
    ],
  },
  "plastic-storage-rack": {
    text: "Four shelves on wheels that fit where a cupboard doesn't: next to the fridge, beside the bed or in the bathroom.",
    points: [
      "Open pattern in the shelves, so water runs through and things dry",
      "Handles on top and wheels below, so you can pull it out",
      "Light plastic. Put the heaviest things at the bottom",
    ],
  },
  "4pcs-washing-machine-support-mat-anti-vibration-leg-stopper-foot-pad-feet-pads-18k": {
    text: "Does your washing machine walk across the room when it spins? These four pads go under its feet, hold the floor and take away part of the shaking.",
    points: [
      "Set of 4",
      "Also for a sofa that slides",
      "No tools. One person lifts a corner, the other pushes the pad under it",
      "Send us the width of your machine's feet and we tell you if they fit",
    ],
  },
  "multifunction-bathroom-suction-holder-set-of-3": {
    text: "Three small shelves for the things that always fall over: shampoo, cream and toothpaste. They hold on to the wall by suction, so the tiles stay whole.",
    points: [
      "3 pieces in the set",
      "Openings in the sides, so that water runs out",
      "The photo shows blue, green and pink. Ask which colours we have today",
      "They hold best on smooth, clean and dry tiles",
    ],
  },
  "smart-body-weight-composition-analyzer": {
    text: "A glass scale with big, bright numbers. Use it alone to see your weight, or connect it to an app on your phone and follow the numbers from week to week.",
    points: [
      "Up to 180 kg, in steps of 50 grams",
      "Put it on a hard, flat floor and stand on it barefoot",
      "What the app says about fat and water is an estimate, not a medical test",
    ],
  },
  "phone-case-waterproof": {
    text: "A clear pouch that keeps your phone dry at the pool, at the lake or on a moto in the rain. The screen still works through it, and you can take photos.",
    points: [
      "Closes with two clips and hangs around your neck",
      "Test it first: put dry paper in it, close it and hold it under water for five minutes",
      "Tell us which phone you have, and we check that it fits",
    ],
  },
  "portable-multi-function-laptop": {
    text: "A small table for your laptop (the laptop is not included). Put it on the bed, the sofa or the floor, and give your legs and your back a rest.",
    points: [
      "A slot that holds a tablet or phone, and a place for your cup",
      "Rubber on the legs, so that it stays in its place",
      "A curve on your side, so that you sit close",
      "The photos show black, wood, blue, pink, green and cream. Ask which one we have today",
    ],
  },
  "roller-sunshade": {
    text: "A dark screen for the car. Pull it over the windscreen or a side window when you park in the sun, and the seats and the steering wheel stay cooler.",
    points: [
      "Holds on to the glass with suction cups",
      "Rolls up thin when you don't need it",
      "Take it off the windscreen before you drive",
      "Measure your window and send us the size first",
    ],
  },
  "rain-coat": {
    text: "A light raincoat with a hood, in colours that drivers can see. It is thin enough to fold and keep in your bag, for the rain that comes just when you leave work.",
    points: [
      "The photo shows white, pink, yellow, green, blue and purple. Ask which one we have today",
      "Buttons at the front, and long sleeves",
      "Hang it up to dry before you fold it",
    ],
  },
};
