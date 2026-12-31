/* ==========================================================================
   Thara's Home Food & Pickle Jaadi — Menu Data, Filtering & WhatsApp Order
   ========================================================================== */

const PHONE_NUMBER = "9398982286";
const WHATSAPP_NUMBER = "919398982286";

const wm = (file) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=640`;

const ITEM_MEDIA = {
  // ---- Pickles (exact verified photos only; ingredient-matched labeled tile otherwise) ----
  "tomato-pickle": { src: "assets/tomato-pickle.jpg", fb: "assets/tomato-pickle.jpg" },
  "mango-pickle": { src: wm("Aavakaaya...Mango_pickle_and_its_container.JPG"), fb: "assets/tomato-pickle.jpg" },
  "tamarind-pickle": { src: wm("Tamarind_chutney.JPG"), fb: "assets/tomato-pickle.jpg" },
  "gongura-pickle": { src: wm("Gongura_Pickle_with_Garlic.jpg"), fb: "assets/tomato-pickle.jpg" },
  "lemon-pickle": { src: wm("Lemon_Pickle_in_Oil.JPG"), fb: "assets/tomato-pickle.jpg" },
  "ginger-pickle": { src: wm("Rava_Dosa_with_ginger_chutney.JPG"), fb: "assets/tomato-pickle.jpg" },
  "garlic-pickle": { src: wm("Garlic_Pickle_in_Oil.JPG"), fb: "assets/tomato-pickle.jpg" },
  "amla-pickle": { src: wm("Amla_pickle.jpg"), fb: "assets/tomato-pickle.jpg" },
  "red-chili-pickle": { src: wm("Red_chilli_pickle_in_a_plate1.jpg"), fb: "assets/tomato-pickle.jpg" },
  "coriander-pickle": { src: wm("Coriander_mint_chutney.JPG"), fb: "assets/tomato-pickle.jpg" },
  "curry-leaf-pickle": { src: wm("Curry_leaves.jpg"), fb: "assets/spice-powders.jpg" },
  "bitter-gourd-pickle": { src: wm("Stuffed_Karela.JPG"), fb: "assets/tomato-pickle.jpg" },
  "drumstick-pickle": { src: wm("Drumstick_(sahjan)_ki_sabzi.JPG"), fb: "assets/tomato-pickle.jpg" },
  "green-chili-pickle": { src: wm("Green_chilli_pickle.jpg"), fb: "assets/tomato-pickle.jpg" },
  "ridge-gourd-peel-pickle": { src: wm("Turai_ki_Sabzi_(Ridge_Gourd_Curry).JPG"), fb: "assets/tomato-pickle.jpg" },
  "mixed-veg-pickle": { src: wm("Mixed_Pickle.jpg"), fb: "assets/tomato-pickle.jpg" },

  // ---- Powders (exact verified photos only; ingredient-matched labeled tile otherwise) ----
  "groundnut-powder": { src: wm("Plain_Dosa_with_Peanut_Chutney.jpg"), fb: "assets/spice-powders.jpg" },
  "toor-dal-powder": { src: wm("Toor_dal.jpg"), fb: "assets/spice-powders.jpg" },
  "curry-leaves-powder": { src: wm("Curry_Leaf_Powder_And_Idli.jpg"), fb: "assets/spice-powders.jpg" },
  "drumstick-leaf-powder": { src: wm("Moringa_leaves_powder.jpg"), fb: "assets/spice-powders.jpg" },
  "flaxseed-powder": { src: wm("Flax_seed.jpg"), fb: "assets/spice-powders.jpg" },
  "sesame-powder": { src: wm("Sesame_seeds.JPG"), fb: "assets/spice-powders.jpg" },
  "garlic-chili-powder": { src: wm("Red_Chili_Powder_(Lall_Mirch).jpg"), fb: "assets/spice-powders.jpg" },
  "roasted-gram-powder": { src: wm("Roasted_Chana.JPG"), fb: "assets/spice-powders.jpg" },
  "coconut-spice-powder": { src: wm("Chutney_Powder_(Chutney_Pudi).jpg"), fb: "assets/spice-powders.jpg" },
  "idli-gunpowder": { src: wm("Idli_Podi.jpg"), fb: "assets/spice-powders.jpg" },
  "black-pepper-powder": { src: wm("Homemade_Pepper_powder.JPG"), fb: "assets/spice-powders.jpg" },
  "coriander-leaf-powder": { src: wm("Coriander_Leaves.jpg"), fb: "assets/spice-powders.jpg" },
  "mint-leaf-powder": { src: wm("Mint_chutney.JPG"), fb: "assets/spice-powders.jpg" },
  "ginger-spice-powder": { src: wm("Ginger_powder.JPG"), fb: "assets/spice-powders.jpg" },
  "sambar-powder": { src: wm("Sambar_powder.jpg"), fb: "assets/spice-powders.jpg" },
  "rasam-powder": { src: wm("Rasam_powder_picture.JPG"), fb: "assets/spice-powders.jpg" },

  // ---- Biryanis ----
  "millet-chicken-dum": { src: "assets/biryani-thali.jpg", fb: "assets/biryani-thali.jpg" },
  "millet-chicken": { src: wm("Chicken_Biryani.jpg"), fb: "assets/biryani-thali.jpg" },
  "millet-mutton": { src: wm("Mutton_Biryani.jpg"), fb: "assets/biryani-thali.jpg" },
  "rice-chicken-dum": { src: "assets/biryani-thali.jpg", fb: "assets/biryani-thali.jpg" },
  "rice-chicken": { src: wm("Chicken_Biryani.jpg"), fb: "assets/biryani-thali.jpg" },
  "rice-mutton": { src: wm("Mutton_Biryani.jpg"), fb: "assets/biryani-thali.jpg" },

  // ---- Non-Veg Curries ----
  "curry-mutton": { src: wm("MuTTOn_CuRRY.jpg"), fb: "assets/chicken-pickle.jpg" },
  "curry-mutton-ghee": { src: wm("Mutton_Fry.jpg"), fb: "assets/chicken-pickle.jpg" },
  "curry-gongura-mutton": { src: wm("Dry-Fry_Mutton.jpg"), fb: "assets/chicken-pickle.jpg" },
  "curry-fish": { src: wm("South_Indian_Fish_Curry.JPG"), fb: "assets/chicken-pickle.jpg" },
  "curry-chicken": { src: wm("Chicken_Curry.JPG"), fb: "assets/chicken-pickle.jpg" },
  "curry-chicken-fry": { src: "assets/chicken-pickle.jpg", fb: "assets/chicken-pickle.jpg" },
  "curry-gongura-chicken": { src: wm("Steamed_Rice_with_Gongura_chicken.jpg"), fb: "assets/chicken-pickle.jpg" },

  // ---- Veg Curries ----
  "veg-dal": { src: wm("Dal_Tadka-Delhi.jpg"), fb: "assets/spice-powders.jpg" },
  "veg-tomato-dal": { src: wm("Tadka_Dal.jpg"), fb: "assets/tomato-pickle.jpg" },
  "veg-tamarind-dal": { src: wm("Pappu-Nellore-Andhra_Pradesh-DED_008.jpg"), fb: "assets/spice-powders.jpg" },
  "veg-mango-dal": { src: wm("Mango_dall_curry.JPG"), fb: "assets/spice-powders.jpg" },
  "veg-masoor-dal": { src: wm("Masoor_dal.JPG"), fb: "assets/spice-powders.jpg" },
  "veg-cauliflower-fry": { src: wm("Aalu_gobi_fry.jpg"), fb: "assets/spice-powders.jpg" },
  "veg-cabbage-fry": { src: wm("Cabbage_thoran.jpg"), fb: "assets/spice-powders.jpg" },
  "veg-palak-paneer": { src: wm("Palak_Paneer.JPG"), fb: "assets/spice-powders.jpg" },
  "veg-palak-fry": { src: wm("Sarsoon_Ka_Saag_Cooked.JPG"), fb: "assets/spice-powders.jpg" },
  "veg-pumpkin-curry": { src: wm("Pumpkin_Curry_(Kaddu_Ki_Sabzi).JPG"), fb: "assets/spice-powders.jpg" },
  "veg-pulao": { src: wm("Veg_Rice_Pulao_1.jpg"), fb: "assets/biryani-thali.jpg" },
  "veg-kushka": { src: wm("Plain_biriyani(kushka).jpg"), fb: "assets/biryani-thali.jpg" },

  // ---- Sweets & Desserts ----
  "sweet-gulab-jamun": { src: wm("Gulab_Jamun.jpg"), fb: "assets/sweets-ghee.jpg" },
  "sweet-carrot-halwa": { src: wm("Gajjar_ka_halwa_(carrot_halwa).JPG"), fb: "assets/sweets-ghee.jpg" },
  "sweet-beetroot-halwa": { src: wm("Beetroot_Halwa_with_Almond.jpg"), fb: "assets/sweets-ghee.jpg" },
  "sweet-pumpkin-halwa": { src: wm("Halwa_Kashi_Sweets_of_India.jpg"), fb: "assets/sweets-ghee.jpg" },
};

const CATALOG = [
  // Signature Non-Veg Pickle Jaadi
  {
    id: "chicken-pickle-boneless",
    name: "Chicken Pickle (Without Bone)",
    category: "jaadi",
    diet: "non-veg",
    unit: "½ Kg",
    price: 450,
  },
  {
    id: "chicken-pickle-bone",
    name: "Chicken Pickle (With Bone)",
    category: "jaadi",
    diet: "non-veg",
    unit: "½ Kg",
    price: 350,
  },

  // ---------------- 16 HOMEMADE PICKLES (250g / 100g Trial 50% Off) ----------------
  // Original poster pickles first
  {
    id: "tomato-pickle",
    name: "Tomato Pickle",
    category: "veg-pickle",
    diet: "veg",
    desc: "Rich, tangy sun-ripened tomato masala tempered with garlic & curry leaves.",
    price250: 120,
    price100: 60,
  },
  {
    id: "mango-pickle",
    name: "Mango Pickle",
    category: "veg-pickle",
    diet: "veg",
    desc: "Traditional raw mango avakaya bursting with roasted spices & gingelly oil.",
    price250: 100,
    price100: 50,
  },
  {
    id: "tamarind-pickle",
    name: "Tamarind Pickle",
    category: "veg-pickle",
    diet: "veg",
    desc: "Slow-simmered sweet-spicy tamarind relish made in authentic home style.",
    price250: 120,
    price100: 60,
  },
  {
    id: "gongura-pickle",
    name: "Gongura Pickle",
    category: "veg-pickle",
    diet: "veg",
    desc: "Signature Andhra tangy sorrel leaf pickle blended with fiery red chilies.",
    price250: 160,
    price100: 80,
  },
  // 12 Additional Authentic Homemade Pickles
  {
    id: "lemon-pickle",
    name: "Lemon Pickle (Nimbu)",
    category: "veg-pickle",
    diet: "veg",
    desc: "Sun-cured juicy lemon pieces steeped in fenugreek, chili & rock salt.",
    price250: 100,
    price100: 50,
  },
  {
    id: "ginger-pickle",
    name: "Ginger Pickle (Allam Pachadi)",
    category: "veg-pickle",
    diet: "veg",
    desc: "Zesty sweet-and-spicy ginger pickle — pairs wonderfully with idli & dosa.",
    price250: 140,
    price100: 70,
  },
  {
    id: "garlic-pickle",
    name: "Garlic Pickle (Vellulli)",
    category: "veg-pickle",
    diet: "veg",
    desc: "Whole aromatic garlic cloves simmered in tangy red chili sesame oil masala.",
    price250: 150,
    price100: 75,
  },
  {
    id: "amla-pickle",
    name: "Amla / Gooseberry Pickle",
    category: "veg-pickle",
    diet: "veg",
    desc: "Vitamin-C rich traditional usirikaya pickled with mustard & turmeric.",
    price250: 140,
    price100: 70,
  },
  {
    id: "red-chili-pickle",
    name: "Red Chili Pickle (Pandu Mirchi)",
    category: "veg-pickle",
    diet: "veg",
    desc: "Fiery ripe red chili paste blended with tamarind & roasted garlic.",
    price250: 150,
    price100: 75,
  },
  {
    id: "coriander-pickle",
    name: "Coriander Pickle (Kothimeera)",
    category: "veg-pickle",
    diet: "veg",
    desc: "Fresh green coriander leaf pachadi balanced with tamarind & cumin.",
    price250: 140,
    price100: 70,
  },
  {
    id: "curry-leaf-pickle",
    name: "Curry Leaf Pickle (Karivepaku)",
    category: "veg-pickle",
    diet: "veg",
    desc: "Iron-rich fragrant curry leaf pickle tempered in pure gingelly oil.",
    price250: 150,
    price100: 75,
  },
  {
    id: "bitter-gourd-pickle",
    name: "Bitter Gourd Pickle (Kakarakaya)",
    category: "veg-pickle",
    diet: "veg",
    desc: "Crisp spiced bitter gourd slices balanced with tangy tamarind & jaggery.",
    price250: 140,
    price100: 70,
  },
  {
    id: "drumstick-pickle",
    name: "Drumstick Pickle (Munakkaya)",
    category: "veg-pickle",
    diet: "veg",
    desc: "Tender drumstick pods soaked in bold homemade red spice marinade.",
    price250: 160,
    price100: 80,
  },
  {
    id: "green-chili-pickle",
    name: "Green Chili Pickle",
    category: "veg-pickle",
    diet: "veg",
    desc: "Crisp tangy green chilies tossed with lemon juice, mustard & turmeric.",
    price250: 110,
    price100: 55,
  },
  {
    id: "ridge-gourd-peel-pickle",
    name: "Ridge Gourd Peel Pickle",
    category: "veg-pickle",
    diet: "veg",
    desc: "Rustic homemade beerakaya thokku bursting with garlic & roasted sesame.",
    price250: 130,
    price100: 65,
  },
  {
    id: "mixed-veg-pickle",
    name: "Mixed Veg Pickle",
    category: "veg-pickle",
    diet: "veg",
    desc: "Crunchy mango, carrot, lemon & green chili blended in classic masala.",
    price250: 130,
    price100: 65,
  },

  // ---------------- 16 AUTHENTIC HOMEMADE POWDERS (250g / 100g Trial 50% Off) ----------------
  // Original poster powders first
  {
    id: "groundnut-powder",
    name: "Groundnut Powder",
    category: "powder",
    diet: "veg",
    desc: "Aromatic roasted peanut podi — delicious with hot rice, ghee, or dosa.",
    price250: 120,
    price100: 60,
  },
  {
    id: "toor-dal-powder",
    name: "Toor Dal Powder",
    category: "powder",
    diet: "veg",
    desc: "Classic golden kandi podi stone-ground for comforting everyday meals.",
    price250: 140,
    price100: 70,
  },
  {
    id: "curry-leaves-powder",
    name: "Curry Leaves Powder",
    category: "powder",
    diet: "veg",
    desc: "Nutrient-rich karivepaku podi roasted crisp with lentils and spices.",
    price250: 180,
    price100: 90,
  },
  {
    id: "drumstick-leaf-powder",
    name: "Drumstick Leaf Powder",
    category: "powder",
    diet: "veg",
    desc: "Wholesome moringa leaf podi packed with natural goodness and flavour.",
    price250: 200,
    price100: 100,
  },
  // 12 Additional Authentic Homemade Powders
  {
    id: "flaxseed-powder",
    name: "Flaxseed Powder (Avisaginjala)",
    category: "powder",
    diet: "veg",
    desc: "Omega-rich roasted flaxseed podi with garlic, cumin & dry red chili.",
    price250: 160,
    price100: 80,
  },
  {
    id: "sesame-powder",
    name: "Sesame Powder (Nuvvula Podi)",
    category: "powder",
    diet: "veg",
    desc: "Calcium-packed white sesame spice blend — classic with hot rice & ghee.",
    price250: 160,
    price100: 80,
  },
  {
    id: "garlic-chili-powder",
    name: "Garlic Chili Powder (Vellulli Karam)",
    category: "powder",
    diet: "veg",
    desc: "Bold Andhra-style roasted garlic & red chili karam podi for rice or dosa.",
    price250: 150,
    price100: 75,
  },
  {
    id: "roasted-gram-powder",
    name: "Roasted Gram Powder (Pappula Podi)",
    category: "powder",
    diet: "veg",
    desc: "Mild nutty fried gram lentil podi — a favourite for kids and tiffins.",
    price250: 120,
    price100: 60,
  },
  {
    id: "coconut-spice-powder",
    name: "Coconut Spice Powder (Kobbari Karam)",
    category: "powder",
    diet: "veg",
    desc: "Fragrant dry coconut roasted with garlic, cumin & red chilies.",
    price250: 170,
    price100: 85,
  },
  {
    id: "idli-gunpowder",
    name: "Idli / Dosa Chutney Powder",
    category: "powder",
    diet: "veg",
    desc: "Coarse roasted lentil gunpowder spiced perfectly for ghee-soaked idlis.",
    price250: 140,
    price100: 70,
  },
  {
    id: "black-pepper-powder",
    name: "Black Pepper Dal Powder (Miriyala)",
    category: "powder",
    diet: "veg",
    desc: "Warming peppercorns & roasted urad dal blend great for immunity.",
    price250: 170,
    price100: 85,
  },
  {
    id: "coriander-leaf-powder",
    name: "Coriander Leaf Powder (Kothimeera)",
    category: "powder",
    diet: "veg",
    desc: "Slow-dried aromatic coriander leaves ground with lentils & spices.",
    price250: 180,
    price100: 90,
  },
  {
    id: "mint-leaf-powder",
    name: "Mint Leaf Powder (Pudina Podi)",
    category: "powder",
    diet: "veg",
    desc: "Refreshing pudina leaf podi roasted gently with cumin & tamarind.",
    price250: 180,
    price100: 90,
  },
  {
    id: "ginger-spice-powder",
    name: "Ginger Spice Powder (Sonti Podi)",
    category: "powder",
    diet: "veg",
    desc: "Traditional dry ginger digestion-friendly spice powder with mild heat.",
    price250: 190,
    price100: 95,
  },
  {
    id: "sambar-powder",
    name: "Homemade Sambar Powder",
    category: "powder",
    diet: "veg",
    desc: "Freshly roasted coriander, fenugreek, dal & chili blend for rich sambar.",
    price250: 180,
    price100: 90,
  },
  {
    id: "rasam-powder",
    name: "Homemade Rasam Powder",
    category: "powder",
    diet: "veg",
    desc: "Aromatic pepper, cumin & curry leaf blend for comforting hot rasam.",
    price250: 170,
    price100: 85,
  },
];

const HOME_FOOD_GROUPS = [
  {
    id: "millets",
    title: "Millets in Non-Veg",
    diet: "non-veg",
    image: "assets/biryani-thali.jpg",
    imageAlt: "Homemade millet chicken dum biryani served with spicy tamarind chutney",
    note: "Served with Spicy Tamarind Chutney",
    items: [
      { id: "millet-chicken-dum", name: "Chicken Dum Biryani (Millet)", price: 380 },
      { id: "millet-chicken", name: "Chicken Biryani (Millet)", price: 360 },
      { id: "millet-mutton", name: "Mutton Biryani (Millet)", price: 420 },
    ],
  },
  {
    id: "rice",
    title: "Rice in Non-Veg",
    diet: "non-veg",
    image: "assets/biryani-thali.jpg",
    imageAlt: "Homemade fragrant rice chicken dum biryani in a clay handi",
    note: "Served with Spicy Tamarind Chutney",
    items: [
      { id: "rice-chicken-dum", name: "Chicken Dum Biryani (Rice)", price: 350 },
      { id: "rice-chicken", name: "Chicken Biryani (Rice)", price: 320 },
      { id: "rice-mutton", name: "Mutton Biryani (Rice)", price: 380 },
    ],
  },
  {
    id: "nonveg-curry",
    title: "Non-Veg Curries",
    diet: "non-veg",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chicken_Curry.JPG?width=900",
    fallback: "assets/chicken-pickle.jpg",
    imageAlt: "Traditional South Indian homemade non-veg curries including mutton ghee fry and gongura chicken",
    note: "Fresh Homemade Masala",
    items: [
      { id: "curry-mutton", name: "Mutton Curry", price: 380 },
      { id: "curry-mutton-ghee", name: "Mutton Ghee Fry", price: 400 },
      { id: "curry-gongura-mutton", name: "Gongura Mutton", price: 400 },
      { id: "curry-fish", name: "Fish Curry", price: 360 },
      { id: "curry-chicken", name: "Chicken Curry", price: 340 },
      { id: "curry-chicken-fry", name: "Chicken Fry", price: 340 },
      { id: "curry-gongura-chicken", name: "Gongura Chicken", price: 350 },
    ],
  },
  {
    id: "veg-curry",
    title: "Veg Curries",
    diet: "veg",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Palak_Paneer.JPG?width=900",
    fallback: "assets/spice-powders.jpg",
    imageAlt: "Traditional South Indian homemade veg curries including palak paneer, tomato dal, and cauliflower fry",
    note: "Healthy Everyday Choice",
    items: [
      { id: "veg-dal", name: "Dal", price: 180 },
      { id: "veg-tomato-dal", name: "Tomato Dal", price: 180 },
      { id: "veg-tamarind-dal", name: "Raw Tamarind Dal", price: 190 },
      { id: "veg-mango-dal", name: "Mango Dal", price: 190 },
      { id: "veg-masoor-dal", name: "Masoor Dal", price: 180 },
      { id: "veg-cauliflower-fry", name: "Cauliflower Fry", price: 200 },
      { id: "veg-cabbage-fry", name: "Cabbage Fry", price: 190 },
      { id: "veg-palak-paneer", name: "Palak Paneer", price: 240 },
      { id: "veg-palak-fry", name: "Palak Fry", price: 200 },
      { id: "veg-pumpkin-curry", name: "Pumpkin Curry", price: 200 },
      { id: "veg-pulao", name: "Veg Pulao", price: 220 },
      { id: "veg-kushka", name: "Kushka", price: 210 },
    ],
  },
  {
    id: "sweets",
    title: "Special Sweets & Desserts",
    diet: "veg",
    image: "assets/sweets-ghee.jpg",
    imageAlt: "Traditional carrot halwa made with pure ghee and jaggery beside gulab jamun",
    note: "Only with Home Made Ghee",
    items: [
      { id: "sweet-gulab-jamun", name: "Gulab Jamun", price: 100 },
      { id: "sweet-carrot-halwa", name: "Carrot Halwa made with Jaggery", price: 120 },
      { id: "sweet-beetroot-halwa", name: "Beetroot Halwa made with Jaggery", price: 120 },
      { id: "sweet-pumpkin-halwa", name: "Pumpkin Halwa made with Jaggery", price: 120 },
    ],
  },
];

// State
let currentPackSize = "250g"; // "250g" | "100g"
let pickleSearchQuery = "";
let powderSearchQuery = "";
let activeCategory = "all";
let searchQuery = "";
let cart = [];
let sharedLocation = null; // { lat, lng, mapsUrl }

try {
  const saved = localStorage.getItem("thara_order_bag");
  if (saved) cart = JSON.parse(saved);
  const savedLoc = localStorage.getItem("thara_shared_location");
  if (savedLoc) sharedLocation = JSON.parse(savedLoc);
} catch {
  cart = [];
  sharedLocation = null;
}

// DOM Refs
const vegPicklesGrid = document.getElementById("vegPicklesGrid");
const powdersGrid = document.getElementById("powdersGrid");
const pickleSizeLabel = document.getElementById("pickleSizeLabel");
const powderSizeLabel = document.getElementById("powderSizeLabel");
const pickleSearchInput = document.getElementById("pickleSearch");
const powderSearchInput = document.getElementById("powderSearch");
const menuContainer = document.getElementById("menuContainer");
const menuSearch = document.getElementById("menuSearch");
const cartDialog = document.getElementById("cartDialog");
const cartItemsEl = document.getElementById("cartItems");
const cartFormWrap = document.getElementById("cartFormWrap");
const cartFooter = document.getElementById("cartFooter");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
const mobileCartCountEl = document.getElementById("mobileCartCount");
const mobileCartTotalEl = document.getElementById("mobileCartTotal");
const toastEl = document.getElementById("toast");

const shareLocationBtn = document.getElementById("shareLocationBtn");
const shareLocationText = document.getElementById("shareLocationText");
const locationStatus = document.getElementById("locationStatus");
const locationChip = document.getElementById("locationChip");
const locationLink = document.getElementById("locationLink");
const clearLocationBtn = document.getElementById("clearLocationBtn");

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

function saveCart() {
  try {
    localStorage.setItem("thara_order_bag", JSON.stringify(cart));
  } catch {
    // ignore storage errors
  }
}

function saveLocation() {
  try {
    if (sharedLocation) {
      localStorage.setItem("thara_shared_location", JSON.stringify(sharedLocation));
    } else {
      localStorage.removeItem("thara_shared_location");
    }
  } catch {
    // ignore storage errors
  }
}

function renderLocationUI() {
  if (sharedLocation && sharedLocation.mapsUrl) {
    locationChip.hidden = false;
    locationLink.href = sharedLocation.mapsUrl;
    locationLink.textContent = `Pinned Location (${sharedLocation.lat.toFixed(4)}, ${sharedLocation.lng.toFixed(4)})`;
    shareLocationText.textContent = "Update My Live Location";
  } else {
    locationChip.hidden = true;
    shareLocationText.textContent = "Share My Live Location";
  }
}

function syncSizeToggleButtons() {
  document.querySelectorAll(".size-btn").forEach((b) => {
    const active = b.dataset.size === currentPackSize;
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", String(active));
  });
}

function renderPantry() {
  const isTrial = currentPackSize === "100g";
  const labelText = isTrial
    ? "Showing 100g First-Time Buyer Trial (Half Price!)"
    : "Showing 250 grams packs";
  pickleSizeLabel.textContent = labelText;
  powderSizeLabel.textContent = labelText;

  const makeCard = (item) => {
    const price = isTrial ? item.price100 : item.price250;
    const strikeHtml = isTrial
      ? `<span class="price-strike">₹${item.price250}</span>`
      : "";
    const unitLabel = isTrial ? "100g Trial • 50% Off" : "250 grams";
    const key = `${item.id}-${currentPackSize}`;
    const media = ITEM_MEDIA[item.id];
    const visualHtml = media && media.src
      ? `<img src="${media.src}" data-fallback="${media.fb}" alt="${escapeHtml(item.name)}" class="product-card-img" loading="lazy" />`
      : `<div class="media-tile" style="--tile-a:${(media?.tile?.[2]) || "#8f1d14"};--tile-b:${(media?.tile?.[3]) || "#4e110c"};">
          <span class="media-tile-label">${escapeHtml(media?.tile?.[0] || item.name)}</span>
          <span class="media-tile-sub">${escapeHtml(media?.tile?.[1] || "Homemade")}</span>
        </div>`;
    return `
      <article class="product-card">
        <div class="product-card-img-wrap">
          ${visualHtml}
        </div>
        <div class="product-card-body">
          <div>
            <div class="product-card-top">
              <span class="diet-mark veg" title="Vegetarian" aria-label="Vegetarian"><span></span></span>
              <span class="weight-badge ${isTrial ? "trial" : ""}">${unitLabel}</span>
            </div>
            <h4>${item.name}</h4>
            <p class="product-desc">${item.desc}</p>
          </div>
          <div class="product-card-foot">
            <div class="price-block">
              <span class="price-main">₹${price}</span>
              ${strikeHtml}
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-add-pantry="${key}" data-item-id="${item.id}">
              + Add
            </button>
          </div>
        </div>
      </article>
    `;
  };

  const pq = pickleSearchQuery.trim().toLowerCase();
  const filteredPickles = CATALOG.filter(
    (i) =>
      i.category === "veg-pickle" &&
      (!pq || i.name.toLowerCase().includes(pq) || i.desc.toLowerCase().includes(pq))
  );
  vegPicklesGrid.innerHTML = filteredPickles.length
    ? filteredPickles.map(makeCard).join("")
    : `<div class="empty-state" style="grid-column:1/-1;"><p>No pickles matched "<strong>${escapeHtml(pickleSearchQuery)}</strong>".</p></div>`;

  const wq = powderSearchQuery.trim().toLowerCase();
  const filteredPowders = CATALOG.filter(
    (i) =>
      i.category === "powder" &&
      (!wq || i.name.toLowerCase().includes(wq) || i.desc.toLowerCase().includes(wq))
  );
  powdersGrid.innerHTML = filteredPowders.length
    ? filteredPowders.map(makeCard).join("")
    : `<div class="empty-state" style="grid-column:1/-1;"><p>No powders matched "<strong>${escapeHtml(powderSearchQuery)}</strong>".</p></div>`;
}

function renderMenu() {
  const q = searchQuery.trim().toLowerCase();
  const visibleGroups = HOME_FOOD_GROUPS.filter(
    (g) => activeCategory === "all" || g.id === activeCategory
  )
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          !q ||
          item.name.toLowerCase().includes(q) ||
          group.title.toLowerCase().includes(q)
      ),
    }))
    .filter((g) => g.items.length > 0);

  if (visibleGroups.length === 0) {
    menuContainer.innerHTML = `
      <div class="empty-state">
        <p>No dishes matched "<strong>${escapeHtml(searchQuery)}</strong>". Try searching for Biryani, Mutton, Dal, or Halwa.</p>
      </div>
    `;
    return;
  }

  menuContainer.innerHTML = visibleGroups
    .map(
      (group) => `
      <section class="menu-group-card">
        <div class="menu-group-head">
          <div class="menu-group-title-wrap">
            <img src="${group.image}" ${group.fallback ? `data-fallback="${group.fallback}"` : ""} alt="${group.imageAlt}" class="menu-group-thumb" loading="lazy" />
            <h3 class="menu-group-title">
              <span class="diet-mark ${group.diet}" title="${group.diet === "veg" ? "Vegetarian" : "Non-Vegetarian"}"><span></span></span>
              ${group.title}
            </h3>
          </div>
          <span class="menu-group-note">${group.note}</span>
        </div>
        <div class="menu-items-grid">
          ${group.items
            .map((item) => {
              const media = ITEM_MEDIA[item.id];
              const thumbHtml = media && media.src
                ? `<img src="${media.src}" data-fallback="${media.fb}" alt="${escapeHtml(item.name)}" class="menu-row-img" loading="lazy" />`
                : `<span class="menu-row-tile" style="--tile-a:${media?.tile?.[2] || "#8f1d14"};--tile-b:${media?.tile?.[3] || "#4e110c"};" aria-hidden="true">${escapeHtml(media?.tile?.[0] || "TH")}</span>`;
              return `
            <div class="menu-row">
              <div class="menu-row-left">
                ${thumbHtml}
                <span class="diet-mark ${group.diet}" aria-hidden="true"><span></span></span>
                <span class="menu-row-name">${item.name}</span>
              </div>
              <div class="menu-row-right">
                <span class="menu-row-price">₹${item.price}</span>
                <button type="button" class="btn-add-mini" data-add-menu="${item.id}" data-group="${group.id}">+ Add</button>
              </div>
            </div>
          `;
            })
            .join("")}
        </div>
      </section>
    `
    )
    .join("");
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (ch) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[ch];
  });
}

function addToCart(entry) {
  const existing = cart.find((i) => i.key === entry.key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...entry, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`Added ${entry.name} (${entry.unit}) to bag`);
}

function updateQty(key, delta) {
  const idx = cart.findIndex((i) => i.key === key);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  cartCountEl.textContent = count;
  mobileCartCountEl.textContent = count;
  mobileCartTotalEl.textContent = `₹${total}`;
  cartTotalEl.textContent = `₹${total}`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <strong>Your bag is empty</strong>
        <p>Add homemade pickles, spice powders, biryanis, curries, or ghee desserts to build your order.</p>
      </div>
    `;
    cartFormWrap.style.display = "none";
    cartFooter.style.display = "none";
    return;
  }

  cartFormWrap.style.display = "block";
  cartFooter.style.display = "block";

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <div class="cart-item-name">${escapeHtml(item.name)}</div>
          <div class="cart-item-meta">${escapeHtml(item.unit)} &nbsp;•&nbsp; ₹${item.price} each</div>
        </div>
        <div class="qty-control" aria-label="Quantity for ${escapeHtml(item.name)}">
          <button type="button" class="qty-btn" data-qty="${item.key}" data-delta="-1" aria-label="Decrease quantity">−</button>
          <span class="qty-val">${item.qty}</span>
          <button type="button" class="qty-btn" data-qty="${item.key}" data-delta="1" aria-label="Increase quantity">+</button>
        </div>
        <div class="cart-item-price">₹${item.price * item.qty}</div>
      </div>
    `
    )
    .join("");
}

function buildOrderMessage() {
  const name = document.getElementById("custName").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const note = document.getElementById("custNote").value.trim();
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const lines = [
    "Hello Thara's Home Food & Pickle Jaadi!",
    "I would like to place the following order:",
    "",
    ...cart.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.unit}) × ${item.qty} = ₹${item.price * item.qty}`
    ),
    "",
    `Estimated Total: ₹${total}`,
  ];

  if (name) lines.push(`Name: ${name}`);
  if (address) lines.push(`Delivery Area / Address: ${address}`);
  if (sharedLocation && sharedLocation.mapsUrl) {
    lines.push(`Live Delivery Location: ${sharedLocation.mapsUrl}`);
  }
  if (note) lines.push(`Note: ${note}`);
  lines.push("", "Please confirm availability and delivery across Bengaluru.");

  return lines.join("\n");
}

// Live Location Sharing Handler
shareLocationBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    locationStatus.textContent = "Location sharing is not supported on this browser. Please type your area above.";
    return;
  }

  shareLocationBtn.disabled = true;
  shareLocationText.textContent = "Fetching your location…";
  locationStatus.textContent = "Requesting GPS permission from your browser…";

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
      sharedLocation = { lat, lng, mapsUrl };
      saveLocation();
      renderLocationUI();
      locationStatus.textContent = "Live location attached to your order!";
      shareLocationBtn.disabled = false;
      showToast("Delivery location attached to order!");
    },
    (err) => {
      shareLocationBtn.disabled = false;
      renderLocationUI();
      if (err.code === err.PERMISSION_DENIED) {
        locationStatus.textContent = "Location permission denied. Please type your Bengaluru area/address above.";
      } else {
        locationStatus.textContent = "Could not detect location. Please type your address above or try again.";
      }
    },
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
  );
});

clearLocationBtn.addEventListener("click", () => {
  sharedLocation = null;
  saveLocation();
  renderLocationUI();
  locationStatus.textContent = "Pinned location removed.";
});

// Event Listeners
document.addEventListener("click", (e) => {
  const jaadiBtn = e.target.closest(".add-item-btn");
  if (jaadiBtn) {
    const item = CATALOG.find((i) => i.id === jaadiBtn.dataset.id);
    if (item) {
      addToCart({
        key: item.id,
        name: item.name,
        unit: item.unit,
        price: item.price,
      });
    }
    return;
  }

  const pantryBtn = e.target.closest("[data-add-pantry]");
  if (pantryBtn) {
    const item = CATALOG.find((i) => i.id === pantryBtn.dataset.itemId);
    if (item) {
      const isTrial = currentPackSize === "100g";
      addToCart({
        key: `${item.id}-${currentPackSize}`,
        name: item.name,
        unit: isTrial ? "100g Trial (50% Off)" : "250g",
        price: isTrial ? item.price100 : item.price250,
      });
    }
    return;
  }

  const menuBtn = e.target.closest("[data-add-menu]");
  if (menuBtn) {
    const group = HOME_FOOD_GROUPS.find((g) => g.id === menuBtn.dataset.group);
    const item = group?.items.find((i) => i.id === menuBtn.dataset.addMenu);
    if (item) {
      addToCart({
        key: item.id,
        name: item.name,
        unit: "Fresh Plate",
        price: item.price,
      });
    }
    return;
  }

  const sizeBtn = e.target.closest(".size-btn");
  if (sizeBtn) {
    currentPackSize = sizeBtn.dataset.size;
    syncSizeToggleButtons();
    renderPantry();
    return;
  }

  const tabBtn = e.target.closest(".tab-btn");
  if (tabBtn) {
    activeCategory = tabBtn.dataset.category;
    document.querySelectorAll(".tab-btn").forEach((b) => {
      const active = b === tabBtn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderMenu();
    return;
  }

  const qtyBtn = e.target.closest("[data-qty]");
  if (qtyBtn) {
    updateQty(qtyBtn.dataset.qty, Number(qtyBtn.dataset.delta));
  }
});

pickleSearchInput.addEventListener("input", (e) => {
  pickleSearchQuery = e.target.value;
  renderPantry();
});

powderSearchInput.addEventListener("input", (e) => {
  powderSearchQuery = e.target.value;
  renderPantry();
});

menuSearch.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderMenu();
});

document.getElementById("activateTrialBtn").addEventListener("click", () => {
  currentPackSize = "100g";
  syncSizeToggleButtons();
  renderPantry();
  document.getElementById("pickles").scrollIntoView({ behavior: "smooth" });
  showToast("100g Half-Price Trial packs selected!");
});

// Dialog Open / Close
function openCart() {
  if (typeof cartDialog.showModal === "function") {
    cartDialog.showModal();
  } else {
    cartDialog.setAttribute("open", "");
  }
}
function closeCart() {
  if (typeof cartDialog.close === "function") {
    cartDialog.close();
  } else {
    cartDialog.removeAttribute("open");
  }
}
document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("mobileCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
cartDialog.addEventListener("click", (e) => {
  if (e.target === cartDialog) closeCart();
});

// WhatsApp / Copy / Clear
document.getElementById("whatsappOrderBtn").addEventListener("click", () => {
  if (cart.length === 0) return;
  const text = encodeURIComponent(buildOrderMessage());
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
});

document.getElementById("copyOrderBtn").addEventListener("click", async () => {
  if (cart.length === 0) return;
  const msg = buildOrderMessage();
  try {
    await navigator.clipboard.writeText(msg);
    showToast("Order summary & location copied!");
  } catch {
    showToast(`Call ${PHONE_NUMBER} to place your order`);
  }
});

document.getElementById("clearCartBtn").addEventListener("click", () => {
  cart = [];
  saveCart();
  updateCartUI();
  showToast("Order bag cleared");
});

// Graceful fallback if any remote photo cannot load (e.g. offline)
document.addEventListener(
  "error",
  (e) => {
    const img = e.target;
    if (img && img.tagName === "IMG" && img.dataset.fallback) {
      const fb = img.dataset.fallback;
      delete img.dataset.fallback;
      img.src = fb;
    }
  },
  true
);

// Initialize
document.getElementById("currentYear").textContent = new Date().getFullYear();
syncSizeToggleButtons();
renderPantry();
renderMenu();
renderLocationUI();
updateCartUI();
