

const CATEGORIES = {
    't-shirts': 'T-Shirts',
    'shorts':   'Shorts',
    'shirts':   'Shirts',
    'jeans':    'Jeans',
    'jackets':  'Jackets'
};

const STYLES = ['Casual', 'Formal', 'Party', 'Gym'];

const SIZES = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];

const COLORS = {
    green:   { name: 'Green',   hex: '#4ade80' },
    red:     { name: 'Red',     hex: '#ef4444' },
    orange:  { name: 'Orange',  hex: '#fb923c' },
    yellow:  { name: 'Yellow',  hex: '#facc15' },
    blue:    { name: 'Blue',    hex: '#3b82f6' },
    purple:  { name: 'Purple',  hex: '#a855f7' },
    pink:    { name: 'Pink',    hex: '#ff6ad5' },
    black:   { name: 'Black',   hex: '#111111' },
    white:   { name: 'White',   hex: '#ffffff' },
    gray:    { name: 'Gray',    hex: '#9ca3af' },
    brown:   { name: 'Brown',   hex: '#92400e' }
};

const PRODUCTS = [
    {
        id: 1,
        name: 'One Life Graphic T-shirt',
        category: 't-shirts',
        style: 'Casual',
        price: 159,
        oldPrice: 212,
        discountPercent: 25,
        rating: 4.5,
        colors: ['black', 'orange', 'blue'],
        sizes: ['S', 'M', 'L', 'XL'],
        description: 'This graphic t-shirt is made from a comparatively heavy cotton, with a structured silhouette. It is designed to keep its shape even after many washes, and the bold print is set off by the contrasting colours.',
        images: ['image/homepage_7.jpg', 'image/homepage_2.png', 'image/homepage_5.jpg', 'image/homepage_6.jpg']
    },
    {
        id: 2,
        name: 'T-shirt with Tape Details',
        category: 't-shirts',
        style: 'Casual',
        price: 120,
        oldPrice: null,
        discountPercent: 0,
        rating: 4.5,
        colors: ['white', 'gray', 'black'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        description: 'A clean everyday t-shirt with subtle tape detailing along the shoulders. Made of 100% organic cotton for a soft, breathable feel that lasts all day.',
        images: ['image/homepage_2.png', 'image/homepage_7.jpg', 'image/homepage_1.jpg', 'image/homepage_5.jpg']
    },
    {
        id: 3,
        name: 'Skinny Fit Jeans',
        category: 'jeans',
        style: 'Casual',
        price: 208,
        oldPrice: 260,
        discountPercent: 20,
        rating: 3.5,
        colors: ['blue', 'black', 'gray'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        description: 'Classic skinny-fit jeans with a little stretch for comfort. A timeless five-pocket design that pairs with everything in your wardrobe.',
        images: ['image/homepage_3.jpg', 'image/homepage_9.jpg', 'image/homepage_4.jpg', 'image/homepage_6.jpg']
    },
    {
        id: 4,
        name: 'Checkered Shirt',
        category: 'shirts',
        style: 'Casual',
        price: 180,
        oldPrice: null,
        discountPercent: 0,
        rating: 4.5,
        colors: ['red', 'blue', 'green', 'black'],
        sizes: ['S', 'M', 'L', 'XL'],
        description: 'A relaxed checkered shirt woven from soft cotton flannel. Layer it over a tee or wear it buttoned up — either way it looks effortless.',
        images: ['image/homepage_4.jpg', 'image/homepage_6.jpg', 'image/homepage_3.jpg', 'image/homepage_5.jpg']
    },
    {
        id: 5,
        name: 'Sleeve Striped T-shirt',
        category: 't-shirts',
        style: 'Gym',
        price: 130,
        oldPrice: 160,
        discountPercent: 30,
        rating: 4.5,
        colors: ['black', 'white', 'orange', 'blue'],
        sizes: ['XS', 'S', 'M', 'L'],
        description: 'Sporty sleeve-striped t-shirt cut from moisture-wicking jersey. Light, breathable and ready for an active day.',
        images: ['image/homepage_5.jpg', 'image/homepage_2.png', 'image/homepage_7.jpg', 'image/homepage_8.jpg']
    },
    {
        id: 6,
        name: 'Vertical Striped Shirt',
        category: 'shirts',
        style: 'Formal',
        price: 212,
        oldPrice: null,
        discountPercent: 0,
        rating: 5.0,
        colors: ['blue', 'white', 'purple'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        description: 'A sharp vertical-striped shirt with a modern slim cut. The elongating pattern and crisp cotton make it a smart-casual staple.',
        images: ['image/homepage_6.jpg', 'image/homepage_4.jpg', 'image/homepage_3.jpg', 'image/homepage_9.jpg']
    },
    {
        id: 7,
        name: 'Courage Graphic T-shirt',
        category: 't-shirts',
        style: 'Party',
        price: 145,
        oldPrice: null,
        discountPercent: 0,
        rating: 4.0,
        colors: ['black', 'red', 'yellow'],
        sizes: ['S', 'M', 'L', 'XL'],
        description: 'Make a statement with the Courage graphic tee. Bold chest print on a heavyweight cotton body that holds its shape wash after wash.',
        images: ['image/homepage_7.jpg', 'image/homepage_2.png', 'image/homepage_5.jpg', 'image/homepage_1.jpg']
    },
    {
        id: 8,
        name: 'Loose Fit Bermuda Shorts',
        category: 'shorts',
        style: 'Casual',
        price: 80,
        oldPrice: null,
        discountPercent: 0,
        rating: 3.0,
        colors: ['brown', 'gray', 'black', 'blue'],
        sizes: ['S', 'M', 'L', 'XL'],
        description: 'Relaxed loose-fit bermuda shorts with a knee-length cut. Deep pockets and a soft cotton blend make them perfect for warm days.',
        images: ['image/homepage_8.jpg', 'image/homepage_9.jpg', 'image/homepage_3.jpg', 'image/homepage_6.jpg']
    },
    {
        id: 9,
        name: 'Faded Skinny Jeans',
        category: 'jeans',
        style: 'Casual',
        price: 210,
        oldPrice: null,
        discountPercent: 0,
        rating: 4.5,
        colors: ['blue', 'gray', 'black'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        description: 'Faded-wash skinny jeans with a vintage touch. The mid-stretch denim hugs your figure without restricting movement.',
        images: ['image/homepage_9.jpg', 'image/homepage_3.jpg', 'image/homepage_6.jpg', 'image/homepage_4.jpg']
    },
    {
        id: 10,
        name: 'Polo Sport T-shirt',
        category: 't-shirts',
        style: 'Gym',
        price: 95,
        oldPrice: 130,
        discountPercent: 27,
        rating: 4.0,
        colors: ['green', 'white', 'black', 'blue'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        description: 'A breathable pique-knit polo with athletic details. Designed to move with you from the court to the street.',
        images: ['image/homepage_5.jpg', 'image/homepage_8.jpg', 'image/homepage_2.png', 'image/homepage_7.jpg']
    },
    {
        id: 11,
        name: 'Oxford Button Shirt',
        category: 'shirts',
        style: 'Formal',
        price: 175,
        oldPrice: null,
        discountPercent: 0,
        rating: 4.5,
        colors: ['white', 'blue', 'pink'],
        sizes: ['S', 'M', 'L', 'XL'],
        description: 'The essential Oxford button-down. A crisp collar and durable weave make it equally at home in the office or on the weekend.',
        images: ['image/homepage_4.jpg', 'image/homepage_6.jpg', 'image/homepage_3.jpg', 'image/homepage_9.jpg']
    },
    {
        id: 12,
        name: 'Cargo Tech Shorts',
        category: 'shorts',
        style: 'Gym',
        price: 110,
        oldPrice: 140,
        discountPercent: 21,
        rating: 4.0,
        colors: ['black', 'gray', 'green', 'brown'],
        sizes: ['S', 'M', 'L', 'XL'],
        description: 'Functional cargo shorts with multiple pockets and a water-repellent finish. Built for movement and utility.',
        images: ['image/homepage_8.jpg', 'image/homepage_5.jpg', 'image/homepage_9.jpg', 'image/homepage_3.jpg']
    }
];

function getProductById(id) {
    return PRODUCTS.find(function (p) { return String(p.id) === String(id); });
}

function buildStarsHtml(rating) {
    const max = 5;
    let html = '';
    for (let i = 1; i <= max; i++) {
        if (rating >= i) {
            html += '<span class="star star--full">★</span>';
        } else if (rating >= i - 0.5) {
            html += '<span class="star star--half">★</span>';
        } else {
            html += '<span class="star star--empty">★</span>';
        }
    }
    return html;
}

window.PRODUCTS = PRODUCTS;
window.CATEGORIES = CATEGORIES;
window.STYLES = STYLES;
window.SIZES = SIZES;
window.COLORS = COLORS;
window.getProductById = getProductById;
window.buildStarsHtml = buildStarsHtml;
