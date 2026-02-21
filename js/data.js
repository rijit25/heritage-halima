export const defaultProducts = [
    // Boulangerie
    {
        id: 'msemen-lot',
        name: 'Lot de 5 Msemen',
        category: 'boulangerie',
        price: 10.00,
        description: 'Crêpe légèrement feuilletée à base de semoule fine. Traditionnellement cuite sur plaque de fonte.',
        image: './images/msemen-stack.png'
    },
    {
        id: 'baghrir-lot',
        name: 'Lot de 6 Baghrir',
        category: 'boulangerie',
        price: 9.00,
        description: 'La "crêpe mille trous". Légère et moelleuse, cuite d\'un seul côté.',
        image: './images/recette-de-crèpes-mille-trous.jpg'
    },
    {
        id: 'batbout-lot',
        name: 'Lot de 6 Batbouts',
        category: 'boulangerie',
        price: 8.00,
        description: 'Petit pain poêlé, moelleux et léger. Idéal pour accompagner les plats en sauce.',
        image: './images/batbout-2-edit2-740x490.jpg.webp'
    },
    // Plats
    {
        id: 'couscous-royal',
        name: 'Couscous Royal (Tradition Fassie)',
        category: 'plats',
        price: 18.00,
        description: 'Le plat de fête. Semoule roulée main, 7 légumes fondants, agneau tendre, poulet et merguez.',
        image: './images/couscous-royal.png'
    },
    {
        id: 'tajine-pruneaux',
        name: 'Tajine Agneau Pruneaux & Amandes',
        category: 'plats',
        price: 16.00,
        description: 'Un chef-d\'œuvre sucré-salé. Agneau confit, pruneaux caramélisés et amandes.',
        image: './images/IMG_1131-scaled.webp'
    },
    {
        id: 'briouates-poulet',
        name: 'Assortiment Briouates (6 pièces)',
        category: 'plats',
        price: 12.00,
        description: 'Feuilles de brick croustillantes, garniture poulet fermier citronné et vermicelles.',
        image: './images/3f3c8d5c001f7e8a6976f4466c231750.jpg'
    },
    // Pâtisseries
    {
        id: 'cornes-gazelle',
        name: 'Cornes de Gazelle (250g)',
        category: 'patisserie',
        price: 12.00,
        description: 'Pâte fine croustillante garnie d’une pâte d’amandes onctueuse et parfumée à la fleur d’oranger.',
        image: './images/Veritable-Recette-traditionnelle-des-cornes-de-Gazelle-marocaine.webp'
    },
    {
        id: 'chebakia',
        name: 'Chebakia (500g)',
        category: 'patisserie',
        price: 10.00,
        description: 'Infiniment mielleuse, parsemée de sésame grillé. Croquant et fondant.',
        image: './images/chebakia.jpg'
    },
    {
        id: 'makrout',
        name: 'Makrout (250g)',
        category: 'patisserie',
        price: 10.00,
        description: 'Texture friable et fondante à la semoule, fourrée de pâte de dattes et enrobée de miel.',
        image: './images/P1180949-800x1065.jpg'
    },
    {
        id: 'plateau-prestige',
        name: 'Plateau L\'Héritage (1kg)',
        category: 'patisserie',
        price: 45.00,
        description: 'Assortiment complet : Cornes de gazelle, Chebakia, Briouates, Ghriba et Fekkas.',
        image: './images/patisseries-assortment.png'
    }
];

export function getStoredProducts() {
    const stored = localStorage.getItem('halima_products');

    // Force refresh if data is old or contains placeholders/mock URLs
    if (stored && (stored.includes('placehold.co') || stored.includes('loremflickr.com'))) {
        localStorage.setItem('halima_products', JSON.stringify(defaultProducts));
        return defaultProducts;
    }

    if (stored) return JSON.parse(stored);

    // Initialize if empty
    localStorage.setItem('halima_products', JSON.stringify(defaultProducts));
    return defaultProducts;
}

export function saveProducts(products) {
    localStorage.setItem('halima_products', JSON.stringify(products));
}

export function getStoredPromo() {
    const stored = localStorage.getItem('halima_promo');
    return stored ? JSON.parse(stored) : {
        active: false,
        text: '',
        discount: 0,
        targetType: 'all', // all | category | product
        targetId: ''
    };
}

export function savePromo(promo) {
    localStorage.setItem('halima_promo', JSON.stringify(promo));
}
