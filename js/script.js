// Данные товаров для каталога
const products = [
    {
        id: 1,
        name: "Lightstick BTS",
        price: 4999,
        category: "lightsticks",
        image: "images/products/lightstick-bts.jpg"
    },
    {
        id: 2,
        name: "Худи BLACKPINK",
        price: 3499,
        category: "clothing",
        image: "images/products/hoodie-blackpink.jpg"
    },
    {
        id: 3,
        name: "Альбом TWICE",
        price: 2199,
        category: "albums",
        image: "images/products/album-twice.jpg"
    },
    {
        id: 4,
        name: "Футболка BTS",
        price: 1899,
        category: "clothing",
        image: "images/products/tshirt-bts.jpg"
    },
    {
        id: 5,
        name: "Lightstick BLACKPINK",
        price: 4599,
        category: "lightsticks",
        image: "images/products/lightstick-blackpink.jpg"
    },
    {
        id: 6,
        name: "Браслет STRAY KIDS",
        price: 899,
        category: "accessories",
        image: "images/products/bracelet-straykids.jpg"
    },
    {
        id: 7,
        name: "Альбом NCT",
        price: 2399,
        category: "albums",
        image: "images/products/album-nct.jpg"
    },
    {
        id: 8,
        name: "Кепка EXO",
        price: 1299,
        category: "accessories",
        image: "images/products/cap-exo.jpg"
    }
];

// Корзина
let cart = [];
let cartCount = 0;

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeCatalog();
    initializeCart();
    initializeContactForm();
});

// Навигация между страницами
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('data-page');
            showPage(targetPage);
        });
    });
}

function showPage(pageId) {
    // Скрыть все страницы
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Показать выбранную страницу
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Если открываем каталог, обновляем его
    if (pageId === 'catalog') {
        renderCatalog('all');
    }
}

// Каталог товаров
function initializeCatalog() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Убрать активный класс у всех кнопок
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Добавить активный класс текущей кнопке
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            renderCatalog(filter);
        });
    });
}

function renderCatalog(filter = 'all') {
    const catalogGrid = document.querySelector('.catalog-grid');
    let filteredProducts = products;
    
    if (filter !== 'all') {
        filteredProducts = products.filter(product => product.category === filter);
    }
    
    catalogGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <span class="price">${product.price.toLocaleString()} ₽</span>
                <button class="add-to-cart" data-id="${product.id}">В корзину</button>
            </div>
        `;
        catalogGrid.appendChild(productCard);
    });
    
    // Добавляем обработчики для кнопок "В корзину"
    document.querySelectorAll('.catalog-grid .add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Корзина
function initializeCart() {
    // Обработчики для кнопок "В корзину" на главной странице
    document.querySelectorAll('.featured-products .add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            // Для демонстрации просто увеличиваем счетчик
            cartCount++;
            updateCartCount();
            showNotification('Товар добавлен в корзину!');
        });
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        cartCount++;
        updateCartCount();
        showNotification(`Товар "${product.name}" добавлен в корзину!`);
    }
}

function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
}

function showNotification(message) {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 3px 10px rgba(0,0,0,0.2);
        z-index: 1000;
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Удаляем уведомление через 3 секунды
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Форма обратной связи
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Получаем данные формы
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;
            
            // В реальном приложении здесь был бы AJAX-запрос к серверу
            console.log('Отправка формы:', { name, email, message });
            
            // Показываем сообщение об успехе
            showNotification('Сообщение отправлено! Мы свяжемся с вами в ближайшее время.');
            
            // Очищаем форму
            this.reset();
        });
    }
}

// Кнопка CTA на главной странице
document.querySelector('.cta-button')?.addEventListener('click', function() {
    showPage('catalog');
});