// Product data
const products = [
    { 
        id: 1, 
        name: "Бархатная бумага Daniel SG Azalee 72 Светло-розовый", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG AZALEE 72 Светло-розовый.jpg", 
        description: "Нежная светло-розовая бархатная бумага премиум-качества. Идеально подходит для создания романтичных открыток и упаковки.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Светло-розовый"],
        status: "in-stock"
    },
    { 
        id: 2, 
        name: "Бархатная бумага Daniel SG Bordeaux 12 Бордовый", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Bordeaux 12 Бордовый.jpg", 
        description: "Насыщенный бордовый цвет с бархатистой текстурой. Создает элегантный и благородный вид.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Бордовый"],
        status: "in-stock"
    },
    { 
        id: 3, 
        name: "Бархатная бумага Daniel SG Chamois 04 Коричневый", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Chamois 04 Коричневый.jpg", 
        description: "Классический коричневый оттенок с бархатной поверхностью. Идеален для винтажных проектов.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Коричневый"],
        status: "in-stock"
    },
    { 
        id: 4, 
        name: "Бархатная бумага Daniel SG Charbon 14 Черный", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Charbon 14 Черный.jpg", 
        description: "Глубокий черный цвет с эффектом бархата. Создает драматический и элегантный эффект.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Черный"],
        status: "in-stock"
    },
    { 
        id: 5, 
        name: "Бархатная бумага Daniel SG Coquillage 23 Бежевый", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Coquillage 23 Бежевый.jpg", 
        description: "Нежный бежевый оттенок с бархатной текстурой. Подходит для светлых и минималистичных проектов.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Бежевый"],
        status: "in-stock"
    },
    { 
        id: 6, 
        name: "Бархатная бумага Daniel SG Dune 02 Тёмно-бежевый", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Dune 02 Тёмно-бежевый.jpg", 
        description: "Теплый темно-бежевый цвет с бархатистой поверхностью. Создает уютную атмосферу.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Тёмно-бежевый"],
        status: "in-stock"
    },
    { 
        id: 7, 
        name: "Бархатная бумага Daniel SG Forest 125 Тёмно-зелёный", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Forest 125 Тёмно-зелёный.jpg", 
        description: "Глубокий темно-зеленый оттенок, напоминающий лесную зелень. Идеален для природных тем.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Тёмно-зелёный"],
        status: "in-stock"
    },
    { 
        id: 8, 
        name: "Бархатная бумага Daniel SG Fuchsia 51 Фуксия", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Fuchsia 51 Фуксия.jpg", 
        description: "Яркий цвет фуксии с бархатной текстурой. Добавляет смелости и энергии в проекты.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Фуксия"],
        status: "in-stock"
    },
    { 
        id: 9, 
        name: "Бархатная бумага Daniel SG Iris 127 Синий", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Iris 127 Синий.jpg", 
        description: "Насыщенный синий цвет с бархатистой поверхностью. Создает спокойную и уверенную атмосферу.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Синий"],
        status: "in-stock"
    },
    { 
        id: 10, 
        name: "Бархатная бумага Daniel SG Lemon 161 Лимонный", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Lemon 161 Лимонный.jpg", 
        description: "Солнечный лимонный оттенок с бархатной текстурой. Добавляет яркости и свежести.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Лимонный"],
        status: "in-stock"
    },
    { 
        id: 11, 
        name: "Бархатная бумага Daniel SG Mauve 53 Сиреневый", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Mauve 53 Сиреневый.jpg", 
        description: "Нежный сиреневый цвет с бархатной поверхностью. Создает романтичное настроение.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Сиреневый"],
        status: "in-stock"
    },
    { 
        id: 12, 
        name: "Бархатная бумага Daniel SG Moka 15 Тёмно-коричневый", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Moka 15 Тёмно-коричневый.jpg", 
        description: "Глубокий темно-коричневый оттенок, напоминающий цвет мокко. Создает теплую атмосферу.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Тёмно-коричневый"],
        status: "in-stock"
    },
    { 
        id: 13, 
        name: "Бархатная бумага Daniel SG Muskat 156 Лиловый", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Muskat 156 Лиловый.jpg", 
        description: "Изысканный лиловый оттенок с бархатной текстурой. Подходит для творческих проектов.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Лиловый"],
        status: "in-stock"
    },
    { 
        id: 14, 
        name: "Бархатная бумага Daniel SG Navy 151 Тёмно-синий", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Navy 151 Тёмно-синий.jpg", 
        description: "Классический темно-синий цвет с бархатистой поверхностью. Идеален для деловых проектов.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Тёмно-синий"],
        status: "in-stock"
    },
    { 
        id: 15, 
        name: "Бархатная бумага Daniel SG Neige 08 Белый", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 725, 
        image: "DAINEL SG Neige 08 Белый.jpg", 
        description: "Чистый белый цвет с бархатной текстурой. Идеален для свадебной полиграфии.", 
        texture: "Бархат", 
        size: "68×100 см", 
        colors: ["Белый"],
        status: "in-stock"
    },
    { 
        id: 16, 
        name: "Бархатная бумага Daniel SG Nuage 41 Светло-серый", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Nuage 41 Светло-серый.jpg", 
        description: "Нежный светло-серый оттенок с бархатной поверхностью. Создает современный вид.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Светло-серый"],
        status: "in-stock"
    },
    { 
        id: 17, 
        name: "Бархатная бумага Daniel SG Pervenche 55 Тёмно-пурпурный", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Pervenche 55 Тёмно-пурпурный.jpg", 
        description: "Насыщенный темно-пурпурный цвет с бархатной текстурой. Добавляет роскоши проектам.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Тёмно-пурпурный"],
        status: "in-stock"
    },
    { 
        id: 18, 
        name: "Бархатная бумага Daniel SG Pink 2831 Розовый", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Pink 2831 Розовый.jpg", 
        description: "Классический розовый цвет с бархатистой поверхностью. Идеален для женственных проектов.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Розовый"],
        status: "in-stock"
    },
    { 
        id: 19, 
        name: "Бархатная бумага Daniel SG Pivoine 48 Красный", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Pivoine 48 Красный.jpg", 
        description: "Яркий красный цвет с бархатной текстурой. Создает праздничное настроение.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Красный"],
        status: "in-stock"
    },
    { 
        id: 20, 
        name: "Бархатная бумага Daniel SG Platine 27 Платина", 
        density: "230/90 г/м2", 
        manufacturer: "Daniel SG", 
        country: "Франция", 
        basePrice: 912, 
        image: "DAINEL SG Platine 27 Платина.jpg", 
        description: "Металлический платиновый оттенок с бархатной текстурой. Создает роскошный эффект.", 
        texture: "Бархат", 
        size: "104×100 см", 
        colors: ["Платина"],
        status: "in-stock"
    }
];

// App state
let cart = [];
let currentVatType = 'with-vat';

// Price configuration
const PRICE_CONFIG = {
    regular: {
        withVat: 1095,
        withoutVat: 912
    },
    neige08: {
        withVat: 870,
        withoutVat: 725
    }
};

// DOM elements
const vatRadioButtons = document.querySelectorAll('input[name="vat"]');
const vatInfo = document.getElementById('vat-info');
const currentVatTypeSpan = document.getElementById('current-vat-type');
const productsContainer = document.getElementById('products-container');
const cartIcon = document.getElementById('cart-icon');
const cartCount = document.querySelector('.cart-count');
const cartIconMobile = document.getElementById('cart-icon-mobile');
const cartCountMobile = document.querySelector('.cart-count-mobile');
const cartModal = document.getElementById('cart-modal');
const closeCartModal = document.getElementById('close-cart-modal');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartVatTypeSpan = document.getElementById('cart-vat-type');
const clearCartBtn = document.getElementById('clear-cart-btn');
const orderForm = document.getElementById('order-form');
const productModal = document.getElementById('product-modal');
const closeProductModal = document.getElementById('close-product-modal');
const productDetailContent = document.getElementById('product-detail-content');
const cookieConsent = document.getElementById('cookie-consent');
const cookieAccept = document.getElementById('cookie-accept');
const hamburgerMenu = document.getElementById('hamburger-menu');
const mobileNav = document.getElementById('mobile-nav');
const mobileNavClose = document.getElementById('mobile-nav-close');

// Slider elements
const sliderSlides = document.querySelectorAll('.slider-slide');
const sliderPrev = document.querySelector('.slider-prev');
const sliderNext = document.querySelector('.slider-next');
const sliderDots = document.querySelectorAll('.dot');

// EmailJS configuration
const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'cNd6OI-HjqezJgNMl',
    SERVICE_ID: 'service_zdk5wym',
    ORDER_TEMPLATE_ID: 'template_8u9ist4',
    QUESTION_TEMPLATE_ID: 'template_m6wfyjg'
};

// Price calculation functions
function getProductPrice(product) {
    if (product.name.includes("Daniel SG Neige 08")) {
        return currentVatType === 'with-vat' ? PRICE_CONFIG.neige08.withVat : PRICE_CONFIG.neige08.withoutVat;
    } else {
        return currentVatType === 'with-vat' ? PRICE_CONFIG.regular.withVat : PRICE_CONFIG.regular.withoutVat;
    }
}

function getPriceDisplay(product) {
    const price = getProductPrice(product);
    
    if (currentVatType === 'with-vat') {
        return `
            <div class="price-with-vat">
                <span class="current-price">${price} ₽</span>
            </div>
            <span class="vat-type">с НДС</span>
        `;
    } else {
        return `
            <div class="price-without-vat">
                <span class="current-price">${price} ₽</span>
            </div>
            <span class="vat-type">без НДС</span>
        `;
    }
}

// Initialize the application
function init() {
    console.log('Initializing application...');
    
    // Load VAT type from localStorage
    const savedVatType = localStorage.getItem('vatType');
    if (savedVatType) {
        currentVatType = savedVatType;
        const radioToCheck = document.querySelector(`input[name="vat"][value="${savedVatType}"]`);
        if (radioToCheck) {
            radioToCheck.checked = true;
        }
    }

    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }

    updateVatInfo();
    renderProducts();
    setupEventListeners();
    startSlider();
    initEmailJS();
    initCookieConsent();
}

// Инициализация EmailJS
function initEmailJS() {
    console.log('Initializing EmailJS...');
    try {
        if (typeof emailjs !== 'undefined') {
            emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
            console.log('EmailJS initialized successfully');
        } else {
            console.error('EmailJS library not loaded');
        }
    } catch (error) {
        console.error('EmailJS initialization error:', error);
    }
}

// Инициализация согласия на куки
function initCookieConsent() {
    const cookieAccepted = localStorage.getItem('cookieAccepted');
    if (!cookieAccepted) {
        setTimeout(() => {
            cookieConsent.classList.add('show');
        }, 2000);
    }
    
    cookieAccept.addEventListener('click', () => {
        localStorage.setItem('cookieAccepted', 'true');
        cookieConsent.classList.remove('show');
    });
}

// Mobile navigation
function setupMobileNavigation() {
    hamburgerMenu.addEventListener('click', () => {
        mobileNav.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    mobileNavClose.addEventListener('click', () => {
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Close mobile nav when clicking on links
    const mobileNavLinks = mobileNav.querySelectorAll('a');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// VAT selection
function setupVatSelection() {
    vatRadioButtons.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (cart.length > 0) {
                showNotification('Невозможно изменить тип цен: корзина не пуста', 'error');
                document.querySelector(`input[name="vat"][value="${currentVatType}"]`).checked = true;
                return;
            }
            
            currentVatType = e.target.value;
            localStorage.setItem('vatType', currentVatType);
            updateVatInfo();
            renderProducts();
        });
    });
}

function updateVatInfo() {
    const vatText = currentVatType === 'with-vat' ? 'С НДС' : 'Без НДС';
    const vatFullText = currentVatType === 'with-vat' ? 'Цены: С НДС' : 'Цены: Без НДС';
    
    if (currentVatTypeSpan) currentVatTypeSpan.textContent = vatFullText;
    if (cartVatTypeSpan) cartVatTypeSpan.textContent = `Тип цен: ${vatText}`;
}

// Render products grid
function renderProducts() {
    if (!productsContainer) return;
    
    productsContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsContainer.appendChild(productCard);
    });
}

// Create product card HTML
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const statusText = getStatusText(product.status);
    const statusClass = getStatusClass(product.status);
    
    card.innerHTML = `
        <div class="product-image" style="background-image: url('${product.image}')">
            <div class="product-status ${statusClass}">${statusText}</div>
        </div>
        <div class="product-info">
            <h3 class="product-title">
                <span class="product-title-main">${product.name}</span>
            </h3>
            <div class="product-specs">
                <p>Плотность: ${product.density}</p>
                <p>Производитель: ${product.manufacturer}</p>
                <p>Страна: ${product.country}</p>
                <p>Текстура: ${product.texture}</p>
                <p>Размер: ${product.size}</p>
                <p>Цвет: ${product.colors.join(', ')}</p>
            </div>
            <div class="product-price">
                ${getPriceDisplay(product)}
            </div>
            <div class="product-quantity-selector">
                <button class="quantity-btn minus" data-product-id="${product.id}">-</button>
                <input type="number" class="quantity-input" value="1" min="1" max="300" data-product-id="${product.id}">
                <button class="quantity-btn plus" data-product-id="${product.id}">+</button>
            </div>
            <div class="product-actions">
                <button class="btn-details" data-product-id="${product.id}">Подробнее</button>
                <button class="btn-add-to-cart" data-product-id="${product.id}">В корзину</button>
            </div>
        </div>
    `;
    
    return card;
}

// Get status text
function getStatusText(status) {
    const statusMap = {
        'in-stock': 'В наличии',
        'on-way': 'В пути',
        'on-order': 'Под заказ'
    };
    return statusMap[status] || 'В наличии';
}

// Get status class
function getStatusClass(status) {
    return status;
}

// Setup event listeners
function setupEventListeners() {
    // VAT selection
    setupVatSelection();

    // Mobile navigation
    setupMobileNavigation();

    // Cart icon click
    if (cartIcon) {
        cartIcon.addEventListener('click', () => {
            cartModal.style.display = 'block';
            renderCart();
        });
    }

    if (cartIconMobile) {
        cartIconMobile.addEventListener('click', () => {
            cartModal.style.display = 'block';
            renderCart();
        });
    }

    // Clear cart button
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            clearCartAndResetVat();
        });
    }

    // Close modals
    if (closeCartModal) {
        closeCartModal.addEventListener('click', () => {
            cartModal.style.display = 'none';
        });
    }

    if (closeProductModal) {
        closeProductModal.addEventListener('click', () => {
            productModal.style.display = 'none';
        });
    }

    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
        if (e.target === productModal) {
            productModal.style.display = 'none';
        }
    });

    // Order form submission
    if (orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            submitOrder();
        });
    }

    // Question form submission
    const questionForm = document.getElementById('question-form');
    if (questionForm) {
        questionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            submitQuestion();
        });
    }

    // Delegate events for product actions
    if (productsContainer) {
        productsContainer.addEventListener('click', (e) => {
            const target = e.target;
            
            if (target.classList.contains('btn-add-to-cart')) {
                const productId = parseInt(target.dataset.productId);
                addToCart(productId);
            }
            
            if (target.classList.contains('btn-details')) {
                const productId = parseInt(target.dataset.productId);
                showProductDetails(productId);
            }
            
            if (target.classList.contains('quantity-btn')) {
                const productId = parseInt(target.dataset.productId);
                const input = document.querySelector(`.quantity-input[data-product-id="${productId}"]`);
                
                if (target.classList.contains('plus')) {
                    const newValue = parseInt(input.value) + 1;
                    if (newValue <= 300) {
                        input.value = newValue;
                    }
                } else if (target.classList.contains('minus')) {
                    if (parseInt(input.value) > 1) {
                        input.value = parseInt(input.value) - 1;
                    }
                }
            }
        });
    }

    // Delegate events for cart actions
    if (cartItems) {
        cartItems.addEventListener('click', (e) => {
            const target = e.target;
            
            if (target.classList.contains('cart-remove-btn')) {
                const productId = parseInt(target.dataset.productId);
                removeFromCart(productId);
            }
            
            if (target.classList.contains('cart-quantity-btn')) {
                const productId = parseInt(target.dataset.productId);
                const cartItem = cart.find(item => item.id === productId);
                const input = document.querySelector(`.cart-quantity-input[data-product-id="${productId}"]`);
                
                if (target.classList.contains('plus')) {
                    const newValue = parseInt(input.value) + 1;
                    if (newValue <= 300) {
                        input.value = newValue;
                        cartItem.quantity = newValue;
                    }
                } else if (target.classList.contains('minus')) {
                    if (parseInt(input.value) > 1) {
                        input.value = parseInt(input.value) - 1;
                        cartItem.quantity = parseInt(input.value);
                    }
                }
                
                updateCart();
            }
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add product to cart
function addToCart(productId, quantity = null) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    if (!quantity) {
        const quantityInput = document.querySelector(`.quantity-input[data-product-id="${productId}"]`);
        quantity = parseInt(quantityInput.value);
    }
    
    // Проверка максимального количества
    if (quantity > 300) {
        showNotification('Максимальное количество товара - 300 шт.', 'error');
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        if (newQuantity > 300) {
            showNotification('Общее количество товара не может превышать 300 шт.', 'error');
            return;
        }
        existingItem.quantity = newQuantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity,
            displayPrice: getProductPrice(product)
        });
    }
    
    updateCart();
    showNotification('Товар добавлен в корзину');
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Clear cart and reset VAT selection
function clearCartAndResetVat() {
    cart = [];
    localStorage.removeItem('cart');
    updateCart();
    showNotification('Корзина очищена. Теперь можно изменить тип цен.');
}

// Update cart UI
function updateCart() {
    const totalCount = cart.reduce((total, item) => total + item.quantity, 0);
    if (cartCount) cartCount.textContent = totalCount;
    if (cartCountMobile) cartCountMobile.textContent = totalCount;
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    if (cartModal.style.display === 'block') {
        renderCart();
    }
}

// Render cart items
function renderCart() {
    if (!cartItems) return;
    
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 40px; color: var(--text-light);">Корзина пуста</p>';
        if (cartTotal) cartTotal.textContent = 'Итого: 0 ₽';
        return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.displayPrice * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image" style="background-image: url('${item.image}')"></div>
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <div class="cart-item-price">${item.displayPrice} ₽ × ${item.quantity}</div>
                <div class="cart-item-vat">${currentVatType === 'with-vat' ? 'с НДС' : 'без НДС'}</div>
                <div class="cart-item-specs">
                    <small>Размер: ${item.size}</small><br>
                    <small>Плотность: ${item.density}</small>
                </div>
            </div>
            <div class="cart-item-actions">
                <div class="cart-item-quantity">
                    <button class="cart-quantity-btn minus" data-product-id="${item.id}">-</button>
                    <input type="number" class="cart-quantity-input" value="${item.quantity}" min="1" max="300" data-product-id="${item.id}">
                    <button class="cart-quantity-btn plus" data-product-id="${item.id}">+</button>
                </div>
                <button class="cart-remove-btn" data-product-id="${item.id}">Удалить</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    if (cartTotal) cartTotal.textContent = `Итого: ${total} ₽`;
}

// Show product details modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const displayPrice = getProductPrice(product);
    
    productDetailContent.innerHTML = `
        <div class="product-detail-image" style="background-image: url('${product.image}')"></div>
        <div class="product-detail-info">
            <h2 class="product-detail-title">${product.name}</h2>
            <div class="product-detail-specs">
                <p><strong>Описание:</strong> ${product.description}</p>
                <p><strong>Плотность:</strong> ${product.density}</p>
                <p><strong>Текстура:</strong> ${product.texture}</p>
                <p><strong>Размер:</strong> ${product.size}</p>
                <p><strong>Производитель:</strong> ${product.manufacturer}</p>
                <p><strong>Страна:</strong> ${product.country}</p>
                <p><strong>Цвета:</strong> ${product.colors.join(', ')}</p>
                <p><strong>Статус:</strong> ${getStatusText(product.status)}</p>
            </div>
            <div class="product-detail-price">
                <span class="current-price">${displayPrice} ₽</span>
                <span class="vat-type">${currentVatType === 'with-vat' ? 'с НДС' : 'без НДС'}</span>
            </div>
            <div class="product-detail-quantity">
                <span class="product-detail-quantity-label">Количество:</span>
                <div class="quantity-selector">
                    <button class="quantity-btn minus" data-product-id="${product.id}">-</button>
                    <input type="number" class="quantity-input" value="1" min="1" max="300" data-product-id="${product.id}">
                    <button class="quantity-btn plus" data-product-id="${product.id}">+</button>
                </div>
            </div>
            <button class="btn-add-to-cart" data-product-id="${product.id}" style="width: 100%; margin-top: 20px;">Добавить в корзину</button>
        </div>
    `;
    
    const modalQuantityInput = productDetailContent.querySelector('.quantity-input');
    const modalMinusBtn = productDetailContent.querySelector('.quantity-btn.minus');
    const modalPlusBtn = productDetailContent.querySelector('.quantity-btn.plus');
    const modalAddToCartBtn = productDetailContent.querySelector('.btn-add-to-cart');
    
    modalMinusBtn.addEventListener('click', () => {
        if (parseInt(modalQuantityInput.value) > 1) {
            modalQuantityInput.value = parseInt(modalQuantityInput.value) - 1;
        }
    });
    
    modalPlusBtn.addEventListener('click', () => {
        const newValue = parseInt(modalQuantityInput.value) + 1;
        if (newValue <= 300) {
            modalQuantityInput.value = newValue;
        }
    });
    
    modalAddToCartBtn.addEventListener('click', () => {
        const quantity = parseInt(modalQuantityInput.value);
        if (quantity > 300) {
            showNotification('Максимальное количество товара - 300 шт.', 'error');
            return;
        }
        addToCart(product.id, quantity);
        productModal.style.display = 'none';
    });
    
    productModal.style.display = 'block';
}

// Submit order через EmailJS
async function submitOrder() {
    const name = document.getElementById('order-name').value;
    const phone = document.getElementById('order-phone').value;
    const privacyChecked = document.getElementById('privacy-order').checked;
    
    if (!name || !name.trim()) {
        showNotification('Введите ваше имя', 'error');
        return;
    }
    
    if (!phone || !phone.trim()) {
        showNotification('Введите ваш телефон', 'error');
        return;
    }
    
    if (!privacyChecked) {
        showNotification('Необходимо согласие на обработку персональных данных', 'error');
        return;
    }
    
    if (cart.length === 0) {
        showNotification('Корзина пуста', 'error');
        return;
    }
    
    if (typeof emailjs === 'undefined') {
        showNotification('Ошибка: сервис отправки не загружен', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        const orderData = {
            name: name,
            phone: phone,
            vat_type: currentVatType === 'with-vat' ? 'С НДС' : 'Без НДС',
            products_list: cart.map(item => 
                `${item.name} (${item.quantity} шт.) - ${item.displayPrice} ₽`
            ).join('\n'),
            total: cart.reduce((total, item) => total + (item.displayPrice * item.quantity), 0),
            order_date: new Date().toLocaleString('ru-RU')
        };
        
        const response = await emailjs.send(
            EMAILJS_CONFIG.SERVICE_ID,
            EMAILJS_CONFIG.ORDER_TEMPLATE_ID,
            orderData
        );
        
        console.log('SUCCESS!', response.status, response.text);
        showLoading(false);
        showNotification('Заказ успешно отправлен! Мы свяжемся с вами в ближайшее время.');
        
        cart = [];
        updateCart();
        cartModal.style.display = 'none';
        orderForm.reset();
        
    } catch (error) {
        console.log('FAILED...', error);
        showLoading(false);
        showNotification('Ошибка при отправке заказа: ' + (error.text || 'неизвестная ошибка'), 'error');
    }
}

// Submit question form через EmailJS
async function submitQuestion() {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const privacyChecked = document.getElementById('privacy-question').checked;
    
    if (!name || !name.trim()) {
        showNotification('Введите ваше имя', 'error');
        return;
    }
    
    if (!phone || !phone.trim()) {
        showNotification('Введите ваш телефон', 'error');
        return;
    }
    
    if (!privacyChecked) {
        showNotification('Необходимо согласие на обработку персональных данных', 'error');
        return;
    }
    
    if (typeof emailjs === 'undefined') {
        showNotification('Ошибка: сервис отправки не загружен', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        const questionData = {
            name: name,
            phone: phone,
            question_date: new Date().toLocaleString('ru-RU')
        };
        
        const response = await emailjs.send(
            EMAILJS_CONFIG.SERVICE_ID,
            EMAILJS_CONFIG.QUESTION_TEMPLATE_ID,
            questionData
        );
        
        console.log('SUCCESS!', response.status, response.text);
        showLoading(false);
        showNotification('Вопрос отправлен! Мы свяжемся с вами в ближайшее время.');
        document.getElementById('question-form').reset();
        
    } catch (error) {
        console.log('FAILED...', error);
        showLoading(false);
        showNotification('Ошибка при отправке вопроса: ' + (error.text || 'неизвестная ошибка'), 'error');
    }
}

// Показать/скрыть индикатор загрузки
function showLoading(show = true) {
    let loader = document.getElementById('loading-indicator');
    
    if (!loader && show) {
        loader = document.createElement('div');
        loader.id = 'loading-indicator';
        loader.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <div style="margin-bottom: 10px;">Отправка...</div>
                <div style="width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #000000; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto;"></div>
            </div>
        `;
        loader.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            color: black;
            padding: 30px;
            border-radius: 10px;
            z-index: 10001;
            box-shadow: 0 5px 20px rgba(0,0,0,0.2);
            border: 1px solid #e5e5e5;
        `;
        document.body.appendChild(loader);
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }
    
    if (loader) {
        loader.style.display = show ? 'block' : 'none';
    }
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--primary)' : 'var(--error)'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 10000;
        font-size: 14px;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Добавляем стили для анимации уведомлений
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyles);

// Slider functionality
let currentSlide = 0;

function startSlider() {
    setInterval(nextSlide, 5000);
    
    if (sliderPrev) {
        sliderPrev.addEventListener('click', prevSlide);
    }
    
    if (sliderNext) {
        sliderNext.addEventListener('click', nextSlide);
    }
    
    sliderDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
        });
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % sliderSlides.length;
    updateSlider();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + sliderSlides.length) % sliderSlides.length;
    updateSlider();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

function updateSlider() {
    sliderSlides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });
    
    sliderDots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);