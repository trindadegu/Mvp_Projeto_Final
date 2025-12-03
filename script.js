// JSON.parse e localStorage são usados para guardar os dados no navegador
// e fazer com que eles não sumam ao recarregar a página.
// O uso de `|| []` ou `|| [...]` é um exemplo de condicional (if/else implícito) para
// garantir que a variável seja um array mesmo que o localStorage esteja vazio.
let products = JSON.parse(localStorage.getItem('techstore_products')) || [
    {
        id: 1,
        name: "MacBook Pro 16\"",
        price: 12999.99,
        stock: 5,
        description: "Notebook profissional com chip M2 Pro, ideal para profissionais criativos e desenvolvedores.",
        category: "notebooks",
        image: "https://images8.kabum.com.br/produtos/fotos/658778/macbook-pro-apple-16-m4-cpu-14-nucleos-gpu-20-nucleos-24gb-ram-ssd-512gb-preto-espacial-mx2x3bz-a_1731332770_gg.jpg"
    },
    {
        id: 2,
        name: "iPhone 15 Pro",
        price: 5999.99,
        stock: 10,
        description: "Smartphone flagship com câmera avançada e design premium em titânio.",
        category: "smartphones",
        image: "https://m.media-amazon.com/images/I/416MG51rNgL._AC_SX679_.jpg"
    },
    {
        id: 3,
        name: "AirPods Pro",
        price: 1299.99,
        stock: 15,
        description: "Fones de ouvido com cancelamento ativo de ruído e qualidade de áudio excepcional.",
        category: "audio",
        image: "https://m.media-amazon.com/images/I/41FBUBvUY1L._AC_SX679_.jpg"
    },
    {
        id: 4,
        name: "iPad Air",
        price: 3999.99,
        stock: 8,
        description: "Tablet versátil para trabalho e entretenimento com tela Liquid Retina.",
        category: "tablets",
        image: "https://m.media-amazon.com/images/I/511vXoVIcJL._AC_SX679_.jpg"
    },
    {
        id: 5,
        name: "Samsung Galaxy S24",
        price: 4599.99,
        stock: 12,
        description: "Smartphone Android com câmera tripla e tela Dynamic AMOLED 2X.",
        category: "smartphones",
        image: "https://m.magazineluiza.com.br/a-static/420x420/smartphone-samsung-galaxy-s24-62-galaxy-ai-256gb-preto-5g-8gb-ram-cam-tripla-50mp-selfie-12mp-bateria-4000mah-dual-chip/magazineluiza/238095300/e7d6a769c701da9491194643ae02c865.jpg"
    },
    {
        id: 6,
        name: "Dell XPS 13",
        price: 8999.99,
        stock: 3,
        description: "Notebook ultrafino com processador Intel Core i7 e tela InfinityEdge.",
        category: "notebooks",
        image: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-13-9350/media-gallery/platinum/notebook-xps-13-9350-t-oled-sl-gallery-1.psd?fmt=png-alpha&pscan=auto&scl=1&hei=402&wid=699&qlt=100,1&resMode=sharp2&size=699,402&chrss=full"
    }
];

let categories = JSON.parse(localStorage.getItem('techstore_categories')) || [
    { id: 1, name: "Notebooks", icon: "laptop", count: 2 },
    { id: 2, name: "Smartphones", icon: "mobile-alt", count: 2 },
    { id: 3, name: "Áudio", icon: "headphones", count: 1 },
    { id: 4, name: "Tablets", icon: "tablet-alt", count: 1 }
];

let cart = JSON.parse(localStorage.getItem('techstore_cart')) || [];
let orders = JSON.parse(localStorage.getItem('techstore_orders')) || [];
let wishlist = JSON.parse(localStorage.getItem('techstore_wishlist')) || [];

// NOVA VARIÁVEL PARA TEMA
let currentTheme = localStorage.getItem('techstore_theme') || 'light';

let team = [
    {
        id: 1,
        name: "Gustavo Costa Trindade",
        role: "Desenvolvedor Full Stack",
        description: "Especialista em JavaScript e React com 5 anos de experiência no desenvolvimento de aplicações web modernas.",
        image: "img/gugu.jpg"
    },
    {
        id: 2,
        name: "Eduardo Viera Roque",
        role: "UI/UX Designer",
        description: "Designer criativa focada em experiências do usuário intuitivas e interfaces modernas e responsivas.",
        image: "img/dudu.jpg"
    },
    {
        id: 3,
        name: "Guilherme Vilares",
        role: "Backend Developer",
        description: "Especialista em arquitetura de sistemas e APIs RESTful com foco em performance e segurança.",
        image: "img/gui.jpg"
    },
    {
        id: 4,
        name: "Nicolas Rodrigues",
        role: "Product Manager",
        description: "Responsável pela gestão do produto e experiência do cliente, garantindo a entrega de valor aos usuários.",
        image: "img/nicolas.jpg"
    }
];

// DOM ELEMENTS (Usando document.getElementById() - Acessar um elemento pelo id) 
const productsGrid = document.getElementById('productsGrid');
const categoriesGrid = document.getElementById('categoriesGrid');
const cartCount = document.getElementById('cartCount');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const stockFilter = document.getElementById('stockFilter');
const productCategory = document.getElementById('productCategory');
const cartButton = document.getElementById('cartButton');
const notificationArea = document.getElementById('notificationArea');
const lowStockAlertsEl = document.getElementById('lowStockAlerts');
const clearFiltersButton = document.getElementById('clearFiltersButton');
const wishlistGrid = document.getElementById('wishlistGrid');

const totalProductsEl = document.getElementById('totalProducts');
const stockValueEl = document.getElementById('stockValue');
const totalCategoriesEl = document.getElementById('totalCategories');
const todayOrdersEl = document.getElementById('todayOrders');

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Inicializa o tema
    applyTheme(currentTheme);
    updateThemeIcon();
    
    console.log('Inicializando aplicação...');
    console.log('Elemento lowStockAlerts:', lowStockAlertsEl);
    
    renderProducts();
    updateCategoryCount(); 
    renderCategories();
    updateDashboard();
    setupEventListeners();
    updateCartCount();
    renderLowStockAlerts(); // CORREÇÃO: Garantir que é chamada
    renderWishlist();
    renderTeam();
    
    const productForm = document.getElementById('productForm');
    const categoryForm = document.getElementById('categoryForm');
    
    if (productForm) {
        productForm.addEventListener('submit', handleProductSubmit);
    }
    
    if (categoryForm) {
        categoryForm.addEventListener('submit', handleCategorySubmit);
    }
    
    setTimeout(() => {
        updateReports();
    }, 500);
    
    // Teste inicial para verificar se os alertas aparecem
    console.log('Produtos com estoque baixo:', products.filter(p => p.stock > 0 && p.stock <= 3));
}

function setupEventListeners() {
    searchInput.addEventListener('input', filterProducts);
    categoryFilter.addEventListener('change', filterProducts);
    priceFilter.addEventListener('change', filterProducts);
    stockFilter.addEventListener('change', filterProducts);
    cartButton.addEventListener('click', showCartModal);
    
    const hamburgerButton = document.getElementById('hamburgerButton');
    if (hamburgerButton) {
        hamburgerButton.addEventListener('click', toggleMobileMenu);
    }
    
    if (clearFiltersButton) {
        clearFiltersButton.addEventListener('click', clearFilters);
    }
    
    const clearAllProductsButton = document.getElementById('clearAllProductsButton');
    if (clearAllProductsButton) {
        clearAllProductsButton.addEventListener('click', showClearProductsModal);
    }
    
    // NOVO: Event listener para o toggle de tema
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

// FUNÇÕES PARA GERENCIAR TEMA DARK/LIGHT
function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('techstore_theme', currentTheme);
    applyTheme(currentTheme);
    updateThemeIcon();
    showNotification(`Tema alterado para ${currentTheme === 'dark' ? 'escuro' : 'claro'}`, 'info');
}

function applyTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
}

function updateThemeIcon() {
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
        if (currentTheme === 'dark') {
            themeIcon.className = 'fas fa-sun text-yellow-400';
        } else {
            themeIcon.className = 'fas fa-moon';
        }
    }
}

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('hidden');
}

function renderProducts(productsToRender = products) {
    productsGrid.textContent = '';
    
    if (productsToRender.length === 0) {
        const noProductDiv = document.createElement('div');
        noProductDiv.className = 'col-span-full text-center py-12';
        
        const icon = document.createElement('i');
        icon.className = 'fas fa-box-open text-4xl text-tertiary mb-4';
        
        const title = document.createElement('p');
        title.textContent = 'Nenhum produto encontrado';
        title.className = 'text-tertiary text-lg font-medium dark:text-gray-400';
        
        const subtitle = document.createElement('p');
        subtitle.textContent = 'Tente ajustar os filtros ou buscar por outro termo';
        subtitle.className = 'text-tertiary text-sm mt-2 dark:text-gray-500';
        
        noProductDiv.appendChild(icon);
        noProductDiv.appendChild(title);
        noProductDiv.appendChild(subtitle);
        productsGrid.appendChild(noProductDiv);
        return;
    }
    
    productsToRender.forEach(function(product) {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card bg-white rounded-xl overflow-hidden shadow-lg border border-tertiary hover:shadow-xl transition-all duration-300 animated-card dark:bg-gray-800 dark:border-gray-700';
    
    let stockStatus = 'EM ESTOQUE';
    let stockColor = 'bg-green-500';
    
    if (product.stock === 0) {
        stockStatus = 'ESGOTADO';
        stockColor = 'bg-red-500';
    } else if (product.stock <= 3) {
        stockStatus = 'ESTOQUE BAIXO';
        stockColor = 'bg-orange-500';
    }
    
    const isWishlisted = wishlist.find(function(item) {
        return item.id === product.id;
    });
    const heartClass = isWishlisted ? 'fas text-red-500' : 'far text-gray-400 hover:text-red-500 dark:text-gray-300';

    card.innerHTML = `
        <div class="relative image-container">
            <img 
                src="${product.image}" 
                alt="${product.name}" 
                class="w-full h-48 object-contain bg-gray-50 p-4 dark:bg-gray-900"
                loading="lazy"
                onerror="this.src='https://picsum.photos/300/200?random=99'; this.className='w-full h-48 object-cover'"
            >
            <div class="absolute top-2 right-2 ${stockColor} text-white px-2 py-1 rounded text-xs font-medium">
                ${stockStatus}
            </div>
        </div>
        <div class="p-4">
            <div class="flex items-start justify-between mb-2">
                <h3 class="font-semibold text-lg text-secondary flex-1 dark:text-white">${product.name}</h3>
                <span class="text-xs text-tertiary bg-gray-100 px-2 py-1 rounded ml-2 dark:bg-gray-700 dark:text-gray-300">${product.category}</span>
            </div>
            <p class="text-tertiary text-sm mb-3 line-clamp-2 dark:text-gray-400">${product.description}</p>
            <div class="flex items-center justify-between mb-3">
                <span class="text-2xl font-bold text-primary">R$ ${formatPrice(product.price)}</span>
                <span class="text-sm text-tertiary dark:text-gray-400">${product.stock} unidades</span>
            </div>
            <div class="flex space-x-2">
                <button 
                    onclick="addToCart(${product.id})" 
                    class="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-blue-400 transition-colors font-medium disabled:opacity-50"
                    ${product.stock === 0 ? 'disabled' : ''}
                >
                    <i class="fas fa-shopping-cart mr-2"></i>Comprar
                </button>
                <button 
                    onclick="toggleWishlist(${product.id})" 
                    class="p-2 rounded-lg border border-tertiary hover:bg-gray-100 transition-colors dark:border-gray-600 dark:hover:bg-gray-700"
                >
                    <i class="${heartClass} fa-heart"></i>
                </button>
                <button 
                    onclick="editProduct(${product.id})" 
                    class="p-2 rounded-lg border border-tertiary hover:bg-gray-100 transition-colors dark:border-gray-600 dark:hover:bg-gray-700"
                >
                    <i class="fas fa-edit text-gray-500 dark:text-gray-300"></i>
                </button>
                <button 
                    onclick="deleteProduct(${product.id})" 
                    class="p-2 rounded-lg border border-tertiary hover:bg-gray-100 transition-colors dark:border-gray-600 dark:hover:bg-gray-700"
                >
                    <i class="fas fa-trash text-red-500"></i>
                </button>
            </div>
        </div>
    `;
    
    return card;
}

function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedPrice = priceFilter.value;
    const selectedStock = stockFilter.value;
    
    const filteredProducts = products.filter(function(product) {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                              product.description.toLowerCase().includes(searchTerm);
        
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        
        let matchesPrice = true;
        switch (selectedPrice) {
            case 'all':
                matchesPrice = true;
                break;
            case 'low':
                matchesPrice = product.price < 1000;
                break;
            case 'medium':
                matchesPrice = product.price >= 1000 && product.price <= 5000;
                break;
            case 'high':
                matchesPrice = product.price > 5000;
                break;
        }
        
        let matchesStock = true;
        if (selectedStock === 'low') {
            matchesStock = product.stock <= 3 && product.stock > 0;
        } else if (selectedStock === 'out') {
            matchesStock = product.stock === 0;
        }
        
        return matchesSearch && matchesCategory && matchesPrice && matchesStock;
    });
    
    renderProducts(filteredProducts);
}

function clearFilters() {
    searchInput.value = '';
    categoryFilter.value = 'all';
    priceFilter.value = 'all';
    stockFilter.value = 'all';
    filterProducts();
}

function renderCategories() {
    categoriesGrid.textContent = '';
    
    categories.forEach(function(category) {
        const card = document.createElement('div');
        card.className = 'category-card bg-white rounded-xl p-4 shadow-sm border border-tertiary text-center cursor-pointer hover:shadow-md transition-all duration-300 dark:bg-gray-800 dark:border-gray-700';
        
        card.addEventListener('click', function() {
            categoryFilter.value = category.name.toLowerCase();
            filterProducts();
            
            categoryFilter.style.border = '2px solid #41a7f5';
            setTimeout(() => {
                categoryFilter.style.border = '1px solid #bdbdbd';
            }, 1000);
        });
        
        card.innerHTML = `
            <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 dark:bg-primary/20">
                <i class="fas fa-${category.icon} text-primary text-xl"></i>
            </div>
            <h3 class="font-semibold text-secondary dark:text-white">${category.name}</h3>
            <p class="text-sm text-tertiary mt-1 dark:text-gray-400">${category.count} produtos</p>
        `;
        
        categoriesGrid.appendChild(card);
    });
    
    updateProductCategorySelect();
}

function updateProductCategorySelect() {
    const options = productCategory.querySelectorAll('option');
    
    options.forEach((option, index) => {
        if (index > 0) {
            option.remove();
        }
    });
    
    categories.forEach(function(category) {
        const option = document.createElement('option');
        option.value = category.name.toLowerCase();
        option.textContent = category.name;
        productCategory.appendChild(option);
    });
}

function updateDashboard() {
    const totalProducts = products.reduce(function(sum, product) {
        return sum + product.stock;
    }, 0);
    
    const stockValue = products.reduce(function(sum, product) {
        return sum + (product.price * product.stock);
    }, 0);
    
    totalProductsEl.textContent = totalProducts;
    stockValueEl.textContent = `R$ ${formatPrice(stockValue)}`;
    totalCategoriesEl.textContent = categories.length;
    
    const todayOrders = orders.filter(function(order) {
        const orderDate = new Date(order.date).toDateString();
        const today = new Date().toDateString();
        return orderDate === today;
    }).length;
    
    todayOrdersEl.textContent = todayOrders;
}

// CORREÇÃO DA FUNÇÃO renderLowStockAlerts
function renderLowStockAlerts() {
    console.log('Função renderLowStockAlerts chamada');
    console.log('Elemento lowStockAlertsEl:', lowStockAlertsEl);
    
    if (!lowStockAlertsEl) {
        console.error('Elemento lowStockAlerts não encontrado!');
        return;
    }
    
    lowStockAlertsEl.textContent = '';
    
    // Filtra produtos com estoque baixo (maior que 0 e menor ou igual a 3)
    const lowStockProducts = products.filter(function(product) {
        return product.stock > 0 && product.stock <= 3;
    });
    
    console.log('Produtos com estoque baixo encontrados:', lowStockProducts.length);
    console.log('Todos os produtos:', products);
    
    if (lowStockProducts.length === 0) {
        lowStockAlertsEl.innerHTML = `
            <div class="text-center py-4 text-tertiary dark:text-gray-400">
                <i class="fas fa-check-circle text-xl mb-2"></i>
                <p class="text-sm">Nenhum alerta de estoque baixo.</p>
                <p class="text-xs mt-1">Os alertas aparecerão quando produtos tiverem 3 ou menos unidades em estoque.</p>
            </div>
        `;
        return;
    }
    
    lowStockProducts.forEach(function(product) {
        console.log('Criando alerta para:', product.name);
        const alertDiv = document.createElement('div');
        alertDiv.className = 'bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-3 mb-2 rounded-lg animated-alert dark:bg-yellow-900/30 dark:border-yellow-600 dark:text-yellow-200';
        alertDiv.innerHTML = `
            <div class="flex items-center justify-between">
                <p class="font-medium">
                    <i class="fas fa-exclamation-triangle mr-2"></i>
                    Estoque Baixo: ${product.name}
                </p>
                <span class="text-sm font-bold">${product.stock} un.</span>
            </div>
            <p class="text-xs mt-1 dark:text-yellow-300">Restam apenas ${product.stock} unidades em estoque</p>
        `;
        lowStockAlertsEl.appendChild(alertDiv);
    });
}

// FUNÇÃO DE TESTE PARA ALERTAS
function createLowStockTest() {
    console.log('Criando produtos de teste com estoque baixo...');
    
    // Adiciona alguns produtos com estoque baixo para teste
    const testProducts = [
        {
            id: Date.now() + 1,
            name: "Mouse Gamer Teste",
            price: 199.99,
            stock: 2, // Estoque baixo!
            description: "Mouse gamer para teste de alertas",
            category: "perifericos",
            image: "https://picsum.photos/300/200?random=100"
        },
        {
            id: Date.now() + 2,
            name: "Teclado Mecânico Teste",
            price: 399.99,
            stock: 1, // Estoque muito baixo!
            description: "Teclado mecânico para teste de alertas",
            category: "perifericos",
            image: "https://picsum.photos/300/200?random=101"
        }
    ];
    
    testProducts.forEach(product => {
        products.push(product);
    });
    
    saveToLocalStorage();
    updateCategoryCount();
    renderProducts();
    renderLowStockAlerts(); // Atualiza os alertas
    updateDashboard();
    
    console.log('Produtos de teste adicionados. Verifique os alertas de estoque baixo.');
    showNotification('Produtos de teste com estoque baixo adicionados!', 'success');
}

function renderWishlist() {
    wishlistGrid.textContent = '';
    
    if (wishlist.length === 0) {
        wishlistGrid.innerHTML = `
            <div class="col-span-full text-center py-12 text-tertiary dark:text-gray-400">
                <i class="fas fa-heart-broken text-4xl mb-4"></i>
                <p class="text-lg font-medium">Sua Lista de Desejos está vazia</p>
                <p class="text-sm mt-2">Adicione produtos clicando no ícone de coração.</p>
            </div>
        `;
        return;
    }
    
    wishlist.forEach(function(product) {
        const card = document.createElement('div');
        card.className = 'wishlist-card bg-white rounded-xl p-4 shadow-sm border border-tertiary flex items-center justify-between hover:shadow-md transition-all duration-300 dark:bg-gray-800 dark:border-gray-700';
        
        card.innerHTML = `
            <div class="flex items-center space-x-4">
                <img src="${product.image}" alt="${product.name}" class="w-12 h-12 object-contain bg-gray-50 p-1 rounded-lg dark:bg-gray-900">
                <div>
                    <h4 class="font-semibold text-secondary dark:text-white">${product.name}</h4>
                    <p class="text-sm text-primary font-bold">R$ ${formatPrice(product.price)}</p>
                </div>
            </div>
            <div class="flex space-x-2">
                <button 
                    onclick="addToCart(${product.id})" 
                    class="p-2 bg-primary text-white rounded-lg hover:bg-blue-400 transition-colors"
                >
                    <i class="fas fa-shopping-cart"></i>
                </button>
                <button 
                    onclick="toggleWishlist(${product.id})" 
                    class="p-2 bg-red-100 text-red-500 rounded-lg hover:bg-red-200 transition-colors dark:bg-red-900/30 dark:text-red-400"
                >
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        wishlistGrid.appendChild(card);
    });
}

function renderTeam() {
    const teamGrid = document.getElementById('teamGrid');
    if (!teamGrid) return;
    
    teamGrid.textContent = '';
    
    team.forEach(function(member) {
        const card = document.createElement('div');
        card.className = 'team-card bg-white rounded-xl p-6 shadow-lg border border-tertiary text-center hover:shadow-xl transition-all duration-300 dark:bg-gray-800 dark:border-gray-700';
        
        card.innerHTML = `
            <div class="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-4 border-primary/50">
                <img 
                    src="${member.image}" 
                    alt="${member.name}" 
                    class="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                    onerror="this.src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'"
                >
            </div>
            <h3 class="text-xl font-bold text-secondary mb-1 dark:text-white">${member.name}</h3>
            <p class="text-primary font-medium mb-3">${member.role}</p>
            <p class="text-sm text-tertiary mb-4 dark:text-gray-400">${member.description}</p>
        `;
        
        teamGrid.appendChild(card);
    });
}

function formatPrice(price) {
    return price.toFixed(2).replace('.', ',');
}

function saveToLocalStorage() {
    localStorage.setItem('techstore_products', JSON.stringify(products));
    localStorage.setItem('techstore_categories', JSON.stringify(categories));
    localStorage.setItem('techstore_cart', JSON.stringify(cart));
    localStorage.setItem('techstore_orders', JSON.stringify(orders));
    localStorage.setItem('techstore_wishlist', JSON.stringify(wishlist));
    localStorage.setItem('techstore_theme', currentTheme);
}

function showNotification(message, type) {
    let iconClass = '';
    
    const notification = document.createElement('div');
    notification.className = 'notification p-3 rounded-lg shadow-lg mb-2 animated-notification';
    
    switch (type) {
        case 'success':
            notification.className += ' bg-green-500 text-white';
            iconClass = 'fa-check-circle';
            break;
        case 'info':
            notification.className += ' bg-blue-500 text-white';
            iconClass = 'fa-info-circle';
            break;
        case 'error':
            notification.className += ' bg-red-500 text-white';
            iconClass = 'fa-exclamation-triangle';
            break;
        default:
            notification.className += ' bg-primary text-white';
            iconClass = 'fa-info-circle';
    }
    
    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <i class="fas ${iconClass}"></i>
            <span class="font-medium">${message}</span>
        </div>
    `;
    
    notificationArea.appendChild(notification);
    
    setTimeout(function() {
        if (notificationArea.contains(notification)) {
            notificationArea.removeChild(notification);
        }
    }, 3000);
}

// CORREÇÃO COMPLETA DA EDIÇÃO DE PRODUTOS
function editProduct(productId) {
    console.log('Editando produto ID:', productId);
    
    const product = products.find(function(p) {
        return p.id === productId;
    });
    
    if (product) {
        // CORREÇÃO: Preencher todos os campos corretamente
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productStock').value = product.stock;
        document.getElementById('productDescription').value = product.description;
        document.getElementById('productImage').value = product.image;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('modalTitle').textContent = 'Editar Produto';
        
        // CORREÇÃO: Mostrar o modal após preencher os dados
        const productModal = document.getElementById('productModal');
        productModal.classList.remove('hidden');
        
        console.log('Dados do produto preenchidos:', product);
    } else {
        console.error('Produto não encontrado com ID:', productId);
    }
}

function deleteProduct(productId) {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
        const product = products.find(function(p) {
            return p.id === productId;
        });
        
        if (product) {
            products = products.filter(function(p) {
                return p.id !== productId;
            });
            
            wishlist = wishlist.filter(function(p) {
                return p.id !== productId;
            });
            
            saveToLocalStorage();
            updateCategoryCount(); 
            renderProducts();
            renderWishlist(); 
            updateDashboard();
            renderLowStockAlerts(); // Atualizar alertas após deletar
            showNotification('Produto excluído com sucesso!', 'success');
        }
    }
}

function showClearProductsModal() {
    const clearProductsModal = document.getElementById('clearProductsModal');
    clearProductsModal.classList.remove('hidden');
}

function closeClearProductsModal() {
    const clearProductsModal = document.getElementById('clearProductsModal');
    clearProductsModal.classList.add('hidden');
}

function confirmClearAllProducts() {
    products = [];
    wishlist = [];
    saveToLocalStorage();
    updateCategoryCount(); 
    renderProducts();
    renderWishlist();
    updateDashboard();
    renderLowStockAlerts(); // Atualizar alertas
    closeClearProductsModal();
    showNotification('Todos os produtos foram removidos com sucesso!', 'success');
}

function updateCategoryCount() {
    categories.forEach(function(category) {
        category.count = 0;
    });
    
    products.forEach(function(product) {
        const category = categories.find(function(cat) {
            return cat.name.toLowerCase() === product.category;
        });
        
        if (category) {
            category.count++;
        }
    });
    
    saveToLocalStorage();
    renderCategories();
}

function toggleWishlist(productId) {
    const existingItem = wishlist.find(function(item) {
        return item.id === productId;
    });
    
    if (existingItem) {
        wishlist = wishlist.filter(function(item) {
            return item.id !== productId;
        });
        showNotification('Produto removido da Lista de Desejos!', 'info');
    } else {
        const productToAdd = products.find(function(p) {
            return p.id === productId;
        });
        
        if (productToAdd) {
            wishlist.push(productToAdd);
            showNotification('Produto adicionado à Lista de Desejos!', 'success');
        }
    }
    
    saveToLocalStorage();
    renderProducts(); 
    renderWishlist(); 
}

function addToCart(productId) {
    const product = products.find(function(p) {
        return p.id === productId;
    });
    
    if (!product || product.stock === 0) {
        showNotification('Produto esgotado!', 'error');
        return;
    }
    
    const existingItem = cart.find(function(item) {
        return item.id === productId;
    });
    
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity = existingItem.quantity + 1;
            showNotification('Mais um ' + product.name + ' adicionado ao carrinho!', 'success');
        } else {
            showNotification('Estoque máximo atingido para este item!', 'error');
            return;
        }
    } else {
        const newItem = {
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image 
        };
       
        cart.push(newItem);
        showNotification(product.name + ' adicionado ao carrinho!', 'success');
    }
    
    saveToLocalStorage();
    updateCartCount();
}

function updateCartCount() {
    const totalItems = cart.reduce(function(sum, item) {
        return sum + item.quantity;
    }, 0);
    
    cartCount.textContent = totalItems;
    
    if (totalItems > 0) {
        cartCount.style.backgroundColor = 'red';
        cartCount.style.transform = 'scale(1.1)';
    } else {
        cartCount.style.backgroundColor = 'gray';
        cartCount.style.transform = 'scale(1)';
    }
}

function showCartModal() {
    const cartModal = document.getElementById('cartModal');
    renderCartItems();
    cartModal.classList.remove('hidden');
}

function closeCartModal() {
    const cartModal = document.getElementById('cartModal');
    cartModal.classList.add('hidden');
}

function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    cartItems.textContent = '';
    
    if (cart.length === 0) {
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'text-center py-8 text-tertiary dark:text-gray-400';
        emptyDiv.innerHTML = `
            <i class="fas fa-shopping-cart text-4xl mb-4"></i>
            <p class="font-medium">Seu carrinho está vazio</p>
            <p class="text-sm mt-2">Adicione produtos para ver aqui</p>
        `;
        cartItems.appendChild(emptyDiv);
        cartTotal.textContent = 'R$ 0,00';
        return;
    }
    
    let total = 0;
    
    cart.forEach(function(item) {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'flex items-center space-x-4 p-3 bg-gray-50 rounded-lg dark:bg-gray-700';
        
        const subtotal = item.price * item.quantity;
        total += subtotal;
        
        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-contain bg-white p-2 rounded-lg dark:bg-gray-800">
            <div class="flex-1">
                <h4 class="font-semibold text-secondary dark:text-white">${item.name}</h4>
                <p class="text-sm text-tertiary dark:text-gray-400">R$ ${formatPrice(item.price)} x ${item.quantity}</p>
                <p class="text-primary font-bold">Subtotal: R$ ${formatPrice(subtotal)}</p>
            </div>
            <div class="flex items-center space-x-2">
                <button data-id="${item.id}" data-action="decrease" class="quantity-btn p-1 bg-white border border-tertiary rounded-full hover:bg-gray-200 transition-colors dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-600">
                    <i class="fas fa-minus text-xs dark:text-white"></i>
                </button>
                <span class="font-medium dark:text-white">${item.quantity}</span>
                <button data-id="${item.id}" data-action="increase" class="quantity-btn p-1 bg-white border border-tertiary rounded-full hover:bg-gray-200 transition-colors dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-600">
                    <i class="fas fa-plus text-xs dark:text-white"></i>
                </button>
                <button data-id="${item.id}" class="remove-btn p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 transition-colors dark:bg-red-900/30 dark:text-red-400">
                    <i class="fas fa-trash text-sm"></i>
                </button>
            </div>
        `;
        
        cartItems.appendChild(itemDiv);
    });
    
    document.querySelectorAll('.quantity-btn').forEach(function(button) {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const action = this.getAttribute('data-action');
            updateCartQuantity(productId, action);
        });
    });
    
    document.querySelectorAll('.remove-btn').forEach(function(button) {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
    
    cartTotal.textContent = 'R$ ' + formatPrice(total);
}

function updateCartQuantity(productId, action) {
    const cartItem = cart.find(function(item) {
        return item.id === productId;
    });
    
    if (!cartItem) return;
    
    const product = products.find(function(p) {
        return p.id === productId;
    });
    
    if (action === 'increase') {
        if (cartItem.quantity < product.stock) {
            cartItem.quantity++;
            showNotification(`Quantidade de ${product.name} aumentada para ${cartItem.quantity}`, 'success');
        } else {
            showNotification('Estoque máximo atingido para este produto!', 'error');
            return;
        }
    } else if (action === 'decrease') {
        if (cartItem.quantity > 1) {
            cartItem.quantity--;
            showNotification(`Quantidade de ${product.name} diminuída para ${cartItem.quantity}`, 'info');
        } else {
            removeFromCart(productId);
            return;
        }
    }
    
    saveToLocalStorage();
    updateCartCount();
    renderCartItems();
}

function removeFromCart(productId) {
    const cartItem = cart.find(function(item) {
        return item.id === productId;
    });
    
    if (cartItem) {
        cart = cart.filter(function(item) {
            return item.id !== productId;
        });
        
        const product = products.find(function(p) {
            return p.id === productId;
        });
        
        showNotification(`${product.name} removido do carrinho!`, 'info');
        saveToLocalStorage();
        updateCartCount();
        renderCartItems();
    }
}

function clearCart() {
    if (cart.length === 0) {
        showNotification('O carrinho já está vazio!', 'info');
        return;
    }
    
    if (confirm('Tem certeza que deseja esvaziar o carrinho?')) {
        cart = [];
        saveToLocalStorage();
        updateCartCount();
        renderCartItems();
        showNotification('Carrinho esvaziado com sucesso!', 'success');
    }
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Carrinho vazio!', 'error');
        return;
    }
    
    let hasStockIssue = false;
    let stockIssues = [];
    
    cart.forEach(function(item) {
        const product = products.find(function(p) {
            return p.id === item.id;
        });
        
        if (!product || product.stock < item.quantity) {
            hasStockIssue = true;
            stockIssues.push(item.name);
        }
    });
    
    if (hasStockIssue) {
        showNotification('Estoque insuficiente para: ' + stockIssues.join(', '), 'error');
        return;
    }
    
    const orderTotal = cart.reduce(function(sum, item) {
        return sum + (item.price * item.quantity);
    }, 0);
    
    const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: [...cart],
        total: orderTotal,
        status: 'completed'
    };
    
    cart.forEach(function(cartItem) {
        const product = products.find(function(p) {
            return p.id === cartItem.id;
        });
        if (product) {
            product.stock = product.stock - cartItem.quantity;
        }
    });
    
    orders.push(order);
    cart = [];
    
    saveToLocalStorage();
    updateCategoryCount(); 
    updateCartCount();
    renderProducts();
    updateDashboard();
    renderCartItems();
    renderLowStockAlerts(); // Atualizar alertas após checkout
    closeCartModal();
    
    showNotification(`Pedido #${order.id} realizado com sucesso! Total: R$ ${formatPrice(order.total)}`, 'success');
}

function showProductForm() {
    const productModal = document.getElementById('productModal');
    const modalTitle = document.getElementById('modalTitle');
    const productForm = document.getElementById('productForm');
    
    // CORREÇÃO: Limpar o productId para garantir que seja um novo produto
    productForm.reset();
    document.getElementById('productId').value = '';
    
    modalTitle.textContent = 'Adicionar Produto';
    productModal.classList.remove('hidden');
}

function closeModal() {
    const productModal = document.getElementById('productModal');
    productModal.classList.add('hidden');
}

// CORREÇÃO COMPLETA DA FUNÇÃO DE SUBMIT DO PRODUTO
function handleProductSubmit(event) {
    event.preventDefault();
    
    const productId = document.getElementById('productId').value;
    const productName = document.getElementById('productName').value;
    const productPrice = parseFloat(document.getElementById('productPrice').value);
    const productStock = parseInt(document.getElementById('productStock').value);
    const productDescription = document.getElementById('productDescription').value;
    const productCategory = document.getElementById('productCategory').value;
    const productImage = document.getElementById('productImage').value || `https://picsum.photos/300/200?random=${Date.now()}`;
    
    console.log('=== SUBMIT DO PRODUTO ===');
    console.log('Product ID:', productId, 'Tipo:', typeof productId);
    console.log('Product Name:', productName);
    
    if (productId && productId !== '') {
        // CORREÇÃO: Editar produto existente
        const productIdNum = parseInt(productId);
        const productIndex = products.findIndex(p => p.id === productIdNum);
       
        console.log('Índice encontrado:', productIndex);
        
        if (productIndex !== -1) {
            products[productIndex] = {
                ...products[productIndex],
                name: productName,
                price: productPrice,
                stock: productStock,
                description: productDescription,
                category: productCategory,
                image: productImage
            };
            showNotification('Produto atualizado com sucesso!', 'success');
            console.log('Produto atualizado:', products[productIndex]);
        } else {
            console.error('Produto não encontrado para edição');
            showNotification('Erro: Produto não encontrado!', 'error');
            return;
        }
    } else {
        // Adicionar novo produto
        const newProduct = {
            id: Date.now(),
            name: productName,
            price: productPrice,
            stock: productStock,
            description: productDescription,
            category: productCategory,
            image: productImage
        };
        
        console.log('Novo produto:', newProduct);
        
        products.push(newProduct);
        showNotification('Produto adicionado com sucesso!', 'success');
    }
    
    saveToLocalStorage();
    updateCategoryCount(); 
    renderProducts();
    updateDashboard();
    renderCategories();
    renderLowStockAlerts(); // Atualizar alertas
    closeModal();
}

function showCategoryForm() {
    const categoryModal = document.getElementById('categoryModal');
    categoryModal.classList.remove('hidden');
}

function closeCategoryModal() {
    const categoryModal = document.getElementById('categoryModal');
    categoryModal.classList.add('hidden');
}

function handleCategorySubmit(event) {
    event.preventDefault();
    
    const categoryName = document.getElementById('categoryName').value;
    const categoryIcon = document.getElementById('categoryIcon').value;
    
    const newCategory = {
        id: Date.now(),
        name: categoryName,
        icon: categoryIcon,
        count: 0
    };
    
    categories.push(newCategory);
    
    saveToLocalStorage();
    updateCategoryCount(); 
    renderCategories();
    closeCategoryModal();
    showNotification('Categoria criada com sucesso!', 'success');
}

function generateReport() {
    updateReports();
    showNotification('Relatório atualizado com sucesso!', 'success');
}

function updateReports() {
    updateSalesChart();
    updateStockStatus();
    updateReportStats();
    updateRecentOrders();
}

function updateSalesChart() {
    const ctx = document.getElementById('categoryChart');
    if (!ctx) return;

    const categorySales = {};
    
    orders.forEach(order => {
        order.items.forEach(item => {
            const product = products.find(p => p.id === item.id);
            if (product) {
                const category = product.category;
                if (!categorySales[category]) {
                    categorySales[category] = 0;
                }
                categorySales[category] += item.quantity;
            }
        });
    });

    const chartCategories = Object.keys(categorySales);
    const chartData = Object.values(categorySales);

    if (window.categoryChartInstance) {
        window.categoryChartInstance.destroy();
    }

    window.categoryChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: chartCategories,
            datasets: [{
                label: 'Unidades Vendidas',
                data: chartData,
                backgroundColor: [
                    'rgba(65, 167, 245, 0.8)', 
                    'rgba(0, 0, 0, 0.8)',     
                    'rgba(189, 189, 189, 0.8)', 
                    'rgba(255, 99, 132, 0.8)',
                    'rgba(255, 159, 64, 0.8)',
                    'rgba(75, 192, 192, 0.8)',
                    'rgba(153, 102, 255, 0.8)',
                    'rgba(255, 205, 86, 0.8)'
                ],
                borderColor: [
                    'rgba(65, 167, 245, 1)',
                    'rgba(0, 0, 0, 1)',
                    'rgba(189, 189, 189, 1)',
                    'rgba(255, 99, 132, 1)',
                    'rgba(255, 159, 64, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 205, 86, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: 'Vendas por Categoria (Unidades)'
                }
            }
        }
    });
}

function updateStockStatus() {
    const stockStatusList = document.getElementById('stockStatusList');
    if (!stockStatusList) return;
    
    stockStatusList.textContent = '';
    
    const criticalStock = products.filter(p => p.stock <= 5 && p.stock > 0);
    
    if (criticalStock.length === 0) {
        stockStatusList.innerHTML = `
            <li class="text-center py-4 text-tertiary dark:text-gray-400">
                <i class="fas fa-box-open text-xl mb-2"></i>
                <p class="text-sm">Nenhum produto em estoque crítico.</p>
            </li>
        `;
        return;
    }
    
    criticalStock.forEach(p => {
        const li = document.createElement('li');
        li.className = 'flex justify-between items-center p-2 border-b border-tertiary/50 last:border-b-0 dark:border-gray-700';
        li.innerHTML = `
            <span class="font-medium text-secondary dark:text-white">${p.name}</span>
            <span class="text-sm font-bold text-red-500">${p.stock} un.</span>
        `;
        stockStatusList.appendChild(li);
    });
}

function updateReportStats() {
    const totalRevenueEl = document.getElementById('totalRevenue');
    const avgOrderValueEl = document.getElementById('avgOrderValue');
    const totalOrdersEl = document.getElementById('totalOrders');
   
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    
    totalRevenueEl.textContent = `R$ ${formatPrice(totalRevenue)}`;
    avgOrderValueEl.textContent = `R$ ${formatPrice(avgOrderValue)}`;
    totalOrdersEl.textContent = totalOrders;
}

function updateRecentOrders() {
    const recentOrdersList = document.getElementById('recentOrdersList');
    if (!recentOrdersList) return;
    
    recentOrdersList.textContent = '';
    
    const recentOrders = orders.slice(-5).reverse();
    
    if (recentOrders.length === 0) {
        recentOrdersList.innerHTML = `
            <li class="text-center py-4 text-tertiary dark:text-gray-400">
                <i class="fas fa-shopping-bag text-xl mb-2"></i>
                <p class="text-sm">Nenhum pedido recente.</p>
            </li>
        `;
        return;
    }
    
    recentOrders.forEach(order => {
        const li = document.createElement('li');
        li.className = 'flex justify-between items-center p-2 border-b border-tertiary/50 last:border-b-0 dark:border-gray-700';
        li.innerHTML = `
            <div class="flex items-center space-x-2">
                <i class="fas fa-receipt text-primary"></i>
                <span class="font-medium text-secondary dark:text-white">Pedido #${order.id}</span>
            </div>
            <span class="text-sm font-bold text-green-600">R$ ${formatPrice(order.total)}</span>
        `;
        recentOrdersList.appendChild(li);
    });
}

// Função de teste para debug
function addTestProduct() {
    const newProduct = {
        id: Date.now(),
        name: "Produto Teste " + Date.now(),
        price: 999.99,
        stock: 10,
        description: "Este é um produto de teste",
        category: "notebooks",
        image: "https://picsum.photos/300/200?random=" + Date.now()
    };
    
    products.push(newProduct);
    saveToLocalStorage();
    updateCategoryCount();
    renderProducts();
    updateDashboard();
    renderLowStockAlerts(); // Atualizar alertas
    showNotification('Produto teste adicionado!', 'success');
}