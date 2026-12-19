export interface ProductItem {
    id: string;
    name: string;
    category: string;
    price: number;
    unit: string;
    rating: string;
    shortDesc: string;
    fullDesc: string;
    ingredients: string[];
    image: string;
}

export const PRODUCTS: ProductItem[] = [
    {
        id: "coko-lava-bun",
        name: "Coko Lava Signature",
        category: "roti-manis",
        price: 12000,
        unit: "pcs",
        rating: "4.9",
        shortDesc: "Roti lembut isi cokelat lumer pekat dengan taburan bubuk kakao.",
        fullDesc:
            "Adonan brioche lembut yang dipanggang hingga keemasan dengan isian ganache cokelat hitam Belgia yang lumer saat hangat.",
        ingredients: ["Tepung Protein Tinggi", "Dark Chocolate 65%", "Mentega Asli", "Susu Segar"],
        image: "/images/products/coko-lava-bun.jpg",
    },
    {
        id: "roti-tawar-kupas",
        name: "Roti Tawar Kupas Susu",
        category: "roti-tawar",
        price: 18000,
        unit: "pack (10 slice)",
        rating: "4.8",
        shortDesc: "Serat halus dan lembap tanpa pinggiran, cocok untuk sarapan keluarga.",
        fullDesc:
            "Dipanggang menggunakan metode Yudane agar kelembapan alami roti bertahan hingga 3 hari tanpa bahan pengawet.",
        ingredients: ["Tepung Gandum", "Susu Bubuk Full Cream", "Mentega", "Ragi Alami"],
        image: "/images/products/roti-tawar-kupas.jpg",
    },
    {
        id: "roti-sobek-cokelat",
        name: "Roti Sobek Cokelat Keju",
        category: "roti-manis",
        price: 28000,
        unit: "box (9 potong)",
        rating: "4.9",
        shortDesc: "Kombinasi pasta cokelat pekat dan parutan keju cheddar melimpah.",
        fullDesc:
            "Sembilan bagian roti sobek empuk dengan dua varian isian favorit dalam satu kotak hangat.",
        ingredients: ["Tepung Terigu", "Cokelat Pasta", "Keju Cheddar", "Kuning Telur"],
        image: "/images/products/roti-sobek.jpg",
    },
    {
        id: "butter-croissant",
        name: "French Butter Croissant",
        category: "pastry",
        price: 16000,
        unit: "pcs",
        rating: "4.9",
        shortDesc: "Lapisan renyah beraroma mentega asli dengan rongga sarang lebah.",
        fullDesc:
            "Proses laminasi 27 lapisan menggunakan mentega fermentasi untuk menghasilkan tekstur luar renyah dan dalam lembut.",
        ingredients: ["Unsalted Butter", "Tepung Prancis", "Gula Tebu", "Garam Laut"],
        image: "/images/products/croissant.jpg",
    },
    {
        id: "roti-tawar-gandum",
        name: "Roti Tawar Gandum Utuh",
        category: "roti-tawar",
        price: 22000,
        unit: "pack (10 slice)",
        rating: "4.8",
        shortDesc: "Kaya serat dengan campuran biji gandum utuh dan madu hutan.",
        fullDesc:
            "Pilihan tepat untuk menu diet sehat dan roti panggang dengan indeks glikemik lebih rendah.",
        ingredients: ["Whole Wheat Flour", "Madu Murni", "Oat", "Minyak Zaitun"],
        image: "/images/products/roti-tawar-gandum.jpg",
    },
    {
        id: "fudgy-brownies",
        name: "Fudgy Almond Brownies",
        category: "cake-brownies",
        price: 45000,
        unit: "box (20x10 cm)",
        rating: "5.0",
        shortDesc: "Tekstur padat fudgy dengan lapisan shiny crust dan kacang almond.",
        fullDesc:
            "Dipanggang perlahan agar bagian dalamnya tetap lembap pekat dengan potongan kacang almond panggang di atasnya.",
        ingredients: ["Couverture Chocolate", "Mentega", "Telur Ayam Kampung", "Almond Slice"],
        image: "/images/products/brownies.jpg",
    },
    {
        id: "roti-krim-moka",
        name: "Roti Jadul Krim Moka",
        category: "roti-manis",
        price: 11000,
        unit: "pcs",
        rating: "4.7",
        shortDesc: "Olesan krim moka klasik dengan taburan meses cokelat renyah.",
        fullDesc:
            "Resep klasik sejak hari pertama dapur Coko Roti berdiri, menggunakan ekstrak kopi sangrai asli.",
        ingredients: ["Tepung Terigu", "Krim Mentega Moka", "Meses Cokelat", "Susu"],
        image: "/images/products/roti-krim-moka.jpg",
    },
    {
        id: "sesame-burger-bun",
        name: "Brioche Burger Bun (Mitra)",
        category: "suplai-mitra",
        price: 25000,
        unit: "pack (6 pcs)",
        rating: "4.9",
        shortDesc: "Roti burger kokoh namun empuk, tidak mudah hancur terkena saus.",
        fullDesc:
            "Diformulasikan khusus untuk kebutuhan kedai burger dan kafe agar tetap kokoh menopang patty dan saus panas.",
        ingredients: ["Tepung Protein Tinggi", "Mentega", "Telur", "Wijen Putih"],
        image: "/images/products/burger-bun.jpg",
    },
];