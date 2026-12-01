export type MenuCategoryId =
  | 'non-coffee'
  | 'coffee'
  | 'special-sandwich'
  | 'roti-bakar'
  | 'cemilan'
  | 'makanan';

export type CoffeeTemp = 'ice' | 'hot';

export interface MenuAddon {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  categoryLabel: string;
  temp?: CoffeeTemp;
  price: number;
  description: string;
  variants?: string[];
  addons?: MenuAddon[];
  isSignature?: boolean;
  imageUrl: string | null;
  imageAlt: string;
}

export interface PairingCombo {
  id: string;
  title: string;
  subtitle: string;
  items: { itemId: string; label: string; variant?: string }[];
  totalPrice: number;
}

export const CATEGORY_TABS: { id: 'all' | MenuCategoryId; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'non-coffee', label: 'Non Coffee' },
  { id: 'special-sandwich', label: 'Special Sandwich' },
  { id: 'roti-bakar', label: 'Roti Bakar' },
  { id: 'cemilan', label: 'Cemilan' },
  { id: 'makanan', label: 'Makanan' },
];

export function formatPrice(price: number): string {
  return `${Math.round(price / 1000)}k`;
}

export function formatRupiah(price: number): string {
  return `Rp ${price.toLocaleString('id-ID')}`;
}

export const MENU_ITEMS: MenuItem[] = [
  // =========================================================
  // NON COFFEE (6)
  // =========================================================
  {
    id: 'saraba',
    name: 'Saraba',
    category: 'non-coffee',
    categoryLabel: 'Non Coffee',
    price: 15000,
    description:
      'Minuman jahe hangat khas Makassar dengan gula aren dan susu kental yang menenangkan tenggorokan.',
    isSignature: true,
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Saraba.jpg/960px-Saraba.jpg',
    imageAlt: 'Segelas Saraba jahe hangat dengan gula aren di BarQ Coffee',
  },
  {
    id: 'choco-latte',
    name: 'Choco Latte',
    category: 'non-coffee',
    categoryLabel: 'Non Coffee',
    price: 20000,
    description:
      'Coklat pekat berpadu susu segar yang lembut dengan manis seimbang untuk penyuka minuman non-kopi.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Hot_Chocolates.jpg/960px-Hot_Chocolates.jpg',
    imageAlt: 'Choco Latte coklat pekat lembut di cangkir',
  },
  {
    id: 'dirty-choco',
    name: 'Dirty Choco',
    category: 'non-coffee',
    categoryLabel: 'Non Coffee',
    price: 20000,
    description:
      'Susu dingin berlapis saus coklat pekat di atasnya untuk sensasi creamy sekaligus bold.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Iced_White_Mocha_in_a_Glass_Jug.jpg/960px-Iced_White_Mocha_in_a_Glass_Jug.jpg',
    imageAlt: 'Dirty Choco dingin berlapis susu dan coklat pekat',
  },
  {
    id: 'tea',
    name: 'Tea',
    category: 'non-coffee',
    categoryLabel: 'Non Coffee',
    price: 15000,
    description:
      'Seduhan teh pilihan yang ringan dan menyegarkan sebagai teman makan siang maupun sore.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/ES_TEH_MANIS.jpg/960px-ES_TEH_MANIS.jpg',
    imageAlt: 'Segelas teh segar dingin di BarQ Coffee',
  },
  {
    id: 'wedang',
    name: 'Wedang',
    category: 'non-coffee',
    categoryLabel: 'Non Coffee',
    price: 15000,
    description:
      'Racikan rempah hangat tradisional untuk menghangatkan badan saat malam atau cuaca hujan.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Ginger_tea-01.jpg/960px-Ginger_tea-01.jpg',
    imageAlt: 'Wedang rempah jahe hangat dalam cangkir',
  },
  {
    id: 'jahe-gula-aren',
    name: 'Jahe Gula Aren',
    category: 'non-coffee',
    categoryLabel: 'Non Coffee',
    price: 15000,
    description:
      'Pedas alami jahe segar berpadu manis karamel gula aren murni tanpa rasa pahit berlebihan.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Bandrek_Bandung.JPG/960px-Bandrek_Bandung.JPG',
    imageAlt: 'Minuman Jahe Gula Aren hangat khas Nusantara',
  },

  // =========================================================
  // COFFEE — ICE (11)
  // =========================================================
  {
    id: 'kopi-susu-barq',
    name: 'Kopi Susu Barq',
    category: 'coffee',
    categoryLabel: 'Coffee · Ice',
    temp: 'ice',
    price: 20000,
    description:
      'Racikan andalan BarQ dari espresso house blend, susu segar, dan gula aren dengan akhir rasa bersih.',
    isSignature: true,
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Es_kopi_susu_kekinian_di_Sukapura.jpg/960px-Es_kopi_susu_kekinian_di_Sukapura.jpg',
    imageAlt: 'Es Kopi Susu Barq signature dalam gelas dingin',
  },
  {
    id: 'kopi-susu-creamy',
    name: 'Kopi Susu Creamy',
    category: 'coffee',
    categoryLabel: 'Coffee · Ice',
    temp: 'ice',
    price: 25000,
    description:
      'Versi lebih lembut dan tebal dari kopi susu klasik dengan tekstur creamy yang tahan hingga es mencair.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Iced_Coffee_Cream_Latte_-_CK_Bistro_2024-06-23.jpg/960px-Iced_Coffee_Cream_Latte_-_CK_Bistro_2024-06-23.jpg',
    imageAlt: 'Kopi Susu Creamy dingin bertekstur lembut',
  },
  {
    id: 'dirty-latte',
    name: 'Dirty Latte',
    category: 'coffee',
    categoryLabel: 'Coffee · Ice',
    temp: 'ice',
    price: 20000,
    description:
      'Shot espresso panas dituang langsung ke atas susu dingin sehingga rasa kopi terasa pekat di tegukan awal.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Iced_latte_-_Trading_Post_Coffee_Roasters_2024-06-21.jpg/960px-Iced_latte_-_Trading_Post_Coffee_Roasters_2024-06-21.jpg',
    imageAlt: 'Dirty Latte dengan lapisan espresso dan susu dingin',
  },
  {
    id: 'mont-blanc',
    name: 'Mont Blanc',
    category: 'coffee',
    categoryLabel: 'Coffee · Ice',
    temp: 'ice',
    price: 25000,
    description:
      'Kopi hitam dingin beraroma sitrus tipis yang ditutup krim kocok manis lembut di atasnya.',
    isSignature: true,
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Einsp%C3%A4nner_mit_Schlag_und_Dekorhippe.jpg/960px-Einsp%C3%A4nner_mit_Schlag_und_Dekorhippe.jpg',
    imageAlt: 'Mont Blanc kopi dingin dengan lapisan krim lembut di atas',
  },
  {
    id: 'lemon-coffee',
    name: 'Lemon Coffee',
    category: 'coffee',
    categoryLabel: 'Coffee · Ice',
    temp: 'ice',
    price: 20000,
    description:
      'Espresso dingin dipadukan perasan lemon segar untuk rasa asam-pahit yang langsung menyegarkan.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Iced_black_coffee_with_lemon%2C_Hung_Lee_Restaurant%2C_Kowloon%2C_Hong_Kong_-_20130811.JPG/960px-Iced_black_coffee_with_lemon%2C_Hung_Lee_Restaurant%2C_Kowloon%2C_Hong_Kong_-_20130811.JPG',
    imageAlt: 'Lemon Coffee dingin dengan irisan lemon segar',
  },
  {
    id: 'americano',
    name: 'Americano',
    category: 'coffee',
    categoryLabel: 'Coffee · Ice',
    temp: 'ice',
    price: 15000,
    description:
      'Espresso ganda dengan air dingin dan es batu, bersih tanpa gula untuk fokus kerja seharian.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Iced_americano.jpg/960px-Iced_americano.jpg',
    imageAlt: 'Iced Americano hitam segar dengan es batu',
  },
  {
    id: 'americano-peach',
    name: 'Americano Peach',
    category: 'coffee',
    categoryLabel: 'Coffee · Ice',
    temp: 'ice',
    price: 25000,
    description:
      'Kopi hitam dingin dengan aroma manis buah persik yang ringan dan mudah dinikmati.',
    imageUrl: null,
    imageAlt: 'Americano Peach dingin khas BarQ Coffee',
  },
  {
    id: 'americano-sunrise',
    name: 'Americano Sunrise',
    category: 'coffee',
    categoryLabel: 'Coffee · Ice',
    temp: 'ice',
    price: 25000,
    description:
      'Kombinasi espresso dingin dan jeruk segar yang cerah di gelas maupun di rasa.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Espresso_Sunrise.jpg/960px-Espresso_Sunrise.jpg',
    imageAlt: 'Americano Sunrise berlapis espresso dan jeruk segar',
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew',
    category: 'coffee',
    categoryLabel: 'Coffee · Ice',
    temp: 'ice',
    price: 20000,
    description:
      'Ekstraksi lambat berjam-jam dengan tingkat keasaman rendah dan karakter rasa coklat kacang yang halus.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Nitro_Cold_Brew.jpg/960px-Nitro_Cold_Brew.jpg',
    imageAlt: 'Cold Brew kopi dingin berkarakter halus',
  },
  {
    id: 'japanese',
    name: 'Japanese',
    category: 'coffee',
    categoryLabel: 'Coffee · Ice',
    temp: 'ice',
    price: 20000,
    description:
      'Metode seduh manual langsung ke atas es batu untuk mempertahankan aroma bunga dan keasaman cerah.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Japanese_Iced_Coffee.jpg/960px-Japanese_Iced_Coffee.jpg',
    imageAlt: 'Japanese Iced Coffee seduh manual di atas es',
  },
  {
    id: 'japanese-white',
    name: 'Japanese White',
    category: 'coffee',
    categoryLabel: 'Coffee · Ice',
    temp: 'ice',
    price: 25000,
    description:
      'Seduhan manual dingin bergaya Japanese yang dipadukan sentuhan susu lembut tanpa menutupi karakter biji kopi.',
    imageUrl: null,
    imageAlt: 'Japanese White kopi seduh manual dingin dengan susu',
  },

  // =========================================================
  // COFFEE — HOT (5)
  // =========================================================
  {
    id: 'tubruk',
    name: 'Tubruk',
    category: 'coffee',
    categoryLabel: 'Coffee · Hot',
    temp: 'hot',
    price: 10000,
    description:
      'Seduhan kopi bubuk giling segar paling jujur dengan aroma kuat dan harga paling ramah di meja.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Kopi_Tubruk_Jakarta.jpg/960px-Kopi_Tubruk_Jakarta.jpg',
    imageAlt: 'Secangkir Kopi Tubruk panas klasik Indonesia',
  },
  {
    id: 'pour-over',
    name: 'Pour Over',
    category: 'coffee',
    categoryLabel: 'Coffee · Hot',
    temp: 'hot',
    price: 20000,
    description:
      'Kopi saring seduh tangan hangat dengan karakter rasa bersih, ringan, dan jernih.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Coffee_pour_over_using_Hario_cone.jpg/960px-Coffee_pour_over_using_Hario_cone.jpg',
    imageAlt: 'Seduhan kopi manual Pour Over dengan dripper kerucut',
  },
  {
    id: 'vietnamese',
    name: 'Vietnamese',
    category: 'coffee',
    categoryLabel: 'Coffee · Hot',
    temp: 'hot',
    price: 20000,
    description:
      'Tetesan phin klasik dengan kopi pekat dan susu kental manis yang kental, hangat, dan mantap.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Vietnamese_Coffee_in_Da_Lat.jpg/960px-Vietnamese_Coffee_in_Da_Lat.jpg',
    imageAlt: 'Vietnamese coffee diseduh menggunakan phin klasik',
  },
  {
    id: 'cappucino',
    name: 'Cappucino',
    category: 'coffee',
    categoryLabel: 'Coffee · Hot',
    temp: 'hot',
    price: 20000,
    description:
      'Perbandingan seimbang antara espresso, susu kukus hangat, dan buih halus di atas cangkir.',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/9/9f/Cappuccino_latte_art_2006-04-14.jpg',
    imageAlt: 'Cappucino hangat dengan buih susu halus',
  },
  {
    id: 'kopi-jahe',
    name: 'Kopi Jahe',
    category: 'coffee',
    categoryLabel: 'Coffee · Hot',
    temp: 'hot',
    price: 18000,
    description:
      'Kopi hitam hangat yang diperkaya aroma jahe geprek untuk menemani obrolan malam.',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/c/c0/Kopi_Jahe_Betawi.jpg',
    imageAlt: 'Kopi Jahe hangat khas Nusantara',
  },

  // =========================================================
  // SPECIAL SANDWICH (1)
  // =========================================================
  {
    id: 'roti-barq',
    name: 'Roti BarQ',
    category: 'special-sandwich',
    categoryLabel: 'Special Sandwich',
    price: 20000,
    description:
      'Sandwich spesial panggang hangat khas BarQ dengan isian gurih melimpah yang pas mengganjal lapar.',
    isSignature: true,
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Club-sandwich.jpg/960px-Club-sandwich.jpg',
    imageAlt: 'Roti BarQ Special Sandwich panggang berlapis isian gurih',
  },

  // =========================================================
  // ROTI BAKAR (2)
  // =========================================================
  {
    id: 'roti-asin',
    name: 'Roti Asin',
    category: 'roti-bakar',
    categoryLabel: 'Roti Bakar',
    price: 20000,
    description:
      'Roti bakar mentega garing di luar dengan isian gurih pilihan yang dibuat hangat saat dipesan.',
    variants: ['Kornet', 'Telur', 'Keju'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Grilled_cheese_sandwich_with_roasted_tomato_soup.jpg/960px-Grilled_cheese_sandwich_with_roasted_tomato_soup.jpg',
    imageAlt: 'Roti Asin bakar garing isi kornet, telur, atau keju',
  },
  {
    id: 'roti-manis',
    name: 'Roti Manis',
    category: 'roti-bakar',
    categoryLabel: 'Roti Bakar',
    price: 15000,
    description:
      'Roti panggang hangat dengan delapan pilihan olesan manis favorit dari srikaya hingga gula aren kayu manis.',
    variants: [
      'Enten',
      'Durian',
      'Srikaya',
      'Coklat',
      'Kacang',
      'Blueberry',
      'Strawberry',
      'Gula Aren Kayu Manis',
    ],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Roti_bakar.png/960px-Roti_bakar.png',
    imageAlt: 'Roti Manis bakar hangat dengan olesan favorit',
  },

  // =========================================================
  // CEMILAN (6)
  // =========================================================
  {
    id: 'risoles',
    name: 'Risoles',
    category: 'cemilan',
    categoryLabel: 'Cemilan',
    price: 15000,
    description:
      'Kulit renyah keemasan dengan pilihan isian gurih maupun manis mulai dari ragut hingga pisang ijo.',
    variants: ['Ragut', 'Bolognese', 'Cheese', 'Pisang Ijo', 'Nanas Madu'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Risol.jpg/960px-Risol.jpg',
    imageAlt: 'Risoles goreng renyah dengan beragam isian',
  },
  {
    id: 'tahu-baso',
    name: 'Tahu Baso',
    category: 'cemilan',
    categoryLabel: 'Cemilan',
    price: 15000,
    description:
      'Tahu lembut berisi adonan daging bakso kenyal, disajikan hangat untuk teman ngopi sore.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Tahu_bakso.jpg/960px-Tahu_bakso.jpg',
    imageAlt: 'Tahu Baso hangat siap santap',
  },
  {
    id: 'singkong-sambal-mangga',
    name: 'Singkong Sambal Mangga',
    category: 'cemilan',
    categoryLabel: 'Cemilan',
    price: 15000,
    description:
      'Singkong goreng empuk di dalam dan renyah di luar, dicocol sambal mangga muda yang pedas segar.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Fried_cassava_in_Indonesia.jpg/960px-Fried_cassava_in_Indonesia.jpg',
    imageAlt: 'Singkong goreng hangat khas Indonesia dengan sambal mangga',
  },
  {
    id: 'wonton-bites',
    name: 'Wonton Bites',
    category: 'cemilan',
    categoryLabel: 'Cemilan',
    price: 18000,
    description:
      'Pangsit goreng renyah sekali suap dengan isian gurih untuk camilan berbagi di meja.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Pangsit_Goreng_GM.jpg/960px-Pangsit_Goreng_GM.jpg',
    imageAlt: 'Wonton Bites pangsit goreng renyah',
  },
  {
    id: 'cheesy-loaded-fries',
    name: 'Cheesy Loaded Fries',
    category: 'cemilan',
    categoryLabel: 'Cemilan',
    price: 20000,
    description:
      'Kentang goreng renyah disiram saus keju kental yang gurih untuk dimakan ramai-ramai.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/LoadedCheeseFries_C2Cafe_Mumbai.jpg/960px-LoadedCheeseFries_C2Cafe_Mumbai.jpg',
    imageAlt: 'Cheesy Loaded Fries dengan siraman saus keju',
  },
  {
    id: 'bala-bala',
    name: 'Bala Bala',
    category: 'cemilan',
    categoryLabel: 'Cemilan',
    price: 15000,
    description:
      'Gorengan sayur renyah hangat yang selalu klop disantap bareng kopi tubruk atau teh manis.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Bala-bala_1.jpg/960px-Bala-bala_1.jpg',
    imageAlt: 'Bala Bala gorengan sayur hangat khas Nusantara',
  },

  // =========================================================
  // MAKANAN (7)
  // =========================================================
  {
    id: 'mie-tek-tek',
    name: 'Mie Tek-Tek',
    category: 'makanan',
    categoryLabel: 'Makanan',
    price: 25000,
    description:
      'Mie rumahan dimasak dengan bumbu bawang, kecap, dan sayuran beraroma wajan panas.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Mi_goreng_tek-tek.JPG/960px-Mi_goreng_tek-tek.JPG',
    imageAlt: 'Sepiring Mie Tek-Tek hangat berbumbu gurih',
  },
  {
    id: 'nasi-goreng',
    name: 'Nasi Goreng',
    category: 'makanan',
    categoryLabel: 'Makanan',
    price: 25000,
    description:
      'Nasi goreng berbumbu kuat dengan tiga pilihan karakter rasa: Rempah, Makassar, atau Cikur.',
    variants: ['Rempah', 'Makassar', 'Cikur'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Nasi_goreng_2.jpg/960px-Nasi_goreng_2.jpg',
    imageAlt: 'Nasi Goreng Indonesia dengan varian Rempah, Makassar, atau Cikur',
  },
  {
    id: 'nasi-ayam-goreng-rempah',
    name: 'Nasi Ayam Goreng Rempah',
    category: 'makanan',
    categoryLabel: 'Makanan',
    price: 30000,
    description:
      'Nasi hangat dengan ayam goreng bumbu rempah meresap hingga ke tulang dan kremesan gurih.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Ayam_Goreng_Kremes.jpg/960px-Ayam_Goreng_Kremes.jpg',
    imageAlt: 'Nasi Ayam Goreng Rempah dengan kremesan gurih',
  },
  {
    id: 'nasi-hainan-ayam-goreng-hongkong',
    name: 'Nasi Hainan Ayam Goreng Hongkong',
    category: 'makanan',
    categoryLabel: 'Makanan',
    price: 35000,
    description:
      'Nasi kaldu jahe aromatik dipasangkan ayam goreng renyah gaya Hongkong yang gurih dan mengenyangkan.',
    isSignature: true,
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Hainanese_Chicken_Rice.jpg/960px-Hainanese_Chicken_Rice.jpg',
    imageAlt: 'Nasi Hainan dengan Ayam Goreng Hongkong di BarQ Coffee',
  },
  {
    id: 'cuankie',
    name: 'Cuankie',
    category: 'makanan',
    categoryLabel: 'Makanan',
    price: 15000,
    description:
      'Kuah kaldu hangat dengan bakso, tahu, dan siomay kering, bisa ditambah ekstra Indomie Kuah atau Telur.',
    addons: [
      { id: 'indomie-kuah', name: 'Indomie Kuah', price: 5000 },
      { id: 'telur', name: 'Telur', price: 5000 },
    ],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Cuanki_Bandung.jpg/960px-Cuanki_Bandung.jpg',
    imageAlt: 'Semangkuk Cuankie hangat dengan kuah kaldu gurih',
  },
  {
    id: 'seblak',
    name: 'Seblak',
    category: 'makanan',
    categoryLabel: 'Makanan',
    price: 20000,
    description:
      'Seblak kencur pedas gurih dengan pilihan racikan Ala Icel, Jadul, Rafael, atau Makaroni.',
    variants: ['Ala Icel', 'Jadul', 'Rafael', 'Makaroni'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Seblak_2.jpg/960px-Seblak_2.jpg',
    imageAlt: 'Semangkuk Seblak pedas kencur dengan aneka varian',
  },
  {
    id: 'mie-goreng-telur-asin-spesial',
    name: 'Mie Goreng Telur Asin Spesial',
    category: 'makanan',
    categoryLabel: 'Makanan',
    price: 25000,
    description:
      'Mie goreng kenyal berbalut saus telur asin yang gurih dan creamy untuk makan malam memuaskan.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Mi_Goreng_GM.jpg/960px-Mi_Goreng_GM.jpg',
    imageAlt: 'Mie Goreng Telur Asin Spesial hangat',
  },
];

export const SIGNATURE_ITEMS: MenuItem[] = MENU_ITEMS.filter(
  (item) => item.isSignature
);

export const PAIRING_COMBOS: PairingCombo[] = [
  {
    id: 'combo-pagi-barq',
    title: 'Kombo Pagi BarQ',
    subtitle:
      'Pas buat sarapan cepat atau mulai kerja di kafe: kopi susu signature bertemu sandwich panggang hangat.',
    items: [
      { itemId: 'kopi-susu-barq', label: 'Kopi Susu Barq' },
      { itemId: 'roti-barq', label: 'Roti BarQ' },
    ],
    totalPrice: 40000,
  },
  {
    id: 'combo-hangat-sore',
    title: 'Hangat Rempah Sore',
    subtitle:
      'Pilihan tanpa kafein saat hujan turun: manis pedas Saraba ditemani renyahnya singkong sambal mangga.',
    items: [
      { itemId: 'saraba', label: 'Saraba' },
      { itemId: 'singkong-sambal-mangga', label: 'Singkong Sambal Mangga' },
    ],
    totalPrice: 30000,
  },
  {
    id: 'combo-santai-malam',
    title: 'Seduhan Santai',
    subtitle:
      'Kopi seduh dingin Japanese yang cerah dipadukan risoles ragut renyah untuk ngobrol panjang.',
    items: [
      { itemId: 'japanese', label: 'Japanese' },
      { itemId: 'risoles', label: 'Risoles (Ragut)', variant: 'Ragut' },
    ],
    totalPrice: 35000,
  },
];
