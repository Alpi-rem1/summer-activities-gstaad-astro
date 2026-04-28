// Canonical data for all 12 summer activities.
// Image URLs point to the Alpi-rem1/gstaad-activity-photos repo on GitHub.
// Filenames containing accented characters use NFD-decomposed URL encoding
// (e → e%CC%81, è → e%CC%80) to match the on-disk filenames on GitHub.

export type Category = 'Hiking' | 'Cycling' | 'Water' | 'Adventure' | 'Culture';

export interface Activity {
  slug: string;
  title: string;
  titleItalicSuffix: string; // part of the title rendered in italic brass in the hero
  category: Category;
  chapter: string; // e.g. "Chapter I · The Long Walk"
  quote: string; // short editorial pull-quote
  duration: string; // e.g. "3 – 7 hours"
  durationShort: string; // e.g. "3–7H" for the card label
  suitableFor: string;
  priceRange: string; // e.g. "390 – 750 CHF"
  priceFrom: number; // lowest price in CHF for structured data
  groupSize: string;
  level: string;
  heroImage: string;
  gallery: string[];
  summary: string; // 1-2 sentences for cards and meta descriptions
  description: string; // long-form page content (from client doc)
  faqs: Array<{ question: string; answer: string }>;
  relatedSlugs: string[]; // 3 related activities
}

const REPO = 'https://raw.githubusercontent.com/Alpi-rem1/gstaad-activity-photos/main/';

export const activities: Activity[] = [
  {
    slug: 'guided-hikes',
    title: 'Guided Hikes',
    titleItalicSuffix: 'Hikes',
    category: 'Hiking',
    chapter: 'Chapter I · The Long Walk',
    quote: 'The slow hours of altitude.',
    duration: '3 – 7 hours',
    durationShort: '3–7H',
    suitableFor: 'All ages and levels — family friendly',
    priceRange: '390 – 750 CHF',
    priceFrom: 390,
    groupSize: 'Up to 8',
    level: 'All',
    heroImage: REPO + '187_print-7791.jpg',
    gallery: [
      REPO + '187_print-7791.jpg',
      REPO + 'NOMADNESS_GST_HIKING-3.jpg',
      REPO + 'jjj.jpg',
      REPO + 'SkiSchoolRougemont_Lac%20Gruye%CC%80re_76.jpg',
      REPO + '0197_GstaadSommer15_print-5000.jpg',
    ],
    summary:
      'Private guided hikes in Gstaad, Rougemont and the Saanenland. Alpine pastures, mountain lakes, forest trails — half-day or full-day routes led by expert local guides.',
    description:
      "What about a stunning hike in Gstaad or the surrounding area? Completely surrounded by the Swiss Alps, Gstaad, Rougemont and all of Saanenland have earned their rightful place as a five-star summer destination. Hundreds of well-maintained trails intertwine the mountain peaks and the valley floors. Our friendly and enthusiastic guides will take you through sprawling alpine pastures, among remote mountain lakes, or through unspoiled forest landscapes. Much of the natural beauty surrounding Gstaad can only be experienced on hiking trails, protected from crowds and busy roadways. Our guides know every inch of our beautiful valley and can adapt the tour to your desires. Hike a relaxing path to some stunning natural wonders, or push the envelope to reach one of the many summits for a bird's-eye view of the Gstaad valley. You can also combine your walk with an arranged picnic on the trail or lunch in a local restaurant. Take a breath of fresh mountain air, stay physically and mentally fit, and make memories of a lifetime on your hiking trip in Gstaad and Rougemont.",
    faqs: [
      {
        question: 'How long are the guided hikes in Gstaad?',
        answer:
          'Our hikes run from 3 to 7 hours. A short half-day is three hours, a standard half-day five hours, and a full day up to seven hours between 9:00 am and 4:30 pm.',
      },
      {
        question: 'Are the hikes family-friendly?',
        answer:
          'Yes. All ages and all levels are welcome. Guides adapt pace, distance and terrain to the group, from gentle valley trails to alpine summits.',
      },
      {
        question: 'Where do the hikes start?',
        answer:
          'Hikes depart from Gstaad, Rougemont and the surrounding Saanenland villages. The exact trailhead is confirmed with you on booking, based on weather and group preference.',
      },
      {
        question: 'What should I bring?',
        answer:
          'Comfortable hiking shoes, a light rain shell, sunglasses, a filled water bottle and a small backpack. Poles are available on request. A picnic or restaurant stop can be arranged in advance.',
      },
      {
        question: 'How much does a guided hike in Gstaad cost?',
        answer:
          'From CHF 390 for a three-hour half-day. CHF 560 for a five-hour half-day. CHF 750 for an unlimited full day between 9:00 am and 4:30 pm.',
      },
    ],
    relatedSlugs: ['via-ferrata', 'mountain-biking', 'cheese-making'],
  },
  {
    slug: 'mountain-biking',
    title: 'Mountain Biking & E-Biking',
    titleItalicSuffix: '& E-Biking',
    category: 'Cycling',
    chapter: 'Chapter II · Two Wheels',
    quote: 'Earned gravity.',
    duration: '3 – 7 hours',
    durationShort: '3–7H',
    suitableFor: 'All ages and levels — family friendly',
    priceRange: '390 – 750 CHF',
    priceFrom: 390,
    groupSize: 'Up to 8',
    level: 'All',
    heroImage: REPO + 'MAblinger_2018_07_17_eEducational_Gstaad_scaled_DSC_1419_LR.jpg',
    gallery: [
      REPO + 'MAblinger_2018_07_17_eEducational_Gstaad_scaled_DSC_1419_LR.jpg',
      REPO + 'Ski%20School%20Rougemont_Pack_Photos_Rando_Ve%CC%81lo-1-11.jpg',
    ],
    summary:
      'Mountain bike and e-bike tours in Gstaad, Rougemont and the Saanenland. Valley rides, single tracks, pump tracks and family-friendly routes with professional guides.',
    description:
      'Explore the many bike paths in Gstaad, Rougemont and the surrounding areas by mountain bike, e-bike, or road bike. The region offers varied terrain and breathtaking views that make every ride memorable. You can enjoy easy rides along paved valley roads or choose slightly more challenging gravel routes for a more active workout. For experienced riders, there are steep single trails as well as fun pump tracks. There really is something for every level. Families and children are also welcome. Cycling is a great experience for kids, and we offer specially designed bike tours adapted to their needs. Our professional mountain bike guides know the local trail network inside out. They share their experience, passion, and enthusiasm to make every tour safe, enjoyable, and memorable. In addition, we can organise day tours all over Switzerland. You can explore new regions with a guide and return comfortably by train or private car, giving you more flexibility to discover the country at your own pace.',
    faqs: [
      {
        question: 'Is mountain biking in Gstaad suitable for beginners?',
        answer:
          'Yes. The Saanenland has gentle valley paths and pump tracks for first-time riders, alongside more technical single trails for experienced mountain bikers.',
      },
      {
        question: 'Do you offer e-bike tours in Gstaad?',
        answer:
          'Yes. E-bikes are available and ideal for mixed-level groups who still want to reach altitude without the full climb.',
      },
      {
        question: 'Can children join a mountain bike tour?',
        answer:
          'Yes. We design dedicated family routes with kid-sized bikes, moderate distances and frequent stops.',
      },
      {
        question: 'Is bike rental included in the price?',
        answer:
          'No — the guiding fee does not include the rental. Bikes can be arranged on request from our partner shops in Rougemont and Gstaad.',
      },
      {
        question: 'What does a full-day guided bike tour cost in Gstaad?',
        answer:
          'Half-day three hours from CHF 390, half-day five hours CHF 560, full day with unlimited time between 9:00 am and 4:30 pm CHF 750. Bike rental is separate.',
      },
    ],
    relatedSlugs: ['race-biking', 'guided-hikes', 'e-atv-quad'],
  },
  {
    slug: 'race-biking',
    title: 'Race Biking',
    titleItalicSuffix: 'Biking',
    category: 'Cycling',
    chapter: 'Chapter II · Two Wheels',
    quote: 'The long climb, rewarded.',
    duration: '3 – 7 hours',
    durationShort: '3–7H',
    suitableFor: '7 years and above — family friendly',
    priceRange: '750 CHF',
    priceFrom: 750,
    groupSize: 'Up to 6',
    level: 'Intermediate to advanced',
    heroImage: REPO + 'DSC08624.jpg',
    gallery: [REPO + 'DSC08624.jpg', REPO + 'DSC09267.jpg', REPO + 'DSC09668.jpg'],
    summary:
      'Guided road cycling in Gstaad and Rougemont. Alpine passes, scenic valleys and coaching from a regional athlete.',
    description:
      'Explore road cycling in Gstaad, Rougemont and the surrounding area with a regional athlete. Gstaad and Rougemont offer you a varied landscape, magnificent mountain roads, passes to cross and beautiful roads with splendid views. Our road bike guide has a wealth of knowledge and experience which she will share with you during a day or several days of coaching.',
    faqs: [
      {
        question: 'What level is the road biking coaching for?',
        answer:
          'From confident intermediate riders to seasoned racers. Sessions are one-on-one or small group, tailored to your goals and fitness.',
      },
      {
        question: 'Which passes do the rides cover?',
        answer:
          'The Saanenland is surrounded by iconic alpine cols. Routes are chosen on the day with you, based on weather, wind and your form.',
      },
      {
        question: 'Is the bike included?',
        answer:
          'No. Bring your own road bike or ask us to arrange a rental through our local partners.',
      },
      {
        question: 'How much does a day of road bike coaching cost?',
        answer: 'CHF 750 for a full day with a regional road-bike athlete.',
      },
    ],
    relatedSlugs: ['mountain-biking', 'guided-hikes', 'via-ferrata'],
  },
  {
    slug: 'via-ferrata',
    title: 'Via Ferrata & Climbing',
    titleItalicSuffix: '& Climbing',
    category: 'Adventure',
    chapter: 'Chapter IV · Rock & Line',
    quote: 'Rock, line, breath.',
    duration: '7 hours',
    durationShort: '7H',
    suitableFor: '7 years and above — family friendly',
    priceRange: '850 CHF',
    priceFrom: 850,
    groupSize: 'Up to 6',
    level: 'All, with certified mountain guide',
    heroImage: REPO + 'main%20image.png',
    gallery: [REPO + 'main%20image.png'],
    summary:
      'Via ferrata and guided climbing in Gstaad and Rougemont with certified mountain guides. Steel cables, suspension bridges, alpine panoramas.',
    description:
      "Experience an unforgettable adventure in the majestic mountain world of Gstaad and Rougemont. Would you like to discover the Swiss Alps from a new perspective? Let an experienced mountain guide lead you through the breathtaking landscape around Gstaad. Whether you're into classic climbing or exploring the impressive Via Ferrata routes, your adventure will be safe, exciting, and unforgettable. Feel the rock beneath your fingers and experience the unique freedom of climbing with a certified mountain guide. Our professionals know the best routes for all skill levels, from beginner to experienced climber. Under the guidance of our local experts, you'll conquer every challenge while enjoying the highest level of safety. For adventurers seeking something extra, the Via Ferrata offers the perfect blend of climbing and hiking. With the support of an experienced guide, you'll scale rocks along secured steel cables, footholds, and suspension bridges. These secured routes allow you to safely reach breathtaking viewpoints and experience the impressive Alpine scenery up close, perfect for families and groups ready for a shared adventure. Our guides are not only experienced experts but also know the region inside and out. They ensure you use the right techniques, stay safe, and enjoy the best viewpoints. Safety, local expertise, and an unforgettable experience are our top priorities.",
    faqs: [
      {
        question: 'Do I need climbing experience for the Via Ferrata?',
        answer:
          'No. Our guides equip you, brief you on the technique and supervise every move. Previous experience is welcome but not required.',
      },
      {
        question: 'What is the minimum age for the Via Ferrata in Gstaad?',
        answer: '7 years old, accompanied by a parent or legal guardian.',
      },
      {
        question: 'Is the equipment provided?',
        answer:
          'Harness, helmet and via-ferrata set are provided by the guide. Please bring sturdy mountain shoes and warm layers.',
      },
      {
        question: 'How much does a day of via ferrata cost?',
        answer: 'CHF 850 for a full day, equipment excluded (equipment is provided by the guide on site).',
      },
    ],
    relatedSlugs: ['guided-hikes', 'archery-axe', 'off-road-jeep'],
  },
  {
    slug: 'kayaking',
    title: 'Kayaking',
    titleItalicSuffix: 'Kayaking',
    category: 'Water',
    chapter: 'Chapter III · Still Waters',
    quote: 'Glide where the water folds.',
    duration: '3 – 5 hours',
    durationShort: '3–5H',
    suitableFor: '4 years and above — family friendly',
    priceRange: '390 – 560 CHF',
    priceFrom: 390,
    groupSize: 'Up to 8',
    level: 'All',
    heroImage: REPO + 'SkiSchoolRougemont_Lac%20Gruye%CC%80re_64.jpg',
    gallery: [
      REPO + 'SkiSchoolRougemont_Lac%20Gruye%CC%80re_74.jpg',
      REPO + 'IMG_2444.jpg',
      REPO + 'SkiSchoolRougemont_Lac%20Gruye%CC%80re_64.jpg',
    ],
    summary:
      'Kayaking on the alpine lakes around Gstaad and Rougemont. Private guided sessions, equipment provided, family-friendly.',
    description:
      "Discover the crystal-clear alpine lakes of Gstaad and Rougemont by kayak. Combining gentle adventure with breathtaking scenery, these activities offer a unique way to experience the mountains from the water. Glide across pristine lakes surrounded by dramatic alpine peaks and enjoy the tranquillity of these unspoiled natural settings. With a variety of beautiful lakes located just a short distance from Gstaad, each destination offers its own character, from calm, mirror-like waters to vibrant ecosystems rich in local flora and fauna. From the water, you will enjoy uninterrupted views of the Swiss Alps rising high above you. Accompanied by our experienced private guides, you can paddle at your own pace. Our team ensures your safety while providing guidance and local insight, creating a seamless and memorable experience on some of the region's most spectacular lakes.",
    faqs: [
      {
        question: 'Which lakes do you kayak on around Gstaad?',
        answer:
          'We run sessions on several alpine lakes within a short drive of Gstaad and Rougemont. The exact lake is chosen with you based on weather and group size.',
      },
      {
        question: 'Is kayaking safe for children?',
        answer:
          'Yes. We welcome children from 4 years old. Life vests are provided and the lakes are calm.',
      },
      {
        question: 'Is kayak rental included?',
        answer:
          'Rental is CHF 40 per kayak on top of the guiding fee. Stand-up paddle (SUP) is available on request.',
      },
      {
        question: 'How much does a kayaking session in Gstaad cost?',
        answer: 'CHF 390 for a half-day, CHF 560 for a full day, plus CHF 40 per kayak for equipment rental.',
      },
    ],
    relatedSlugs: ['raft-building', 'guided-hikes', 'treasure-hunt'],
  },
  {
    slug: 'raft-building',
    title: 'Raft Building',
    titleItalicSuffix: 'Building',
    category: 'Water',
    chapter: 'Chapter III · Still Waters',
    quote: 'Teamwork, made buoyant.',
    duration: '5 hours',
    durationShort: '5H',
    suitableFor: '4 years and above — family friendly',
    priceRange: '560 CHF',
    priceFrom: 560,
    groupSize: 'Up to 12',
    level: 'All',
    heroImage: REPO + 'SkiSchoolRougemont_Lac%20Gruye%CC%80re_66.jpg',
    gallery: [REPO + 'SkiSchoolRougemont_Lac%20Gruye%CC%80re_66.jpg'],
    summary:
      'Build your own raft and launch it across a mountain lake in the Saanenland. Ideal for families, groups of friends and corporate team building.',
    description:
      "Become the captain of your own raft and embark on a truly unique alpine adventure. This activity invites you to design and build a fully functional raft as a team, before setting out together onto the water. Combining creativity, teamwork, and outdoor exploration, it's an experience that is as rewarding as it is fun. With the support of our experienced guides, you will be provided with all the materials needed to construct your raft. Working together, the challenge is simple: build a structure strong enough to float. Once complete, your raft is launched for its first journey across one of our beautiful mountain lakes. Perfect for families, groups of friends, or corporate team-building events, raft building encourages collaboration while immersing you in the stunning natural surroundings of Gstaad and Rougemont. Whether you work as one team or compete in smaller groups, this activity guarantees laughter, connection, and lasting memories.",
    faqs: [
      {
        question: 'Who is raft building suitable for?',
        answer:
          'Families with children from 4 years, groups of friends and corporate team-building events. Two or more small teams can race each other.',
      },
      {
        question: 'Do we need any prior experience?',
        answer:
          'None. The guides provide all materials, all safety equipment, and a step-by-step walkthrough of the build.',
      },
      {
        question: 'What is the cost of a raft building session?',
        answer:
          'CHF 560 for a five-hour session, plus CHF 150 for the equipment package.',
      },
      {
        question: 'What happens if the weather is bad?',
        answer:
          'If conditions are unsafe on the water we reschedule or propose an alternative activity. Safety is never negotiated.',
      },
    ],
    relatedSlugs: ['kayaking', 'treasure-hunt', 'cheese-making'],
  },
  {
    slug: 'e-atv-quad',
    title: 'E-ATV & Quad Tours',
    titleItalicSuffix: '& Quad Tours',
    category: 'Adventure',
    chapter: 'Chapter IV · Rock & Line',
    quote: 'Power, held under discipline.',
    duration: '3 hours',
    durationShort: '3H',
    suitableFor: 'Passengers from 6 years, drivers 18+ — family friendly',
    priceRange: '380 – 560 CHF',
    priceFrom: 380,
    groupSize: 'Up to 6',
    level: 'All',
    heroImage: REPO + 'Ski%20School%20Rougemont_Quad%202025_3.jpg',
    gallery: [
      REPO + 'Ski%20School%20Rougemont_Quad%202025_3.jpg',
      REPO + 'Ski%20School%20Rougemont_Quad%202025_5.jpg',
      REPO + 'Ski%20School%20Rougemont_Quad%202025_6.jpg',
      REPO + 'Ski%20School%20Rougemont_Quad%202025_8.jpg',
    ],
    summary:
      'Electric quad tours starting from the Videmanette station in Rougemont. Alpine villages, panoramic viewpoints, silent off-road in the Saanenland.',
    description:
      "Experience the thrill of driving your own electric quad or share the adventure with a companion as you explore the breathtaking landscapes of Gstaad and Rougemont. Suitable for all levels, our tours take you through traditional alpine villages, along scenic mountain routes, and to panoramic viewpoints with unforgettable views. Thanks to our electric ATVs, the experience is not only exciting but also environmentally friendly, allowing you to enjoy nature without disturbing wildlife or the peaceful surroundings. Enhance your outing by combining it with a picnic, a gentle hike, or a visit to a local cheese dairy, creating a truly personalised alpine experience. Tours start at the Videmanette valley station in Rougemont. A valid driver's license (category B) is required to drive the quad.",
    faqs: [
      {
        question: 'Do I need a licence to drive the electric quad?',
        answer:
          'Yes. A valid national or international category-B driver\u2019s licence is required. Minimum age for drivers is 18. Passengers from 6 years are welcome.',
      },
      {
        question: 'Where do the tours start?',
        answer: 'At the Videmanette valley station in Rougemont.',
      },
      {
        question: 'Are the quads really electric?',
        answer:
          'Yes. Silent, emission-free, and respectful of alpine wildlife — a clear difference from petrol quads.',
      },
      {
        question: 'What is the price for a 3-hour tour?',
        answer:
          'CHF 560 for a single quad (two seats). From CHF 380 per quad when booking two or more quads together. Maximum six participants.',
      },
    ],
    relatedSlugs: ['off-road-jeep', 'on-road-jeep', 'mountain-biking'],
  },
  {
    slug: 'off-road-jeep',
    title: 'Off-Road Jeep Panorama Tour',
    titleItalicSuffix: 'Panorama Tour',
    category: 'Adventure',
    chapter: 'Chapter IV · Rock & Line',
    quote: 'Where the path gives way.',
    duration: '2 hours',
    durationShort: '2H',
    suitableFor: 'All ages — family friendly',
    priceRange: '490 CHF',
    priceFrom: 490,
    groupSize: 'Up to 4 passengers per vehicle',
    level: 'All',
    heroImage: REPO + 'Main%20image.png',
    gallery: [
      REPO + 'Main%20image.png',
      REPO + 'INEOS-Grenadier-Expedition-Rotation7-16.jpg',
      REPO + 'PHOTO-2024-07-10-20-07-52.jpg',
      REPO + 'Rougemont%20Summer%20Activities%20-35-min.jpg',
      REPO + 'Rougemont%20Summer%20Activities%20-37-min.jpg',
      REPO + 'Rougemont%20Summer%20Activities%20-38-min.jpg',
      REPO + 'Rougemont%20Summer%20Activities%20-41-min.jpg',
    ],
    summary:
      'Private off-road jeep tours on quiet alpine trails around Gstaad. Sunrise, sunset, picnic and BBQ options — 4 passengers per vehicle.',
    description:
      'For a more adventurous experience, explore the quiet trails and open alpine landscapes on our off-road panorama tour. Venture onto cool mountain paths and peaceful high-altitude terrain, far from the crowds, where nature and panoramic views take centre stage. This unique experience combines exploration and tranquillity in an unforgettable setting. Sunrise and sunset tours are also available, with optional picnic, BBQ, or breakfast arrangements to elevate your mountain adventure. Tour with a private guide. Family friendly.',
    faqs: [
      {
        question: 'What does off-road mean on this tour?',
        answer:
          'The jeep leaves paved roads for forest tracks and high-altitude pastures, reaching viewpoints and places inaccessible by car.',
      },
      {
        question: 'Can we book a sunrise or sunset tour?',
        answer:
          'Yes. Both sunrise and sunset departures are available, and can be combined with a picnic, BBQ or alpine breakfast.',
      },
      {
        question: 'How many people can join?',
        answer: 'Up to four passengers per vehicle. Families and couples welcome.',
      },
      {
        question: 'How much does the off-road jeep panorama tour cost?',
        answer: 'CHF 490 per vehicle for a 2-hour experience with a private guide.',
      },
    ],
    relatedSlugs: ['on-road-jeep', 'e-atv-quad', 'cheese-making'],
  },
  {
    slug: 'on-road-jeep',
    title: 'On-Road Jeep Panorama Tour',
    titleItalicSuffix: 'Panorama Tour',
    category: 'Adventure',
    chapter: 'Chapter IV · Rock & Line',
    quote: 'The alpine cornice, at your pace.',
    duration: '2 hours',
    durationShort: '2H',
    suitableFor: 'All ages — family friendly',
    priceRange: '490 CHF',
    priceFrom: 490,
    groupSize: 'Up to 4 passengers per vehicle',
    level: 'All',
    heroImage: REPO + '2nd%20image.jpg',
    gallery: [REPO + '2nd%20image.jpg'],
    summary:
      'Scenic on-road jeep tour through the heart of the Saanenland. Picturesque alpine roads, traditional chalets, spectacular mountain views in comfort.',
    description:
      'Discover the beauty of Gstaad and Rougemont on a scenic on-road panorama tour through the heart of the Saanenland. Travel along picturesque alpine roads, pass traditional chalets and rolling meadows, and enjoy spectacular mountain views in comfort. In a comfortable vehicle, every tour is a unique experience. Learn more about the facts, traditions and culture of our region. This experience is perfect for those who wish to explore the region in a relaxed and refined way. Sunrise and sunset tours are available, with optional picnic, BBQ, or breakfast experiences on request, ideal for families, couples, or special occasions. Tour with a private guide. Family friendly.',
    faqs: [
      {
        question: 'What is the difference with the off-road tour?',
        answer:
          'The on-road tour stays on sealed alpine roads, prioritising comfort and wide panoramas. Off-road takes forest tracks and upland pastures.',
      },
      {
        question: 'Can special occasions be arranged?',
        answer:
          'Yes. Sunrise, sunset, picnic, BBQ and alpine breakfast stops are available on request — perfect for anniversaries and private celebrations.',
      },
      {
        question: 'Is the tour suitable for elderly guests?',
        answer:
          'Yes. The vehicle is comfortable, the pace is relaxed, and stops are frequent for photos and short walks.',
      },
      {
        question: 'How much does the on-road panorama tour cost?',
        answer: 'CHF 490 per vehicle for a 2-hour private tour with a guide.',
      },
    ],
    relatedSlugs: ['off-road-jeep', 'cheese-making', 'e-atv-quad'],
  },
  {
    slug: 'cheese-making',
    title: 'Cheese Making & Farm Visit',
    titleItalicSuffix: '& Farm Visit',
    category: 'Culture',
    chapter: 'Chapter V · Table & Craft',
    quote: 'The living larder of Saanen.',
    duration: '3 – 5 hours',
    durationShort: '3–5H',
    suitableFor: 'All ages — family friendly',
    priceRange: '490 – 560 CHF',
    priceFrom: 490,
    groupSize: 'Up to 8',
    level: 'All',
    heroImage: REPO + 'main%20image.JPG',
    gallery: [
      REPO + 'aaa.jpg',
      REPO + 'ea02af31-04a5-4401-9871-3ab41b014a03.JPG',
      REPO + 'image00002.jpeg',
      REPO + 'image00006.jpeg',
      REPO + 'image00007.jpeg',
      REPO + 'image00009.jpeg',
      REPO + 'image00012.jpeg',
      REPO + 'saanengeiss1.jpg',
      REPO + 'main%20image.JPG',
      REPO + 'ttt.jpg',
      REPO + 'Put%20at%20the%20end%201.jpg',
      REPO + 'Put%20at%20the%20end%202.jpg',
      REPO + 'Put%20at%20the%20end%203.jpg',
    ],
    summary:
      'Visit a traditional dairy farm in the Saanenland. Watch authentic Bernese alpine cheese being made on an open fire, the way it has been for a hundred years.',
    description:
      'Visit one of the many traditional dairy farms in Gstaad and Rougemont, where the production of cheese is the same as it was 100 years ago. Learn and witness everything there is to know about the production of alpine cheese in this region, as well as life in the Alps and the distinctive culture of the local people. In this tour you will visit a generational family chalet in the mountains. Cheese is produced from the milk of the animals on the farm on an open fire, a tradition that has been passed down through the generations. Our private guides are from the area of Gstaad and can help explain the entire production process. Choose from a complete experience where you will see the entire process from start to finish, or a condensed tour where you see just the highlights. This authentic summer activity is great for the whole family. The children can experience the animals on the farm while the parents enjoy the stunning mountain views surrounded by pristine nature. Combine this tour with your day hike or mountain biking excursion for the perfect summer adventure. Additionally, we offer cheese tasting tours, where you can sample the different types of alpine cheese produced.',
    faqs: [
      {
        question: 'How is alpine cheese made on the farm?',
        answer:
          'Milk from the farm animals is heated over an open wood fire in a large copper cauldron, curdled, pressed and aged — exactly as it has been done in the Saanenland for a century.',
      },
      {
        question: 'Is the farm visit suitable for children?',
        answer:
          'Yes. Children can meet the animals and watch the process while parents enjoy the alpine views and the tasting.',
      },
      {
        question: 'Can I combine the farm visit with another activity?',
        answer:
          'Yes. The most popular combination is a morning hike followed by a farm visit and a cheese tasting at lunch.',
      },
      {
        question: 'How much does a cheese making tour cost?',
        answer:
          'CHF 490 for the morning tour, CHF 560 for the full day including a hike, plus CHF 30 per person entry fee at the farm.',
      },
    ],
    relatedSlugs: ['guided-hikes', 'on-road-jeep', 'treasure-hunt'],
  },
  {
    slug: 'archery-axe',
    title: 'Archery, Air Rifle & Axe Throwing',
    titleItalicSuffix: '& Axe Throwing',
    category: 'Adventure',
    chapter: 'Chapter IV · Rock & Line',
    quote: 'The art of stillness, learnt in an afternoon.',
    duration: '3 hours',
    durationShort: '3H',
    suitableFor: 'Ages 6 and above — family friendly',
    priceRange: '450 CHF',
    priceFrom: 450,
    groupSize: 'Up to 8',
    level: 'All',
    heroImage: REPO + 'Rougemont%20Summer%20Activities%20-1-min.jpg',
    gallery: [
      REPO + 'Rougemont%20Summer%20Activities%20-4-min.jpg',
      REPO + 'Rougemont%20Summer%20Activities%20-6-min.jpg',
      REPO + 'Rougemont%20Summer%20Activities%20-26-min.jpg',
      REPO + 'Rougemont%20Summer%20Activities%20-30-min.jpg',
      REPO + 'Rougemont%20Summer%20Activities%20-32-min.jpg',
      REPO + 'Rougemont%20Summer%20Activities%20-1-min.jpg',
    ],
    summary:
      'Axe throwing, archery and air rifle precision sessions in Rougemont and Gstaad. Certified instructors, all levels welcome, groups up to 8.',
    description:
      "Feel the rush as you wield an axe, slicing through the air with precision and power. Are you new to the thrill of axe throwing and eager to master the art? Our seasoned instructors are here to guide you through every swing, ensuring you grasp the fundamentals with ease. Whether you're a beginner or looking to refine your technique, our axe throwing lessons are tailored to suit your skill level. Looking for a memorable outing with your loved ones or a group of friends? Embark on an axe throwing adventure with us. Experience the thrill of competition as you challenge your companions, all while surrounded by the rustic charm of our venue in the region of Gstaad. Our expert axe throwing coaches will be on hand to oversee the festivities, leaving you free to revel in the excitement. Whether you're seeking an adrenaline-fuelled activity or a unique bonding experience for your next team event, axe throwing is the answer.",
    faqs: [
      {
        question: 'Is axe throwing safe?',
        answer:
          'Yes. Supervised by certified instructors at all times. Dedicated throwing lanes, strict spacing and mandatory briefing before the first throw.',
      },
      {
        question: 'What is the minimum age?',
        answer: 'Six years and above for archery and air rifle. Axe throwing is introduced with adult supervision.',
      },
      {
        question: 'Is this suitable for a team-building event?',
        answer:
          'Absolutely — small teams rotate between archery, air rifle and axe throwing, with light friendly scoring.',
      },
      {
        question: 'How much does a session cost?',
        answer:
          'CHF 450 for up to 6 people for a 3-hour session. Groups of 6 or more: price on request.',
      },
    ],
    relatedSlugs: ['via-ferrata', 'treasure-hunt', 'off-road-jeep'],
  },
  {
    slug: 'treasure-hunt',
    title: 'Treasure Hunt & Kids Activities',
    titleItalicSuffix: '& Kids Activities',
    category: 'Adventure',
    chapter: 'Chapter IV · Rock & Line',
    quote: 'An afternoon of small wonders.',
    duration: '2 hours',
    durationShort: '2H',
    suitableFor: 'All ages — family friendly',
    priceRange: '450 CHF',
    priceFrom: 450,
    groupSize: 'Up to 4, +20 CHF per additional person',
    level: 'All',
    heroImage: REPO + 'Main%20image.jpg',
    gallery: [
      REPO + 'NOMADNESS_GST_FAMILY-29.jpg',
      REPO + 'NOMADNESS_PLAYGROUND_ZWEISIMMEN-10.jpg',
      REPO + 'Main%20image.jpg',
      REPO + 'IMG_7121.jpg',
    ],
    summary:
      'Treasure hunts and tailored kids adventures in Gstaad and Rougemont. Clue-solving in teams, led to a long-forgotten world of pirates.',
    description:
      "Don't we all dream of finding a great treasure? An old treasure map is the key. In a team, tasks have to be solved and clues have to be interpreted. Only with ingenuity and teamwork will you reach your goal. Whether as an activity for children or adults looking for adventure, we have the right treasure hunt for everyone. We will take you to a long-forgotten world of pirates and treasure hunters.",
    faqs: [
      {
        question: 'Who is the treasure hunt for?',
        answer:
          'Families, groups of friends and any small team who enjoys solving clues outdoors. The difficulty of the puzzles adapts to the age of the players.',
      },
      {
        question: 'How long does the treasure hunt last?',
        answer: 'Two hours on average, including the briefing and the final reveal.',
      },
      {
        question: 'Can we book it for a birthday party?',
        answer:
          'Yes. The treasure hunt is a popular choice for birthdays and private family events.',
      },
      {
        question: 'What does it cost?',
        answer:
          'CHF 450 for up to four people for a two-hour hunt. Additional participants CHF 20 each.',
      },
    ],
    relatedSlugs: ['archery-axe', 'kayaking', 'raft-building'],
  },
];

export const getActivityBySlug = (slug: string): Activity | undefined =>
  activities.find((a) => a.slug === slug);

export const getRelated = (slug: string): Activity[] => {
  const current = getActivityBySlug(slug);
  if (!current) return [];
  return current.relatedSlugs
    .map((s) => getActivityBySlug(s))
    .filter((a): a is Activity => Boolean(a));
};

export const popularActivities = (): Activity[] =>
  ['guided-hikes', 'mountain-biking', 'kayaking', 'e-atv-quad']
    .map((s) => getActivityBySlug(s))
    .filter((a): a is Activity => Boolean(a));
