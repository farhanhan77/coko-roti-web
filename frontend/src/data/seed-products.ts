export type ProductCategory =
    | "Roti Tawar"
    | "Roti Manis"
    | "Kue & Pastri"
    | "Suplai Mitra";

export interface Product {
    id: string;
    name: string;
    slug: string;
    category: ProductCategory;
    description: string;
    ingredients: string;
    allergens: string;
    weightGrams: number;
    priceIdr: number;
    imageUrl: string;
    isFeatured?: boolean;
}

export const PRODUCT_CATEGORIES: ("Semua" | ProductCategory)[] = [
    "Semua",
    "Roti Tawar",
    "Roti Manis",
    "Kue & Pastri",
    "Suplai Mitra",
];

export const SEED_PRODUCTS: Product[] = [
    {
        id: "prod-01",
        name: "Roti Tawar Kupas Lembut",
        slug: "roti-tawar-kupas-lembut",
        category: "Roti Tawar",
        description:
            "Roti tawar tanpa pinggiran dengan serat halus dan tekstur empuk, cocok untuk roti bakar maupun bekal sarapan.",
        ingredients:
            "Tepung terigu protein tinggi, air, susu bubuk full cream, mentega tawar, gula tebu, ragi alami, garam laut.",
        allergens: "Mengandung gluten dan susu.",
        weightGrams: 350,
        priceIdr: 15000,
        imageUrl: "/images/products/roti-tawar-kupas.jpg",
        isFeatured: true,
    },
    {
        id: "prod-02",
        name: "Roti Tawar Gandum Utuh",
        slug: "roti-tawar-gandum-utuh",
        category: "Roti Tawar",
        description:
            "Dipanggang menggunakan campuran gandum utuh berserat tinggi dengan aroma panggang khas dan rasa gurih alami.",
        ingredients:
            "Tepung gandum utuh, tepung terigu protein tinggi, madu hutan, minyak nabati, ragi, biji gandum panggang, garam.",
        allergens: "Mengandung gluten.",
        weightGrams: 400,
        priceIdr: 19000,
        imageUrl: "/images/products/roti-tawar-gandum.jpg",
    },
    {
        id: "prod-03",
        name: "Coko Lava Bun",
        slug: "coko-lava-bun",
        category: "Roti Manis",
        description:
            "Roti bun lembut berbalut taburan kakao dengan isian saus cokelat hitam lumer di bagian tengah.",
        ingredients:
            "Tepung terigu, cokelat hitam couverture (58% kakao), mentega, telur ayam segar, susu cair, bubuk kakao, gula, ragi.",
        allergens: "Mengandung gluten, telur, susu, dan lesitin kedelai.",
        weightGrams: 90,
        priceIdr: 11000,
        imageUrl: "/images/products/coko-lava-bun.jpg",
        isFeatured: true,
    },
    {
        id: "prod-04",
        name: "Roti Sobek Cokelat Keju",
        slug: "roti-sobek-cokelat-keju",
        category: "Roti Manis",
        description:
            "Roti sobek 6 potong dengan perpaduan pasta cokelat pekat dan keju cheddar parut gurih di setiap bagian.",
        ingredients:
            "Tepung terigu, pasta cokelat kakao, keju cheddar olahan, mentega, kuning telur, susu bubuk, gula, ragi.",
        allergens: "Mengandung gluten, telur, dan susu.",
        weightGrams: 280,
        priceIdr: 22000,
        imageUrl: "/images/products/roti-sobek.jpg",
        isFeatured: true,
    },
    {
        id: "prod-05",
        name: "Roti Krim Moka Klasik",
        slug: "roti-krim-moka-klasik",
        category: "Roti Manis",
        description:
            "Roti manis klasik beraroma kopi sangrai dengan olesan krim moka lembut dan taburan meses cokelat.",
        ingredients:
            "Tepung terigu, ekstrak kopi arabika, krim mentega, meses cokelat, telur, susu bubuk, gula halus, ragi.",
        allergens: "Mengandung gluten, telur, dan susu.",
        weightGrams: 85,
        priceIdr: 9500,
        imageUrl: "/images/products/roti-krim-moka.jpg",
    },
    {
        id: "prod-06",
        name: "Brownies Panggang Cokelat",
        slug: "brownies-panggang-cokelat",
        category: "Kue & Pastri",
        description:
            "Brownies panggang berkulit renyah mengilap dengan tekstur bagian dalam yang padat, lembap, dan pekat cokelat.",
        ingredients:
            "Cokelat batang hitam, mentega tawar, telur ayam, gula palem, tepung terigu protein sedang, bubuk kakao murni.",
        allergens: "Mengandung gluten, telur, dan susu.",
        weightGrams: 250,
        priceIdr: 32000,
        imageUrl: "/images/products/brownies.jpg",
        isFeatured: true,
    },
    {
        id: "prod-07",
        name: "Bolu Gulung Cokelat",
        slug: "bolu-gulung-cokelat",
        category: "Kue & Pastri",
        description:
            "Sponge cake cokelat berpori halus yang digulung bersama krim cokelat ganache lembut tanpa rasa enek.",
        ingredients:
            "Telur ayam segar, gula pasir, tepung terigu, bubuk kakao, mentega cair, cokelat ganache, susu kental.",
        allergens: "Mengandung gluten, telur, dan susu.",
        weightGrams: 300,
        priceIdr: 28000,
        imageUrl: "/images/products/bolu-gulung.jpg",
    },
    {
        id: "prod-08",
        name: "Paket Burger Bun Wijen (Isi 12)",
        slug: "paket-burger-bun-wijen",
        category: "Suplai Mitra",
        description:
            "Roti burger berdiameter 10 cm bertabur wijen putih panggang, kokoh menahan saus dan patty untuk kebutuhan kafe.",
        ingredients:
            "Tepung terigu protein tinggi, biji wijen putih, mentega, gula, susu bubuk, ragi instan, garam.",
        allergens: "Mengandung gluten, wijen, dan susu.",
        weightGrams: 720,
        priceIdr: 36000,
        imageUrl: "/images/products/burger-bun.jpg",
    },
];

export function formatRupiah(amount: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(amount);
}