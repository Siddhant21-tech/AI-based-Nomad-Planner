// ── Demo Data for Digital Nomad Planner ──────────────────

export const cities = [
  {
    id: 1,
    name: "Bali, Indonesia",
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=250&fit=crop",
    budget: "₹35,000/mo",
    budgetNum: 35000,
    wifi: 8.2,
    safety: 7.5,
    fun: 9.2,
    cost: 8.5,
    nomadScore: 8.9,
    internet: { speed: "25 Mbps avg", reliability: 82, coverage: "Good in South Bali" },
    tags: ["Beach", "Culture", "Affordable"],
    description: "Tropical paradise with a thriving digital nomad community, affordable living, and world-class surf.",
    bestMonths: "Apr–Oct",
    famousPlaces: [
      { name: "Uluwatu Temple", type: "Heritage", description: "Ancient sea temple perched on a 70m cliff with stunning sunset views." },
      { name: "Tegallalang Rice Terraces", type: "Nature", description: "Iconic cascading rice paddies offering breathtaking green landscapes." },
      { name: "Sacred Monkey Forest", type: "Nature", description: "Sanctuary with 700+ monkeys among ancient temple ruins and giant trees." },
      { name: "Mount Batur", type: "Adventure", description: "Active volcano with sunrise treks offering panoramic caldera views." },
      { name: "Seminyak Beach", type: "Beach", description: "Trendy beach with upscale resorts, beach clubs, and vibrant nightlife." }
    ],
    coWorkingSpaces: [
      { name: "Dojo Bali", rating: 4.7, price: "₹800/day", wifi: "50 Mbps" },
      { name: "Outpost Canggu", rating: 4.8, price: "₹1,000/day", wifi: "80 Mbps" },
      { name: "Hubud", rating: 4.5, price: "₹600/day", wifi: "40 Mbps" }
    ],
    stays: [
      { name: "Canggu Surf Hostel", type: "Hostel", price: "₹500/night", rating: 4.3 },
      { name: "Villa Serene", type: "Villa", price: "₹2,000/night", rating: 4.8 },
      { name: "Nomad Studio Apt", type: "Apartment", price: "₹1,200/night", rating: 4.5 }
    ]
  },
  {
    id: 2,
    name: "Goa, India",
    country: "India",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=250&fit=crop",
    budget: "₹25,000/mo",
    budgetNum: 25000,
    wifi: 7.0,
    safety: 7.8,
    fun: 8.5,
    cost: 9.0,
    nomadScore: 8.1,
    internet: { speed: "20 Mbps avg", reliability: 75, coverage: "Good in North & South Goa" },
    tags: ["Beach", "Nightlife", "Budget"],
    description: "India's beach capital with Portuguese heritage, vibrant nightlife, and ultra-affordable living.",
    bestMonths: "Oct–Mar",
    famousPlaces: [
      { name: "Basilica of Bom Jesus", type: "Heritage", description: "UNESCO World Heritage Site housing the remains of St. Francis Xavier." },
      { name: "Dudhsagar Falls", type: "Nature", description: "Four-tiered 310m waterfall resembling a sea of milk, surrounded by lush forest." },
      { name: "Fort Aguada", type: "Heritage", description: "Well-preserved 17th-century Portuguese fort with a lighthouse and sea views." },
      { name: "Anjuna Flea Market", type: "Culture", description: "Iconic Wednesday market with crafts, clothes, spices, and live music." },
      { name: "Palolem Beach", type: "Beach", description: "Crescent-shaped beach with calm waters, perfect for kayaking and dolphin spotting." }
    ],
    coWorkingSpaces: [
      { name: "Clay Coworks", rating: 4.6, price: "₹400/day", wifi: "30 Mbps" },
      { name: "Workbay Goa", rating: 4.4, price: "₹350/day", wifi: "25 Mbps" }
    ],
    stays: [
      { name: "Backpacker Panda", type: "Hostel", price: "₹300/night", rating: 4.2 },
      { name: "Beach Shack Villa", type: "Villa", price: "₹1,500/night", rating: 4.6 }
    ]
  },
  {
    id: 3,
    name: "Chiang Mai, Thailand",
    country: "Thailand",
    image: "https://images.unsplash.com/photo-1598935898639-81586f7d2129?w=400&h=250&fit=crop",
    budget: "₹30,000/mo",
    budgetNum: 30000,
    wifi: 9.0,
    safety: 8.5,
    fun: 8.0,
    cost: 8.8,
    nomadScore: 9.1,
    internet: { speed: "45 Mbps avg", reliability: 92, coverage: "Excellent citywide" },
    tags: ["Mountains", "Culture", "Best WiFi"],
    description: "The #1 digital nomad city in the world — incredible food, fast internet, temples, and low cost of living.",
    bestMonths: "Nov–Feb",
    famousPlaces: [
      { name: "Doi Suthep Temple", type: "Heritage", description: "Sacred temple atop a mountain with golden chedi and panoramic city views." },
      { name: "Old City Temples", type: "Heritage", description: "Over 30 ancient Buddhist temples within the moated old city walls." },
      { name: "Elephant Nature Park", type: "Nature", description: "Ethical elephant rescue sanctuary offering close encounters and volunteer programs." },
      { name: "Night Bazaar", type: "Culture", description: "Sprawling night market with handicrafts, street food, and live entertainment." },
      { name: "Doi Inthanon", type: "Nature", description: "Thailand's highest peak with misty trails, waterfalls, and twin pagodas." }
    ],
    coWorkingSpaces: [
      { name: "Punspace", rating: 4.9, price: "₹500/day", wifi: "100 Mbps" },
      { name: "CAMP (Maya Mall)", rating: 4.5, price: "Free", wifi: "30 Mbps" },
      { name: "Hub53", rating: 4.7, price: "₹450/day", wifi: "80 Mbps" }
    ],
    stays: [
      { name: "Stamps Hostel", type: "Hostel", price: "₹350/night", rating: 4.4 },
      { name: "Nimman Condo", type: "Apartment", price: "₹900/night", rating: 4.7 }
    ]
  },
  {
    id: 4,
    name: "Lisbon, Portugal",
    country: "Portugal",
    image: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=400&h=250&fit=crop",
    budget: "₹70,000/mo",
    budgetNum: 70000,
    wifi: 8.8,
    safety: 9.0,
    fun: 8.7,
    cost: 6.5,
    nomadScore: 8.5,
    internet: { speed: "60 Mbps avg", reliability: 95, coverage: "Excellent everywhere" },
    tags: ["Europe", "Safe", "Culture"],
    description: "Europe's digital nomad hotspot — sunny weather, stunning architecture, rich history, and great cafes.",
    bestMonths: "Mar–Oct",
    famousPlaces: [
      { name: "Belém Tower", type: "Heritage", description: "Iconic 16th-century fortified tower on the Tagus River, a UNESCO World Heritage Site." },
      { name: "Jerónimos Monastery", type: "Heritage", description: "Masterpiece of Manueline architecture housing the tomb of Vasco da Gama." },
      { name: "Alfama District", type: "Culture", description: "Oldest neighborhood with cobblestone streets, fado music, and stunning viewpoints." },
      { name: "Sintra Palaces", type: "Heritage", description: "Fairytale town with colorful palaces and castles nestled in misty mountains, 30 min from Lisbon." },
      { name: "Time Out Market", type: "Food", description: "Gourmet food hall with Lisbon's best chefs under one roof." }
    ],
    coWorkingSpaces: [
      { name: "Second Home", rating: 4.8, price: "₹1,500/day", wifi: "100 Mbps" },
      { name: "Outsite Lisbon", rating: 4.6, price: "₹1,200/day", wifi: "80 Mbps" }
    ],
    stays: [
      { name: "Yes! Lisbon Hostel", type: "Hostel", price: "₹1,200/night", rating: 4.5 },
      { name: "Alfama Studio", type: "Apartment", price: "₹3,500/night", rating: 4.7 }
    ]
  },
  {
    id: 5,
    name: "Medellín, Colombia",
    country: "Colombia",
    image: "https://images.unsplash.com/photo-1568632234157-ce7aecd03d0d?w=400&h=250&fit=crop",
    budget: "₹40,000/mo",
    budgetNum: 40000,
    wifi: 8.0,
    safety: 6.8,
    fun: 8.8,
    cost: 8.2,
    nomadScore: 8.3,
    internet: { speed: "35 Mbps avg", reliability: 85, coverage: "Good in El Poblado & Laureles" },
    tags: ["City", "Spring Weather", "Nightlife"],
    description: "City of eternal spring with perfect weather year-round, vibrant culture, and growing nomad scene.",
    bestMonths: "Dec–Mar",
    famousPlaces: [
      { name: "Comuna 13", type: "Culture", description: "Once-dangerous neighborhood transformed into colorful street art capital with outdoor escalators." },
      { name: "Plaza Botero", type: "Culture", description: "Open-air gallery with 23 large bronze sculptures by artist Fernando Botero." },
      { name: "Guatapé & El Peñol", type: "Nature", description: "Colorful town and a massive 200m rock with 740 steps and breathtaking lake views." },
      { name: "Jardín Botánico", type: "Nature", description: "Lush botanical garden with butterfly house and orchid exhibition in the heart of the city." },
      { name: "Parque Arví", type: "Nature", description: "Nature reserve accessible by cable car with hiking trails and ecological farms." }
    ],
    coWorkingSpaces: [
      { name: "Selina Medellín", rating: 4.5, price: "₹600/day", wifi: "50 Mbps" },
      { name: "Tinkko", rating: 4.7, price: "₹700/day", wifi: "60 Mbps" }
    ],
    stays: [
      { name: "Los Patios Hostel", type: "Hostel", price: "₹450/night", rating: 4.4 },
      { name: "El Poblado Apt", type: "Apartment", price: "₹1,800/night", rating: 4.6 }
    ]
  },
  {
    id: 6,
    name: "Phuket, Thailand",
    country: "Thailand",
    image: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=400&h=250&fit=crop",
    budget: "₹38,000/mo",
    budgetNum: 38000,
    wifi: 7.5,
    safety: 8.0,
    fun: 9.0,
    cost: 7.8,
    nomadScore: 8.0,
    internet: { speed: "30 Mbps avg", reliability: 80, coverage: "Good in Patong & Old Town" },
    tags: ["Beach", "Island", "Adventure"],
    description: "Tropical island paradise with stunning beaches, Thai cuisine, island hopping, and a lively atmosphere.",
    bestMonths: "Nov–Apr",
    famousPlaces: [
      { name: "Phi Phi Islands", type: "Beach", description: "Stunning archipelago with crystal-clear waters, snorkeling, and the famous Maya Bay." },
      { name: "Big Buddha", type: "Heritage", description: "45-meter white marble Buddha statue on Nakkerd Hill with 360° views of the island." },
      { name: "Old Phuket Town", type: "Culture", description: "Charming Sino-Portuguese architecture, street art, trendy cafes, and Sunday walking markets." },
      { name: "Phang Nga Bay", type: "Nature", description: "Emerald-green bay with towering limestone karsts and James Bond Island." },
      { name: "Kata Beach", type: "Beach", description: "Beautiful beach with great surf, family-friendly atmosphere, and stunning sunset views." }
    ],
    coWorkingSpaces: [
      { name: "Garage Society", rating: 4.5, price: "₹550/day", wifi: "45 Mbps" },
      { name: "Phuket CoWork", rating: 4.3, price: "₹400/day", wifi: "30 Mbps" }
    ],
    stays: [
      { name: "Lub d Phuket", type: "Hostel", price: "₹400/night", rating: 4.3 },
      { name: "Patong Seaview", type: "Hotel", price: "₹2,500/night", rating: 4.5 }
    ]
  },
  {
    id: 7, name: "Tokyo, Japan", country: "Japan",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=250&fit=crop",
    budget: "₹85,000/mo", budgetNum: 85000, wifi: 9.5, safety: 9.8, fun: 9.0, cost: 5.0, nomadScore: 8.8,
    internet: { speed: "80 Mbps avg", reliability: 98, coverage: "Excellent everywhere" },
    tags: ["City", "Safe", "Culture"], description: "Ultra-modern meets ancient tradition — safest major city with blazing fast internet and incredible food culture.",
    bestMonths: "Mar–May, Sep–Nov",
    famousPlaces: [
      { name: "Senso-ji Temple", type: "Heritage", description: "Tokyo's oldest temple in Asakusa with iconic Thunder Gate and Nakamise shopping street." },
      { name: "Shibuya Crossing", type: "Culture", description: "World's busiest pedestrian crossing — an iconic symbol of Tokyo's energy." },
      { name: "Meiji Shrine", type: "Heritage", description: "Serene Shinto shrine surrounded by 170-acre forest in the heart of Harajuku." },
      { name: "Tsukiji Outer Market", type: "Food", description: "Famous market with the freshest sushi, street food, and Japanese culinary traditions." },
      { name: "Mount Fuji Day Trip", type: "Nature", description: "Japan's iconic 3,776m volcano, visible from Tokyo on clear days, 2-hour trip." }
    ],
    coWorkingSpaces: [{ name: "WeWork Roppongi", rating: 4.7, price: "₹2,000/day", wifi: "200 Mbps" }],
    stays: [{ name: "Khaosan Tokyo", type: "Hostel", price: "₹1,500/night", rating: 4.4 }, { name: "Shinjuku Studio", type: "Apartment", price: "₹4,000/night", rating: 4.6 }]
  },
  {
    id: 8, name: "Barcelona, Spain", country: "Spain",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=400&h=250&fit=crop",
    budget: "₹75,000/mo", budgetNum: 75000, wifi: 8.5, safety: 7.5, fun: 9.3, cost: 6.0, nomadScore: 8.6,
    internet: { speed: "55 Mbps avg", reliability: 90, coverage: "Excellent citywide" },
    tags: ["Beach", "Culture", "Nightlife"], description: "Mediterranean gem combining stunning Gaudí architecture, beach life, world-class dining, and vibrant nightlife.",
    bestMonths: "Apr–Jun, Sep–Oct",
    famousPlaces: [
      { name: "Sagrada Familia", type: "Heritage", description: "Gaudí's unfinished masterpiece — a jaw-dropping basilica under construction since 1882." },
      { name: "Park Güell", type: "Heritage", description: "Whimsical mosaic park by Gaudí with panoramic views of the city and Mediterranean." },
      { name: "La Rambla", type: "Culture", description: "Iconic tree-lined pedestrian street from Plaça de Catalunya to the waterfront." },
      { name: "Gothic Quarter", type: "Heritage", description: "Medieval labyrinth of narrow streets, hidden plazas, and Roman ruins." },
      { name: "La Boqueria Market", type: "Food", description: "Europe's most famous food market with fresh produce, tapas bars, and juice stalls." }
    ],
    coWorkingSpaces: [{ name: "MOB Barcelona", rating: 4.6, price: "₹1,300/day", wifi: "90 Mbps" }],
    stays: [{ name: "Casa Gracia", type: "Hostel", price: "₹1,400/night", rating: 4.5 }]
  },
  {
    id: 9, name: "Da Nang, Vietnam", country: "Vietnam",
    image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=400&h=250&fit=crop",
    budget: "₹22,000/mo", budgetNum: 22000, wifi: 8.0, safety: 8.5, fun: 8.0, cost: 9.5, nomadScore: 8.4,
    internet: { speed: "35 Mbps avg", reliability: 85, coverage: "Good citywide" },
    tags: ["Beach", "Budget", "Affordable"], description: "Vietnam's hidden gem — beautiful beaches, amazing Pho, ultra-low cost, and growing nomad community.",
    bestMonths: "Feb–Aug",
    famousPlaces: [
      { name: "Ba Na Hills & Golden Bridge", type: "Heritage", description: "Mountain resort with the iconic bridge held by giant stone hands, cable car included." },
      { name: "Marble Mountains", type: "Nature", description: "5 limestone hills with caves, pagodas, and panoramic views of the coastline." },
      { name: "Hoi An Ancient Town", type: "Heritage", description: "UNESCO-listed 15th-century trading port with lantern-lit streets, 30 min away." },
      { name: "My Khe Beach", type: "Beach", description: "6km white-sand beach once named one of the most luxurious beaches on the planet." },
      { name: "Dragon Bridge", type: "Culture", description: "Iconic dragon-shaped bridge that breathes fire and water on weekend nights." }
    ],
    coWorkingSpaces: [{ name: "Enouvo Space", rating: 4.5, price: "₹250/day", wifi: "50 Mbps" }],
    stays: [{ name: "Memory Hostel", type: "Hostel", price: "₹200/night", rating: 4.5 }]
  },
  {
    id: 10, name: "Cape Town, South Africa", country: "South Africa",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=400&h=250&fit=crop",
    budget: "₹45,000/mo", budgetNum: 45000, wifi: 7.5, safety: 6.5, fun: 9.0, cost: 7.5, nomadScore: 7.9,
    internet: { speed: "30 Mbps avg", reliability: 78, coverage: "Good in central areas" },
    tags: ["Nature", "Adventure", "Culture"], description: "Where mountains meet the ocean — stunning scenery, wine country, safaris, and multicultural energy.",
    bestMonths: "Oct–Mar",
    famousPlaces: [
      { name: "Table Mountain", type: "Nature", description: "Iconic flat-topped mountain with cable car and panoramic views, one of the New 7 Wonders of Nature." },
      { name: "Cape of Good Hope", type: "Nature", description: "Dramatic headland at Africa's southwestern tip with cliffs, lighthouse, and wild baboons." },
      { name: "Boulders Beach", type: "Nature", description: "Sheltered beach home to a colony of 3,000 endangered African penguins." },
      { name: "V&A Waterfront", type: "Culture", description: "Vibrant harbor-front with shops, aquarium, museums, and Robben Island ferry." },
      { name: "Kirstenbosch Gardens", type: "Nature", description: "World-renowned botanical garden on Table Mountain's eastern slopes with canopy walkway." }
    ],
    coWorkingSpaces: [{ name: "Workshop17", rating: 4.6, price: "₹700/day", wifi: "60 Mbps" }],
    stays: [{ name: "Once in Cape Town", type: "Hostel", price: "₹600/night", rating: 4.5 }]
  },
  {
    id: 11, name: "Budapest, Hungary", country: "Hungary",
    image: "https://images.unsplash.com/photo-1541343672885-9be56236302a?w=400&h=250&fit=crop",
    budget: "₹50,000/mo", budgetNum: 50000, wifi: 8.5, safety: 8.5, fun: 9.0, cost: 7.8, nomadScore: 8.5,
    internet: { speed: "50 Mbps avg", reliability: 92, coverage: "Excellent citywide" },
    tags: ["Europe", "Nightlife", "Culture"], description: "The Pearl of the Danube — thermal baths, ruin bars, grand architecture, and one of Europe's best value capitals.",
    bestMonths: "Apr–Oct",
    famousPlaces: [
      { name: "Hungarian Parliament", type: "Heritage", description: "Neo-Gothic riverside masterpiece, Europe's third-largest parliament building." },
      { name: "Széchenyi Thermal Bath", type: "Culture", description: "Grand neo-baroque bath complex with 18 pools fed by natural hot springs." },
      { name: "Buda Castle", type: "Heritage", description: "Medieval castle complex on Castle Hill with museums, galleries, and Danube panoramas." },
      { name: "Ruin Bars (Szimpla)", type: "Culture", description: "Iconic ruin bar in a former factory, birthplace of Budapest's alternative nightlife scene." },
      { name: "Fisherman's Bastion", type: "Heritage", description: "Fairy-tale neo-Romanesque terrace with the best panoramic views of the Danube and Parliament." }
    ],
    coWorkingSpaces: [{ name: "Kubik", rating: 4.7, price: "₹600/day", wifi: "80 Mbps" }],
    stays: [{ name: "Carpe Noctem", type: "Hostel", price: "₹500/night", rating: 4.7 }]
  },
  {
    id: 12, name: "Mexico City, Mexico", country: "Mexico",
    image: "https://images.unsplash.com/photo-1585464231875-d9ef1f5ad396?w=400&h=250&fit=crop",
    budget: "₹42,000/mo", budgetNum: 42000, wifi: 7.8, safety: 6.5, fun: 9.2, cost: 8.0, nomadScore: 8.2,
    internet: { speed: "40 Mbps avg", reliability: 82, coverage: "Good in Roma/Condesa" },
    tags: ["City", "Culture", "Food"], description: "Massive metropolis bursting with art, tacos, mezcal, ancient ruins, and one of the world's best food scenes.",
    bestMonths: "Mar–May, Oct–Nov",
    famousPlaces: [
      { name: "Teotihuacán Pyramids", type: "Heritage", description: "Ancient city with the Pyramid of the Sun (65m) and Moon, 50 km from downtown." },
      { name: "Frida Kahlo Museum", type: "Culture", description: "The iconic Blue House where Frida lived and created her most famous works." },
      { name: "Chapultepec Castle", type: "Heritage", description: "Only royal castle in the Americas, perched on a hill in a massive urban park." },
      { name: "Xochimilco Canals", type: "Culture", description: "Colorful floating gardens with trajinera boats, mariachi bands, and street food vendors." },
      { name: "Palacio de Bellas Artes", type: "Heritage", description: "Stunning Art Nouveau/Art Deco palace with murals by Rivera, Orozco, and Siqueiros." }
    ],
    coWorkingSpaces: [{ name: "WeWork Roma Norte", rating: 4.5, price: "₹500/day", wifi: "60 Mbps" }],
    stays: [{ name: "Chaya B&B", type: "Hostel", price: "₹400/night", rating: 4.6 }]
  },
  {
    id: 13, name: "Dubai, UAE", country: "UAE",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=250&fit=crop",
    budget: "₹1,20,000/mo", budgetNum: 120000, wifi: 9.2, safety: 9.5, fun: 8.8, cost: 4.0, nomadScore: 7.8,
    internet: { speed: "100 Mbps avg", reliability: 96, coverage: "Excellent everywhere" },
    tags: ["City", "Safe", "Luxury"], description: "Futuristic skyline, tax-free living, world-class malls, desert safaris, and ultra-fast internet.",
    bestMonths: "Nov–Mar",
    famousPlaces: [
      { name: "Burj Khalifa", type: "Heritage", description: "World's tallest building (828m) with observation decks on floors 124, 125, and 148." },
      { name: "Dubai Mall", type: "Culture", description: "World's largest mall with 1,200+ stores, aquarium, ice rink, and dancing fountain show." },
      { name: "Palm Jumeirah", type: "Culture", description: "Iconic palm-shaped artificial island with luxury resorts and Atlantis waterpark." },
      { name: "Desert Safari", type: "Adventure", description: "Thrilling dune bashing, camel riding, sandboarding, and traditional Bedouin camp dinner." },
      { name: "Dubai Creek & Old Souk", type: "Culture", description: "Historic trading creek with traditional abra boats and gold, spice, and textile souks." }
    ],
    coWorkingSpaces: [{ name: "Nasab Dubai", rating: 4.8, price: "₹2,500/day", wifi: "150 Mbps" }],
    stays: [{ name: "Rove Downtown", type: "Hotel", price: "₹5,000/night", rating: 4.5 }]
  },
  {
    id: 14, name: "Berlin, Germany", country: "Germany",
    image: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=400&h=250&fit=crop",
    budget: "₹65,000/mo", budgetNum: 65000, wifi: 8.8, safety: 8.5, fun: 9.0, cost: 6.5, nomadScore: 8.5,
    internet: { speed: "55 Mbps avg", reliability: 93, coverage: "Excellent" },
    tags: ["City", "Culture", "Nightlife"], description: "Europe's startup and creative capital — edgy art scene, legendary nightlife, history, and a massive international community.",
    bestMonths: "May–Sep",
    famousPlaces: [
      { name: "Brandenburg Gate", type: "Heritage", description: "18th-century neoclassical gate, symbol of German reunification and Berlin's most iconic landmark." },
      { name: "Berlin Wall Memorial", type: "Heritage", description: "Preserved section of the Wall with watchtower, exhibition center, and Chapel of Reconciliation." },
      { name: "Museum Island", type: "Culture", description: "UNESCO-listed island with 5 world-class museums including the Pergamon and Neues Museum." },
      { name: "East Side Gallery", type: "Culture", description: "1.3 km of the Berlin Wall transformed into the world's largest open-air street art gallery." },
      { name: "Tiergarten Park", type: "Nature", description: "Berlin's Central Park — 520-acre green oasis with Victory Column and beer gardens." }
    ],
    coWorkingSpaces: [{ name: "Betahaus", rating: 4.7, price: "₹1,000/day", wifi: "100 Mbps" }],
    stays: [{ name: "Generator Berlin", type: "Hostel", price: "₹1,000/night", rating: 4.3 }]
  },
  {
    id: 15, name: "Tbilisi, Georgia", country: "Georgia",
    image: "https://images.unsplash.com/photo-1565008576549-57569a49371d?w=400&h=250&fit=crop",
    budget: "₹28,000/mo", budgetNum: 28000, wifi: 8.2, safety: 8.8, fun: 8.0, cost: 9.2, nomadScore: 8.6,
    internet: { speed: "40 Mbps avg", reliability: 88, coverage: "Good citywide" },
    tags: ["Budget", "Culture", "Safe"], description: "Europe's best-kept secret — incredible wine, warm hospitality, ancient churches, 1-year visa-free for most nationalities.",
    bestMonths: "May–Oct",
    famousPlaces: [
      { name: "Old Town & Sulfur Baths", type: "Heritage", description: "Charming cobblestone district with domed bathhouses fed by natural hot springs since the 5th century." },
      { name: "Narikala Fortress", type: "Heritage", description: "Ancient 4th-century hilltop fortress with panoramic views of the old town and Mtkvari River." },
      { name: "Bridge of Peace", type: "Culture", description: "Futuristic glass-and-steel pedestrian bridge illuminated with LED lights, connecting old and new Tbilisi." },
      { name: "Holy Trinity Cathedral", type: "Heritage", description: "Largest cathedral in the Caucasus with golden dome visible from across the city." },
      { name: "Chronicles of Georgia", type: "Heritage", description: "Massive stone monument with carved pillars depicting 3,000 years of Georgian history." }
    ],
    coWorkingSpaces: [{ name: "Impact Hub Tbilisi", rating: 4.6, price: "₹300/day", wifi: "60 Mbps" }],
    stays: [{ name: "Fabrika Hostel", type: "Hostel", price: "₹250/night", rating: 4.7 }]
  },
  {
    id: 16, name: "Buenos Aires, Argentina", country: "Argentina",
    image: "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=400&h=250&fit=crop",
    budget: "₹35,000/mo", budgetNum: 35000, wifi: 7.5, safety: 6.8, fun: 9.2, cost: 8.5, nomadScore: 8.0,
    internet: { speed: "30 Mbps avg", reliability: 80, coverage: "Good in Palermo & Recoleta" },
    tags: ["City", "Culture", "Nightlife"], description: "The Paris of South America — passionate tango, world-class steak, eclectic neighborhoods, and incredible street art.",
    bestMonths: "Mar–May, Sep–Nov",
    famousPlaces: [
      { name: "La Boca & Caminito", type: "Culture", description: "Colorful neighborhood with painted houses, tango dancers, and open-air art galleries." },
      { name: "Recoleta Cemetery", type: "Heritage", description: "Elaborate cemetery with ornate mausoleums including Eva Perón's tomb." },
      { name: "Teatro Colón", type: "Culture", description: "One of the world's finest opera houses with stunning Renaissance architecture." },
      { name: "Plaza de Mayo", type: "Heritage", description: "Historic plaza surrounded by Casa Rosada, the cathedral, and the Cabildo." },
      { name: "San Telmo Market", type: "Culture", description: "Sunday antique market with tango street performances, vintage finds, and local crafts." }
    ],
    coWorkingSpaces: [{ name: "AreaTres", rating: 4.5, price: "₹400/day", wifi: "50 Mbps" }],
    stays: [{ name: "Milhouse Hostel", type: "Hostel", price: "₹350/night", rating: 4.4 }]
  }
];

export const moodProfiles = {
  chill: {
    emoji: "😌",
    label: "Chill",
    color: "#06d6a0",
    schedule: [
      { time: "9:00 AM", activity: "Slow morning & breakfast", type: "rest", duration: "1.5 hrs" },
      { time: "10:30 AM", activity: "Light work / emails", type: "work", duration: "2 hrs" },
      { time: "12:30 PM", activity: "Lunch at local café", type: "rest", duration: "1 hr" },
      { time: "1:30 PM", activity: "Deep work session", type: "work", duration: "2 hrs" },
      { time: "3:30 PM", activity: "Beach / pool / walk", type: "explore", duration: "2 hrs" },
      { time: "5:30 PM", activity: "Sunset spot & journal", type: "rest", duration: "1 hr" },
      { time: "6:30 PM", activity: "Dinner & socializing", type: "rest", duration: "2 hrs" },
      { time: "8:30 PM", activity: "Reading / Netflix", type: "rest", duration: "2 hrs" }
    ]
  },
  productive: {
    emoji: "💼",
    label: "Productive",
    color: "#8b5cf6",
    schedule: [
      { time: "7:00 AM", activity: "Morning routine & coffee", type: "rest", duration: "1 hr" },
      { time: "8:00 AM", activity: "Deep work — high priority", type: "work", duration: "3 hrs" },
      { time: "11:00 AM", activity: "Quick break & snack", type: "rest", duration: "30 min" },
      { time: "11:30 AM", activity: "Meetings / collaboration", type: "work", duration: "1.5 hrs" },
      { time: "1:00 PM", activity: "Lunch break", type: "rest", duration: "1 hr" },
      { time: "2:00 PM", activity: "Focused work sprint", type: "work", duration: "2.5 hrs" },
      { time: "4:30 PM", activity: "Admin & emails", type: "work", duration: "1 hr" },
      { time: "5:30 PM", activity: "Exercise / walk", type: "rest", duration: "1 hr" },
      { time: "6:30 PM", activity: "Dinner", type: "rest", duration: "1 hr" },
      { time: "7:30 PM", activity: "Optional light work / side project", type: "work", duration: "1.5 hrs" }
    ]
  },
  adventure: {
    emoji: "🧗",
    label: "Adventure",
    color: "#f59e0b",
    schedule: [
      { time: "6:00 AM", activity: "Early wake-up & energise", type: "rest", duration: "1 hr" },
      { time: "7:00 AM", activity: "Focused work sprint", type: "work", duration: "3 hrs" },
      { time: "10:00 AM", activity: "Explore / hike / activity", type: "explore", duration: "3 hrs" },
      { time: "1:00 PM", activity: "Street food lunch", type: "explore", duration: "1 hr" },
      { time: "2:00 PM", activity: "Visit famous landmark", type: "explore", duration: "2 hrs" },
      { time: "4:00 PM", activity: "Quick work catch-up", type: "work", duration: "1.5 hrs" },
      { time: "5:30 PM", activity: "Adventure activity (surf, climb, dive)", type: "explore", duration: "2 hrs" },
      { time: "7:30 PM", activity: "Local dinner experience", type: "explore", duration: "1.5 hrs" },
      { time: "9:00 PM", activity: "Night market / social", type: "explore", duration: "2 hrs" }
    ]
  }
};

export const sampleExpenses = [
  { id: 1, category: "Stay", description: "Hostel (7 nights)", amount: 3500, date: "2026-03-20" },
  { id: 2, category: "Food", description: "Street food & cafes", amount: 2100, date: "2026-03-21" },
  { id: 3, category: "Transport", description: "Scooter rental", amount: 800, date: "2026-03-22" },
  { id: 4, category: "Fun", description: "Snorkeling tour", amount: 1500, date: "2026-03-23" },
  { id: 5, category: "Work", description: "Co-working pass", amount: 1200, date: "2026-03-24" },
  { id: 6, category: "Food", description: "Groceries", amount: 900, date: "2026-03-25" },
  { id: 7, category: "Transport", description: "Airport taxi", amount: 600, date: "2026-03-26" },
  { id: 8, category: "Fun", description: "Temple tour", amount: 400, date: "2026-03-27" }
];

export const categoryColors = {
  Stay: "#8b5cf6",
  Food: "#f59e0b",
  Transport: "#3b82f6",
  Fun: "#ec4899",
  Work: "#06d6a0",
  Other: "#64748b"
};

export const demoAIResponses = {
  travelSuggestions: (prefs) => {
    const matchedCities = cities.filter(c => {
      if (prefs.maxBudget && c.budgetNum > prefs.maxBudget) return false;
      if (prefs.tags && prefs.tags.length > 0) {
        return prefs.tags.some(t => c.tags.map(ct => ct.toLowerCase()).includes(t.toLowerCase()));
      }
      return true;
    });
    return matchedCities.length > 0 ? matchedCities : cities.slice(0, 3);
  },

  budgetAdvice: (expenses) => {
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    const byCategory = {};
    expenses.forEach(e => {
      byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;
    });
    const tips = [];
    if (byCategory.Food > total * 0.35) tips.push("🍽️ Food is over 35% of your spending. Try local street food to save 40-60%.");
    if (byCategory.Transport > total * 0.2) tips.push("🛵 Consider renting a scooter instead of taxis — saves up to ₹500/day.");
    if (byCategory.Stay > total * 0.4) tips.push("🏠 Your accommodation is expensive. Look at hostels or monthly apartment deals.");
    if (tips.length === 0) tips.push("✅ Great job! Your budget allocation looks well-balanced.");
    tips.push(`💡 Total spent: ₹${total.toLocaleString()}. At this rate, plan for ₹${Math.round(total * 1.1).toLocaleString()} to keep a 10% safety buffer.`);
    return tips;
  },

  chatResponses: {
    "hi": "Hey there! 👋 I'm NomadAI — your AI-powered travel companion. I'm here to help you with anything — travel planning, city recommendations, budget tips, or even just a friendly chat! 😊\n\nWhat's on your mind today? Are you planning a trip, exploring options, or just want to hang out and talk?",
    "hello": "Hello! 🌟 Welcome! I'm NomadAI and I'm so glad you're here. Think of me as your super-smart travel buddy who's been everywhere.\n\nI can help you with:\n• 🌍 Find the perfect destination\n• 💰 Plan your budget\n• 🏛️ Discover famous places\n• 📅 Create daily itineraries\n• Or just chat about anything!\n\nWhat would you like to do?",
    "hey": "Hey! 😄 Great to see you! I'm NomadAI — always happy to chat.\n\nAre you looking for travel advice, or just want to talk? I'm good at both! 🌍✈️",
    "where should i go next": "Based on current trends, I'd recommend **Chiang Mai, Thailand** 🇹🇭 — it has the best WiFi (45 Mbps avg), incredible street food for under ₹200/meal, and a huge digital nomad community. The weather is perfect from November to February. Plus, co-working spaces like Punspace start at just ₹500/day!",
    "best cheap country for 1 month": "For a month on a budget, here are my top picks:\n\n1. **Vietnam** 🇻🇳 — ₹20,000-25,000/mo. Incredible food, fast-growing nomad scene.\n2. **India (Goa)** 🇮🇳 — ₹15,000-25,000/mo. Cheapest option with beaches.\n3. **Thailand** 🇹🇭 — ₹25,000-35,000/mo. Best digital nomad infrastructure.\n4. **Indonesia (Bali)** 🇮🇩 — ₹30,000-40,000/mo. Best community & lifestyle.\n\nAll have strong WiFi, co-working spaces, and affordable living!",
    "default": "Great question! 😊 I'd love to help you with that.\n\nI'm NomadAI — think of me like ChatGPT specialized in travel and nomad life, but I can chat about anything! Here's what I'm great at:\n\n🌍 **Destination advice** — Any city, any country\n💡 **Smart suggestions** — Based on your budget & style\n🤔 **Decision help** — Can't choose? I'll compare options\n💬 **Just chatting** — Feeling bored, stressed, or excited? Talk to me!\n\nTry asking me something specific, or just tell me what's on your mind!"
  }
};

