export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/exhibits", label: "Exhibits" },
  { href: "/collections", label: "Collections" },
  { href: "/events", label: "Events" },
  { href: "/visit", label: "Visit" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const exhibits = [
  {
    id: 1,
    title: "Ancient Civilizations of Mesopotamia",
    category: "permanent",
    description:
      "Journey through the cradle of civilization. Explore cuneiform tablets, ceremonial artifacts, and monumental sculptures from Sumer, Akkad, and Babylon spanning over 5,000 years of human history.",
    image: "https://cdn.prod.website-files.com/665858d6442988bba748fa67/66aa85284ed8e819f8949fdf_image_5cde1093932bdd1d98eb18c64b333116_800.png",
    gallery: "East Wing, Level 1",
    duration: "Permanent Collection",
    badge: "Permanent",
  },
  {
    id: 2,
    title: "Renaissance Masters: Light & Shadow",
    category: "temporary",
    description:
      "A rare gathering of 47 masterworks from the Italian Renaissance, featuring paintings, sculptures, and drawings by Leonardo, Raphael, and Michelangelo on loan from the Vatican Museums.",
    image: "https://cdn.prod.website-files.com/665858d6442988bba748fa67/66aa85284ed8e819f8949fdf_image_5cde1093932bdd1d98eb18c64b333116_800.png",
    gallery: "Grand Hall, Level 2",
    duration: "Through March 15, 2025",
    badge: "Temporary",
  },
  {
    id: 3,
    title: "The Age of Exploration",
    category: "permanent",
    description:
      "Navigate the world of 15th–17th century explorers through navigational instruments, maps, ship models, and personal journals that reveal the ambitions and consequences of global exploration.",
    image: "https://encyclopediavirginia.org/wp-content/uploads/2020/11/9390_605017cc479d242.jpg",
    gallery: "West Wing, Level 1",
    duration: "Permanent Collection",
    badge: "Permanent",
  },
  {
    id: 4,
    title: "Impressionism & The Modern Eye",
    category: "permanent",
    description:
      "Discover how Monet, Degas, Renoir, and their contemporaries revolutionized art by capturing fleeting moments of light and color, forever changing the course of Western painting.",
    image: "https://i.ytimg.com/vi/S8sPuycbs4c/maxresdefault.jpg",
    gallery: "North Gallery, Level 3",
    duration: "Permanent Collection",
    badge: "Permanent",
  },
  {
    id: 5,
    title: "Digital Frontiers: Art in the Age of AI",
    category: "temporary",
    description:
      "A provocative new exhibition exploring the intersection of artificial intelligence and human creativity. Featuring immersive installations, generative art, and interactive digital sculptures.",
    image: "https://m.media-amazon.com/images/I/51DCQSV5NGL._AC_UF894,1000_QL80_.jpg",
    gallery: "Innovation Lab, Level 4",
    duration: "Through June 30, 2025",
    badge: "Temporary",
  },
  {
    id: 6,
    title: "Ancient Egypt: Secrets of the Pharaohs",
    category: "permanent",
    description:
      "Uncover the mysteries of ancient Egypt through mummies, hieroglyphic inscriptions, golden funerary masks, and monumental statuary spanning three millennia of one of history's greatest civilizations.",
    image: "https://news.harvard.edu/wp-content/uploads/2021/07/Horace-Ballard-Jessica-Smolinski.jpg",
    gallery: "South Wing, Level 1",
    duration: "Permanent Collection",
    badge: "Permanent",
  },
];

export const events = [
  {
    id: 1,
    title: "Curator's Evening: Renaissance Masters",
    date: "January 18, 2025",
    time: "6:00 PM – 9:00 PM",
    type: "Special Event",
    description:
      "Join Chief Curator Dr. Elena Marchetti for an exclusive after-hours tour of the Renaissance Masters exhibition, followed by a champagne reception in the Grand Hall.",
    image: "https://assets-cdn.vam.ac.uk/2025/09/23/15/57/54/6367e27e-6296-404c-820d-601dcd5fb4e0/yva-family-workshop-7-14-oct-half-term-2025_320.jpg",
    price: "$85 per person",
    upcoming: true,
  },
  {
    id: 2,
    title: "Family Workshop: Ancient Egypt",
    date: "January 25, 2025",
    time: "10:00 AM – 12:00 PM",
    type: "Family Program",
    description:
      "Children ages 6–12 can create their own hieroglyphic cartouches, craft miniature sarcophagi, and explore the mysteries of mummification in this hands-on family workshop.",
    image: "https://cdn11.bigcommerce.com/s-fiwycap3u/images/stencil/1280x1280/products/64396/279606/WF%252050764%2520DC%252028_main-1__46312.1768505330.jpg?c=1",
    price: "$15 per child",
    upcoming: true,
  },
  {
    id: 3,
    title: "Lecture Series: The Digital Canvas",
    date: "February 5, 2025",
    time: "7:00 PM – 8:30 PM",
    type: "Lecture",
    description:
      "Renowned digital artist and theorist Professor James Okafor explores how machine learning algorithms are reshaping artistic expression and challenging our definitions of creativity.",
    image: "https://thumbs.dreamstime.com/b/teamwork-team-members-circle-10486148.jpg",
    price: "$25 per person",
    upcoming: true,
  },
  {
    id: 4,
    title: "Members' Preview: New Acquisitions",
    date: "February 14, 2025",
    time: "5:00 PM – 8:00 PM",
    type: "Members Only",
    description:
      "Museum members receive an exclusive first look at our latest acquisitions, including a newly authenticated Flemish oil painting and a collection of rare Mesoamerican ceramics.",
    image: "https://cdn.tripster.com/media/product/gallery/original/Downtown_LA_s_Art_Deco_Architecture__Private_Walking_Tour_(97734).jpg",
    price: "Free for Members",
    upcoming: true,
  },
  {
    id: 5,
    title: "Art & Architecture Walking Tour",
    date: "February 22, 2025",
    time: "11:00 AM – 1:00 PM",
    type: "Tour",
    description:
      "Explore the museum's stunning Beaux-Arts architecture alongside its permanent collection with our expert docents, who reveal the stories behind both the building and its treasures.",
    image: "https://www.moca.org/storage/app/uploads/public/670/03d/d34/thumb_13054_1680_0_0_0_auto.jpg",
    price: "$20 per person",
    upcoming: true,
  },
  {
    id: 6,
    title: "Symposium: Art & Climate Change",
    date: "March 8, 2025",
    time: "9:00 AM – 5:00 PM",
    type: "Symposium",
    description:
      "A full-day symposium bringing together artists, scientists, and policymakers to discuss how art can communicate the urgency of climate change and inspire collective action.",
    image: "https://egypt-museum.com/wp-content/uploads/2022/08/Mask-of-King-Amenemope-1.jpg",
    price: "$45 per person",
    upcoming: true,
  },
];

export const collections = [
  {
    id: 1,
    title: "Golden Funerary Mask of Amenhotep",
    period: "1350 BCE",
    origin: "Egypt",
    medium: "Gold, lapis lazuli, carnelian",
    image: "https://egypt-museum.com/wp-content/uploads/2022/08/Mask-of-King-Amenemope-1.jpg",
    category: "Ancient Egypt",
  },
  {
    id: 2,
    title: "Venus of the Adriatic",
    period: "2nd Century CE",
    origin: "Roman Empire",
    medium: "Carrara marble",
    image: "https://c8.alamy.com/comp/B42J11/venus-mussel-venus-spec-piran-adriatic-sea-slovenia-B42J11.jpg",
    category: "Classical Antiquity",
  },
  {
    id: 3,
    title: "Water Lilies at Dusk",
    period: "1906",
    origin: "France",
    medium: "Oil on canvas",
    image: "https://prairiegardentrust.org/wp-content/uploads/2020/01/Water-Lily-Reflections_4022.jpg",
    category: "Impressionism",
  },
  {
    id: 4,
    title: "Cuneiform Administrative Tablet",
    period: "2100 BCE",
    origin: "Ur, Mesopotamia",
    medium: "Fired clay",
    image: "https://images.metmuseum.org/CRDImages/an/original/DP293245.jpg",
    category: "Ancient Near East",
  },
  {
    id: 5,
    title: "Portrait of a Venetian Nobleman",
    period: "c. 1510",
    origin: "Venice, Italy",
    medium: "Oil on panel",
    image: "https://api.nga.gov/iiif/f10d1973-e827-4a48-b792-5bf76a77ae9d/full/!800,800/0/default.jpg",
    category: "Renaissance",
  },
  {
    id: 6,
    title: "Celestial Globe",
    period: "1693",
    origin: "Amsterdam, Netherlands",
    medium: "Engraved copper, brass, mahogany",
    image: "https://replogleglobes.com/app/uploads/2018/11/Wonder-Globe-42808-education-constellation.jpg",
    category: "Age of Exploration",
  },
  {
    id: 7,
    title: "Jade Burial Suit",
    period: "206 BCE – 220 CE",
    origin: "Han Dynasty, China",
    medium: "Jade plaques, gold wire",
    image: "https://i.natgeofe.com/n/dd1ee32d-82b0-404d-b2d4-da6d2cbe6f82/tomb7.jpg",
    category: "Ancient Asia",
  },
  {
    id: 8,
    title: "The Harvesters",
    period: "1565",
    origin: "Flanders",
    medium: "Oil on wood panel",
    image: "/images/bruegel-harvesters-flemish-painting.jpg",
    category: "Northern Renaissance",
  },
];

export const staff = [
  {
    id: 1,
    name: "Dr. Eleanor Whitfield",
    title: "Museum Director",
    bio: "With over 25 years in cultural heritage management, Dr. Whitfield has led the museum's transformation into a world-class institution, overseeing major acquisitions and international partnerships.",
    image: "/images/museum-director-portrait-woman.jpg",
    specialty: "Cultural Heritage & Museum Studies",
  },
  {
    id: 2,
    name: "Dr. Marcus Chen",
    title: "Chief Curator, Ancient Civilizations",
    bio: "Dr. Chen holds a doctorate from Oxford and has conducted fieldwork across Egypt, Iraq, and China. He has authored six books on ancient material culture and curated over 30 major exhibitions.",
    image: "/images/curator-ancient-civilizations-man.jpg",
    specialty: "Ancient Near East & Egypt",
  },
  {
    id: 3,
    name: "Dr. Sofia Reyes",
    title: "Curator of European Art",
    bio: "A specialist in Renaissance and Baroque painting, Dr. Reyes joined the museum from the Prado in Madrid. She is the driving force behind our acclaimed Renaissance Masters exhibition.",
    image: "/images/curator-european-art-woman.jpg",
    specialty: "Renaissance & Baroque Painting",
  },
  {
    id: 4,
    name: "James Okafor",
    title: "Curator of Contemporary & Digital Art",
    bio: "A pioneer in digital curation, James bridges the gap between traditional art history and emerging technologies. He founded the museum's Innovation Lab and Digital Frontiers program.",
    image: "/images/curator-digital-art-man.jpg",
    specialty: "Contemporary & Digital Art",
  },
];

export const admissionPrices = [
  { category: "Adults", price: "$22" },
  { category: "Seniors (65+)", price: "$18" },
  { category: "Students (with ID)", price: "$14" },
  { category: "Children (6–17)", price: "$10" },
  { category: "Children under 6", price: "Free" },
  { category: "Museum Members", price: "Free" },
];

export const hours = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday – Thursday", time: "10:00 AM – 5:00 PM" },
  { day: "Friday", time: "10:00 AM – 9:00 PM" },
  { day: "Saturday", time: "9:00 AM – 6:00 PM" },
  { day: "Sunday", time: "11:00 AM – 5:00 PM" },
];
