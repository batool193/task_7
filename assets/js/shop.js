const searchInput = document.querySelector('#searchInput');
const categoryFilter = document.querySelector('#categoryFilter');
const priceSort = document.querySelector('#priceSort');
const carouselInner = document.querySelector('#carouselInner');
const productCarousel = document.querySelector('#productCarousel');

// --- Load products from Local Storage ---
const allProducts = JSON.parse(localStorage.getItem('products')) || [];

// Read
const readCarousel = (productsToDisplay) => {
    carouselInner.innerHTML = '';

    if (productsToDisplay.length === 0) {
        carouselInner.innerHTML = `
                <div class="carousel-item active">
                    <div class="d-flex justify-content-center align-items-center" style="height: 400px;">
                        <p class="no-products">No products found.</p>
                    </div>
                </div>
            `;
        // Hide carousel controls if no products
        productCarousel.querySelector('.carousel-control-prev').style.display = 'none';
        productCarousel.querySelector('.carousel-control-next').style.display = 'none';
        return;
    }

    // Show carousel controls
    productCarousel.querySelector('.carousel-control-prev').style.display = 'block';
    productCarousel.querySelector('.carousel-control-next').style.display = 'block';


    productsToDisplay.forEach((product, index) => {
        const isActive = index === 0 ? 'active' : ''; 
        const item = `
                <div class="carousel-item ${isActive}">
                    <img src="${product.img}" class="d-block w-100 carousel-img" alt="${product.name}">
                    <div class="carousel-caption d-none d-md-block">
                        <h5>${product.name}</h5>
                        <p>$${product.price} - ${product.category}</p>
                    </div>
                </div>
            `;
        carouselInner.innerHTML += item;
    });
};

// category filter dropdown
const updateCategoryFilter = () => {
    const categories = [];
    const allCategories = allProducts.map(p => p.category);
    allCategories.forEach(category => {
        if (!categories.includes(category)) {
            categories.push(category);
        }
    })
    categories.forEach(category => {
        const option = `<option value="${category}">${category}</option>`;
        categoryFilter.innerHTML += option;
    });
};

// --- Filtering and Sorting  ---
const applyFiltersAndSort = () => {
    let filteredProducts = [...allProducts];
    const searchName = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const sortOrder = priceSort.value;

    // 1. Filter by search name
    if (searchName) {
        filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(searchName));
    }

    // 2. Filter by category
    if (selectedCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
    }

    // 3. Sort by price
    switch (sortOrder) {
        case 'asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
    }

    // send the filtered/sorted products to carousel
    readCarousel(filteredProducts);
};

// --- Event Listeners ---
searchInput.addEventListener('input', applyFiltersAndSort);
categoryFilter.addEventListener('change', applyFiltersAndSort);
priceSort.addEventListener('change', applyFiltersAndSort);

// --- Initial Read ---
updateCategoryFilter();
readCarousel(allProducts);
