export interface StoryPage {
  pageNumber: number;
  title: string;
  storyText: string;
  causeAndEffectLesson: string;
  interactiveTitle: string;
  interactiveHint: string;
  imageType: 'cover' | 'workshop' | 'gears' | 'interactive_canvas';
  imageSrc?: string;
  puzzleType:
    | 'gear_connectivity'
    | 'constellation_alignment'
    | 'jammed_diagnostic'
    | 'reverse_flow'
    | 'sail_glider'
    | 'gear_labyrinth'
    | 'meteorite_inspection'
    | 'mechanical_lever'
    | 'celestial_synchronizer'
    | 'golden_watch';
}

export const storyData: StoryPage[] = [
  {
    pageNumber: 1,
    title: "1. The Tinkerer of Oakhaven",
    storyText: "In the cozy, wind-swept valley of Oakhaven, lived a young mechanic named Maeve. While other children collected polished river stones, Maeve collected forgotten washers, vintage brass escapements, and copper springs. She spent her days in a small workshop where clockwork toys marched across wooden shelves. 'Every motion must have a source,' Maeve would murmur, examining a tiny brass rabbit that hopped only when wound by a key. To Maeve, the entire world was a web of friendly connections waiting to be understood.",
    causeAndEffectLesson: "Cause and Effect: Pulling, pushing, or winding something is the 'cause' (input), which creates a corresponding 'effect' (output) like a wheels. Every force has a destination!",
    interactiveTitle: "The Spring & Gear Chain",
    interactiveHint: "Click and drag the crank to spin the main gear. Watch how the mechanical energy transfers to the secondary gears!",
    imageType: 'workshop',
    imageSrc: '/src/assets/images/maeve_workshop_1782019036997.jpg',
    puzzleType: 'gear_connectivity'
  },
  {
    pageNumber: 2,
    title: "2. The Sky on Midsummer Eve",
    storyText: "On Midsummer Eve, Maeve dragged her heavy telescoping lens up to the highest cedar ridge. Looking closely at the constellation of Ursa Major, she gasped. Stars weren't floating balls of hot hydrogen as she had read. They were titanic, glowing filigree gears, tooth-meshed with one another on a deep indigo sapphire canvas! The rotational turn of a massive stellar clockwork at the galaxy's hub was what made the starry heavens wheel majestically through the seasons. Power from the core was flowing outward to light the sky.",
    causeAndEffectLesson: "Cause and Effect: The colossal core gear rotates, which causes the secondary star-gears to rotate, which ultimately causes starlight to kindle. Unbroken connections sustain the light!",
    interactiveTitle: "The Constellation Linker",
    interactiveHint: "Rotate the alignment gears to align the energy sockets. When aligned, the light flows to kindle the star!",
    imageType: 'cover',
    imageSrc: '/src/assets/images/nebula_cover_art_1782019024359.jpg',
    puzzleType: 'constellation_alignment'
  },
  {
    pageNumber: 3,
    title: "3. The Jammed Constellation",
    storyText: "As midnight approached, a screeching metallic *CLANG* reverberated across the cosmos, shaking the cedar needles below Maeve's boots. In the constellation of Orion, a central brass wheel sputtered. Maeve looked through her magnifying viewer and saw a dark shadow jam itself directly between the delicate teeth. Star-gears in that region scraped to a sudden, painful halt. For every action, there must be room to move, and with the gear teeth locked, the entire system's energy found itself bottled up with nowhere to go.",
    causeAndEffectLesson: "Cause and Effect: Introducing an obstruction (cause) halts the rotation (effect) and triggers a backup of mechanical force in the celestial drive.",
    interactiveTitle: "The Jammed Gear Diagnostic",
    interactiveHint: "A small cosmic shard is stuck in the gears. Hover over the debris and click to dislodge it to see energy resume flowing!",
    imageType: 'gears',
    imageSrc: '/src/assets/images/cosmic_gears_1782019051427.jpg',
    puzzleType: 'jammed_diagnostic'
  },
  {
    pageNumber: 4,
    title: "4. When Yesterday Returns",
    storyText: "The moment the gear stopped, a bizarre phenomenon swept through Oakhaven. Clocks in the town square spun backward, water from the town fountain bubbled up into the sky, and shadows retracted into the dawn. Because the forward flow of stellar clockwork had halted, the localized force was pushed in reverse! The townsfolk stood in bewildered shock, buttering bread only for it to un-butter and woodsmoke descending back down their chimneys. Maeve knew she had to act: if the cause is a jammed star, then the effect is backward time itself!",
    causeAndEffectLesson: "Cause and Effect: Halting the forward gear reverses the system pressure (cause), which forces local physical events to resolve backwards (effect). Scale matters!",
    interactiveTitle: "The Reverse Flow Regulator",
    interactiveHint: "Slide from 'Reverse Shift' to 'Forward Synch' to redirect the system pressure and correct the water flow direction!",
    imageType: 'interactive_canvas',
    puzzleType: 'reverse_flow'
  },
  {
    pageNumber: 5,
    title: "5. The Solar-Sail Glider",
    storyText: "Maeve ran to her workshop and assembled her finest invention: the Solar-Sail Glider. This vehicle was a marvel of clean mechanical design. She attached a sail of micro-thin brass foil, linked by pulleys directly to a tail propeller. 'The solar wind pushes the brass sail,' Maeve explained to herself, 'which pulls the cable, which spins the gear, which drives the propeller forward!' She leaped from the cedar cliff, using the power of the celestial breeze to drive her up into the stellar sea.",
    causeAndEffectLesson: "Cause and Effect: The solar wind pushes the sail (cause), which rotates the central gear, resulting in propel thrust (effect). No engine fuel needed, just pristine mechanics!",
    interactiveTitle: "The Solar Sail Thruster",
    interactiveHint: "Drag the Wind Intensity slider. See how increasing the cause (wind) leads to a faster rotation and higher glider altitude!",
    imageType: 'interactive_canvas',
    puzzleType: 'sail_glider'
  },
  {
    pageNumber: 6,
    title: "6. Sailing through Star Dust",
    storyText: "Sailing through the silver-and-gold clockwork nebulae, Maeve navigated around giant rotating pendulum weights and silent, spinning escapement wheels. Every cosmic gear had a job: some kept the moon's gravity balanced, some paced the flight of migratory birds below. A slight tremor in her navigation gears showed that even the smallest stellar dust specks could disrupt her flight path. She carefully calibrated her small steering-rod to counter the pull of cosmic gravity wells, maintaining perfect balance.",
    causeAndEffectLesson: "Cause and Effect: Turning the steering rod changes the gear ratio (cause), which alters the glider's trajectory around floating stardust rocks (effect). Control is balance!",
    interactiveTitle: "The Nebula Maze Steering",
    interactiveHint: "Click the Left or Right adjustments to guide your sail-pod successfully through the celestial floating meteorite rings.",
    imageType: 'interactive_canvas',
    puzzleType: 'gear_labyrinth'
  },
  {
    pageNumber: 7,
    title: "7. The Clockwork Heart of Orion",
    storyText: "After hours of sailing, Maeve approached the great heart of Orion. There it was: a colossal gold-rimmed chronometer-wheel spanning ten thousand miles. Wedged tightly between two massive interlocking teeth was a jagged, dark asteroid, glowing with a cold purple friction. The immense torque from the galactic core was pressing against this rock, generating superheated plasma sparks. The giant machine was trembling under the immense stress, screaming with high-pitched metal-on-rock noise.",
    causeAndEffectLesson: "Cause and Effect: The core gear tries to spin while the asteroid locks it (cause), creating immense friction, heat sparks, and high structural stress (effect).",
    interactiveTitle: "System Stress Analyzer",
    interactiveHint: "Press and hold the 'Measure Stress' button to calculate the mechanical pressure and find the pressure focal points on the gears.",
    imageType: 'interactive_canvas',
    puzzleType: 'meteorite_inspection'
  },
  {
    pageNumber: 8,
    title: "8. The Power of the Lever",
    storyText: "Maeve climbed onto the giant gold gear, pulling a long telescoping titanium crowbar from her flight pack. The rock was far too heavy for her hands alone. 'If I use a lever,' she reasoned, 'and slide the fulcrum as close to the rock as possible, a small simple push on my end will transform into a massive lifting force on the other!' Placing the crowbar over a sturdy gear bolt, she positioned herself on the very edge of the long rod and pushed with all her might.",
    causeAndEffectLesson: "Cause and Effect: Moving the fulcrum closer to the load boosts the mechanical advantage. A small force over a long distance (cause) beats a large weight over a short distance (effect)!",
    interactiveTitle: "The Mechanical Leverage Lever",
    interactiveHint: "Slide the Fulcrum closer to the meteorite block, then click 'Apply Push' to pop the meteorite free using mechanical advantage!",
    imageType: 'interactive_canvas',
    puzzleType: 'mechanical_lever'
  },
  {
    pageNumber: 9,
    title: "9. The Symphony of Synchronization",
    storyText: "With a magnificent, resounding *CRACK*, the asteroid exploded into harmless stardust. The great golden chronometer gave a deep shudder, then began to turn once more. In perfect alignment, the teeth of Orion meshed into Taurus, and Taurus meshed into Pegasus. A glorious golden wave of energy rippled out, sending a clean rhythmic hum whistling through the stars. The celestial lights flared with rich, warm gold and midnight-indigo watercolors, bathing Maeve in a triumphant, cosmic glow.",
    causeAndEffectLesson: "Cause and Effect: Ejecting the obstruction (cause) lets the storage energy release, resuming synchronous cosmic movement and restoring the golden glow of the stars (effect)!",
    interactiveTitle: "The Celestial Synchronization Dial",
    interactiveHint: "Adjust the synchronization frequency dial. When the green waves align with the golden star pattern, rotation resumes smoothly!",
    imageType: 'interactive_canvas',
    puzzleType: 'celestial_synchronizer'
  },
  {
    pageNumber: 10,
    title: "10. The Rhythm of Oakhaven",
    storyText: "Gliding gently back down to Oakhaven, Maeve landed on her favorite cedar ridge. She walked down into the village just as the town square clock chimed the real, forward hour, and smoke ascended cleanly toward the white moon. Water sparkled and rushed down the fountain. In her cozy workshop, Maeve took out her grandfather's brass pocket watch and rewound its spring. 'Every small action,' she smiled, watching the balance wheel dance, 'creates a beautiful ripple in the grand cosmic design.'",
    causeAndEffectLesson: "Cause and Effect: A healthy core drives healthy gears (cause), which returns peaceful, forward-marching time to the lives of everyone in the valley (effect).",
    interactiveTitle: "The Heartbeat Watch Spring",
    interactiveHint: "Repeatedly click the 'Wind Pocketwatch' key to tighten the spring and watch time tick forward. See the full cause-and-effect loop completed!",
    imageType: 'interactive_canvas',
    puzzleType: 'golden_watch'
  }
];
