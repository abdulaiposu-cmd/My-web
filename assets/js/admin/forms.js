function resetProductForm() {
    document.getElementById('productId').value = '';
    document.getElementById('productName').value = '';
    document.getElementById('productPrice').value = '';
    document.getElementById('productTotalReturn').value = '';
    document.getElementById('productDailyEarning').value = '';
    document.getElementById('productDuration').value = '';
    document.getElementById('productStatus').value = 'Active';
    document.getElementById('productDetails').value = '';
    const imgInput = document.getElementById('productImage');
    if (imgInput) { imgInput.value = ''; imgInput.removeAttribute('data-current'); }
    const urlInput = document.getElementById('productImageUrl');
    if (urlInput) urlInput.value = '';
    document.getElementById('productModalTitle').textContent = 'Add Product';
}

function resetUserForm() {
    document.getElementById('userId').value = '';
    document.getElementById('userName').value = '';
    document.getElementById('userEmail').value = '';
    document.getElementById('userPhone').value = '';
    document.getElementById('userPassword').value = '';
    document.getElementById('userRole').value = 'User';
    document.getElementById('userStatus').value = 'Active';
    document.getElementById('userModalTitle').textContent = 'Add User';
}

function populateProductForm(product) {
    document.getElementById('productId').value = product.id;
    document.getElementById('productName').value = product.name;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productTotalReturn').value = product.totalReturn || '';
    document.getElementById('productDailyEarning').value = product.dailyEarning || '';
    document.getElementById('productDuration').value = product.duration;
    document.getElementById('productStatus').value = product.status;
    document.getElementById('productDetails').value = product.details || '';
    const imgInput = document.getElementById('productImage');
    if (imgInput) { imgInput.value = ''; imgInput.setAttribute('data-current', product.image || ''); }
    const urlInput = document.getElementById('productImageUrl');
    if (urlInput) urlInput.value = (product.image && product.image.startsWith('http')) ? product.image : '';
    document.getElementById('productModalTitle').textContent = 'Edit Product';
}

function populateUserForm(user) {
    document.getElementById('userId').value = user.id;
    document.getElementById('userName').value = user.name;
    document.getElementById('userEmail').value = user.email;
    document.getElementById('userPhone').value = user.phone;
    document.getElementById('userPassword').value = user.password;
    document.getElementById('userRole').value = user.role;
    document.getElementById('userStatus').value = user.status;
    document.getElementById('userModalTitle').textContent = 'Edit User';
}

function handleProductFormSubmit(event) {
    event.preventDefault();
    const id = parseInt(document.getElementById('productId').value, 10);
    const name = document.getElementById('productName').value.trim();
    const price = parseInt(document.getElementById('productPrice').value, 10);
    const totalReturn = parseInt(document.getElementById('productTotalReturn').value, 10);
    const dailyEarning = parseInt(document.getElementById('productDailyEarning').value, 10);
    const duration = parseInt(document.getElementById('productDuration').value, 10);
    const status = document.getElementById('productStatus').value;
    const imageInput = document.getElementById('productImage');
    const details = document.getElementById('productDetails').value.trim();

    const file = imageInput.files && imageInput.files[0];

    if (!name || !price || !duration || !totalReturn || !dailyEarning) {
        alert('Please fill in all required product fields.');
        return;
    }

    function saveProduct(imageData) {
        if (id) {
            const product = sampleProducts.find(item => item.id === id);
            if (product) {
                product.name = name;
                product.price = price;
                product.totalReturn = totalReturn;
                product.dailyEarning = dailyEarning;
                product.duration = duration;
                product.status = status;
                if (imageData) product.image = imageData;
                product.details = details;
            }
        } else {
            sampleProducts.push({
                id: getNextProductId(),
                name,
                price,
                totalReturn,
                dailyEarning,
                duration,
                status,
                invested: 0,
                image: imageData || '',
                details
            });
        }

        persistData();
        renderProductTable();
        renderInvestmentChart();
        closeModal('productModal');
        resetProductForm();
    }

    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            saveProduct(e.target.result);
        };
        reader.readAsDataURL(file);
    } else {
        const urlInput = document.getElementById('productImageUrl');
        const curImage = (urlInput && urlInput.value) ? urlInput.value.trim() : (imageInput.getAttribute('data-current') || '');
        saveProduct(curImage);
    }
}

function handleUserFormSubmit(event) {
    event.preventDefault();
    const id = parseInt(document.getElementById('userId').value, 10);
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const phone = document.getElementById('userPhone').value.trim();
    const password = document.getElementById('userPassword').value.trim();
    const role = document.getElementById('userRole').value;
    const status = document.getElementById('userStatus').value;

    if (!name || !email || !phone || !password) {
        alert('Please fill in all required user fields.');
        return;
    }

    if (id) {
        const user = sampleUsers.find(item => item.id === id);
        if (user) {
            user.name = name;
            user.email = email;
            user.phone = phone;
            user.password = password;
            user.role = role;
            user.status = status;
        }
    } else {
        sampleUsers.push({ id: getNextUserId(), name, email, phone, password, role, status, balance: 0, totalInvested: 0 });
    }

    persistData();
    renderUserTable();
    closeModal('userModal');
    resetUserForm();
}
