const productForm = document.querySelector('#productForm');
const nameInput = document.querySelector('#name');
const categoryInput = document.querySelector('#category');
const priceInput = document.querySelector('#price');
const imgInput = document.querySelector('#img');
const productsTableBody = document.querySelector('#productsTable tbody');
const submitBtn = document.querySelector('input[type="submit"]');

// --- Local Storage ---
let products = JSON.parse(localStorage.getItem('products')) || [];
let lastId = parseInt(localStorage.getItem("lastId")) || 0
let editId = parseInt(localStorage.getItem("editId")) || 0



// --- Functions  ---
const saveProducts = () => {
    localStorage.setItem('products', JSON.stringify(products));
};

// --- Read Function ---
const readAdminTable = () => {
    productsTableBody.innerHTML = '';
    products.forEach(product => {
        const row = `
                <tr>
                    <td>${product.name}</td>
                    <td>${product.category}</td>
                    <td>$${product.price}</td>
                    <td><img src="${product.img}" alt="${product.name}" class="preview-img"></td>
                    <td>
                        <button class="edit-btn" data-id="${product.id}">Edit</button>
                        <button class="delete-btn" data-id="${product.id}">Delete</button>
                    </td>
                </tr>
            `;
        productsTableBody.innerHTML += row;
    });
};

// --- Event  ---

// Form submission (Add/Edit)
productForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = parseInt(localStorage.getItem("editId"))
    const newProduct = {
        id: parseInt(lastId) + 1,
        name: nameInput.value,
        category: categoryInput.value,
        price: parseFloat(priceInput.value),
        img: imgInput.value,
    };

    if (id) { // Editing
        const index = products.findIndex(p => p.id === newProduct.id);
          products.map((product) => {
        if (product.id == id) {
            product.name = newProduct.name
            product.category = newProduct.category
            product.price = newProduct.price
            product.img = newProduct.img  
        }})
        submitBtn.value = 'Add Product';
    } else { // Adding
        products.push(newProduct);
        lastId = newProduct.id
        localStorage.setItem("lastId", lastId)
    }

    saveProducts();
    productForm.reset();
    localStorage.setItem("editId","")
    readAdminTable();
});

// Table click (Delete/Edit)
productsTableBody.addEventListener('click', (e) => {
    const id = e.target.dataset.id;
    if (e.target.classList.contains('delete-btn')) {
        products = products.filter(p => p.id != id);
        saveProducts();
        readAdminTable();
    } else if (e.target.classList.contains('edit-btn')) {
        const product = products.find(p => p.id == id);
        localStorage.setItem("editId",id)
        nameInput.value = product.name;
        categoryInput.value = product.category;
        priceInput.value = product.price;
        imgInput.value = product.img;
        submitBtn.value = 'Update Product';
    }
});

// --- Initial Read ---
readAdminTable();
