// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeMDC();
    setupEventListeners();
    loadUserData();
});

// Initialize Material Design Components
function initializeMDC() {
    const textFields = document.querySelectorAll('.mdc-text-field');
    textFields.forEach(textField => {
        mdc.textField.MDCTextField.attachTo(textField);
    });

    const buttons = document.querySelectorAll('.mdc-button');
    buttons.forEach(button => {
        mdc.ripple.MDCRipple.attachTo(button);
    });
}

// ============================================
// EVENT LISTENERS SETUP
// ============================================

function setupEventListeners() {
    // Navigation links (bottom nav)
    const navLinks = document.querySelectorAll('.bottom-nav-item');
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavClick);
    });

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }

    // Deposit button
    const depositBtn = document.getElementById('depositBtn');
    if (depositBtn) {
        depositBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showSection('deposit');
            updateMaxWithdraw();
            syncTransactionBalance('deposit');
        });
    }

    // Withdraw button
    const withdrawBtn = document.getElementById('withdrawBtn');
    if (withdrawBtn) {
        withdrawBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showSection('withdraw');
            updateMaxWithdraw();
            syncTransactionBalance('withdraw');
        });
    }

    // Deposit screen controls
    const closeDepositScreenBtn = document.getElementById('closeDepositScreenBtn');
    const cancelDepositBtn = document.getElementById('cancelDepositBtn');
    const depositForm = document.getElementById('depositForm');
    if (closeDepositScreenBtn) closeDepositScreenBtn.addEventListener('click', function(e) { e.preventDefault(); showSection('home'); });
    if (cancelDepositBtn) cancelDepositBtn.addEventListener('click', function(e) { e.preventDefault(); showSection('home'); });
    if (depositForm) depositForm.addEventListener('submit', handleDepositSubmit);

    // Withdraw screen controls
    const closeWithdrawScreenBtn = document.getElementById('closeWithdrawScreenBtn');
    const cancelWithdrawBtn = document.getElementById('cancelWithdrawBtn');
    const withdrawForm = document.getElementById('withdrawForm');
    if (closeWithdrawScreenBtn) closeWithdrawScreenBtn.addEventListener('click', function(e) { e.preventDefault(); showSection('home'); });
    if (cancelWithdrawBtn) cancelWithdrawBtn.addEventListener('click', function(e) { e.preventDefault(); showSection('home'); });
    if (withdrawForm) withdrawForm.addEventListener('submit', handleWithdrawSubmit);

    // Success modal
    const closeSuccessModal = document.getElementById('closeSuccessModal');
    if (closeSuccessModal) {
        closeSuccessModal.addEventListener('click', closeSuccessModalFunc);
    }

    // Notifications button opens the notifications screen
    const notificationsBtn = document.getElementById('notificationsBtn');
    if (notificationsBtn) {
        notificationsBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showSection('notifications');
        });
    }

    // Top app bar Settings button
    const topSettingsBtn = document.getElementById('topSettingsBtn');
    if (topSettingsBtn) {
        topSettingsBtn.addEventListener('click', function(e) {
            e.preventDefault();
            setActiveNavSection('settings');
            showSection('settings');
        });
    }

    // Top app bar About button
    const topAboutBtn = document.getElementById('topAboutBtn');
    if (topAboutBtn) {
        topAboutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showSection('about');
        });
    }

    
    // How to Earn tabs
    const earnTabBtns = document.querySelectorAll('.earn-tab-btn');
    earnTabBtns.forEach(btn => {
        btn.addEventListener('click', handleEarnTabClick);
    });

    // Invite copy buttons
    const copyInviteLinkBtn = document.getElementById('copyInviteLinkBtn');
    const copyInviteCodeBtn = document.getElementById('copyInviteCodeBtn');
    if (copyInviteLinkBtn) {
        copyInviteLinkBtn.addEventListener('click', () => copyInputValue('inviteLinkInput', copyInviteLinkBtn));
    }
    if (copyInviteCodeBtn) {
        copyInviteCodeBtn.addEventListener('click', () => copyInputValue('inviteCodeInput', copyInviteCodeBtn));
    }

    // Lucky Spin button
    const spinButton = document.getElementById('spinButton');
    if (spinButton) {
        spinButton.addEventListener('click', handleSpin);
    }

    const marketplaceGrid = document.getElementById('marketplaceGrid');
    if (marketplaceGrid) {
        marketplaceGrid.addEventListener('click', handleMarketplaceClick);
    }

    // Messages list click handler (delegation) for mark-as-read and delete
    const messagesList = document.getElementById('messagesList');
    if (messagesList) {
        messagesList.addEventListener('click', function(e) {
            const deleteBtn = e.target.closest('.message-delete');
            if (deleteBtn) {
                e.preventDefault();
                const id = parseInt(deleteBtn.dataset.id, 10);
                if (!id) return;
                if (confirm('Delete this message?')) {
                    deleteMessageById(id);
                }
                return;
            }

            const item = e.target.closest('.message-item');
            if (item) {
                const id = parseInt(item.dataset.id, 10);
                if (!id) return;
                // mark as read
                markMessageRead(id);
            }
        });
    }
}

// ============================================
// NAVIGATION HANDLING
// ============================================

function handleNavClick(e) {
    e.preventDefault();

    const section = e.currentTarget.getAttribute('data-section');
    if (!section) return;

    // Update active states
    updateActiveNav(e.currentTarget);
    showSection(section);
}

function updateActiveNav(clickedLink) {
    // Remove active class from all links
    const allNavLinks = document.querySelectorAll('.bottom-nav-item');
    allNavLinks.forEach(link => {
        link.classList.remove('active');
    });

    // Add active class to clicked link
    clickedLink.classList.add('active');
}

function setActiveNavSection(sectionName) {
    const navLink = document.querySelector(`.bottom-nav-item[data-section="${sectionName}"]`);
    if (navLink) {
        updateActiveNav(navLink);
    }
}

function showSection(sectionName) {
    // Hide all sections
    const allSections = document.querySelectorAll('.content-section');
    allSections.forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    const selectedSection = document.getElementById(sectionName + 'Section');
    if (selectedSection) {
        selectedSection.classList.add('active');
    }

    // Scroll to top
    window.scrollTo(0, 70);
}

// ============================================
// HOW TO EARN TAB HANDLING
// ============================================

function handleEarnTabClick(e) {
    e.preventDefault();

    const tabName = e.currentTarget.getAttribute('data-tab');
    if (!tabName) return;

    // Remove active class from all tab buttons
    const allTabBtns = document.querySelectorAll('.earn-tab-btn');
    allTabBtns.forEach(btn => {
        btn.classList.remove('active');
    });

    // Add active class to clicked button
    e.currentTarget.classList.add('active');

    // Hide all tab contents
    const allTabContents = document.querySelectorAll('.earn-tab-content');
    allTabContents.forEach(content => {
        content.classList.remove('active');
    });

    // Show selected tab content
    const selectedContent = document.getElementById(tabName);
    if (selectedContent) {
        selectedContent.classList.add('active');
    }
}

// ============================================
// MOBILE MENU HANDLING
// ============================================

// No longer needed - bottom nav is always visible

// ============================================
// USER DATA MANAGEMENT
// ============================================

function loadUserData() {
    // Get user data from localStorage (set after login)
    const userData = localStorage.getItem('userData');
    
    if (userData) {
        try {
            const user = JSON.parse(userData);
            document.getElementById('userName').textContent = user.fullName || 'User Name';
            document.getElementById('userEmail').textContent = user.email || 'user@email.com';
            
            // Set avatar initials
            const initials = user.fullName
                .split(' ')
                .map(name => name.charAt(0))
                .join('')
                .toUpperCase()
                .slice(0, 2);
            
            const userAvatarMini = document.getElementById('userAvatarMini');
            if (user.avatar) {
                userAvatarMini.style.backgroundImage = `url(${user.avatar})`;
                userAvatarMini.style.backgroundSize = 'cover';
                userAvatarMini.style.backgroundPosition = 'center';
                userAvatarMini.innerHTML = '';
            } else if (initials.length > 0) {
                userAvatarMini.innerHTML = `<span style="font-size: 18px; font-weight: 600; color: white;">${initials}</span>`;
                userAvatarMini.style.backgroundImage = '';
            }

            // Set balance (simulated)
            const balance = user.balance || 1250000;
            const balanceAmount = document.getElementById('balanceAmount');
            if (balanceAmount) {
                balanceAmount.textContent = `Le ${balance.toLocaleString()}`;
            }

            // Grant 20 free spins for testing
            if (user.availableSpins === undefined || user.availableSpins < 20) {
                user.availableSpins = 20;
                localStorage.setItem('userData', JSON.stringify(user));
            }

            // Initialize invite link, code, and invite summary
            initializeInviteFields(user);
            renderInviteParties(user);
            updateAvailableSpins(user);
            renderNotifications();
            renderSettingsPanel(user);
            renderMarketplace();
            renderOrdersList();
        } catch (error) {
            console.error('Error loading user data:', error);
        }
    }
}

function initializeInviteFields(user) {
    const inviteCode = user.inviteCode || generateInviteCode();
    if (!user.inviteCode) {
        user.inviteCode = inviteCode;
        localStorage.setItem('userData', JSON.stringify(user));
    }

    const inviteLinkInput = document.getElementById('inviteLinkInput');
    const inviteCodeInput = document.getElementById('inviteCodeInput');

    if (inviteLinkInput) {
        inviteLinkInput.value = `https://agrohub-sl.com/user/register?invite_code=${inviteCode}`;
    }
    if (inviteCodeInput) {
        inviteCodeInput.value = inviteCode;
    }
}

function generateInviteCode() {
    return Math.floor(1000000 + Math.random() * 9000000).toString();
}

function getMarketProducts() {
    return JSON.parse(localStorage.getItem('sampleProducts') || '[]');
}

function getUserOrders() {
    return JSON.parse(localStorage.getItem('userOrders') || '[]');
}

function saveUserOrders(orders) {
    localStorage.setItem('userOrders', JSON.stringify(orders));
}

function renderMarketplace() {
    const marketplaceGrid = document.getElementById('marketplaceGrid');
    if (!marketplaceGrid) return;

    const products = getMarketProducts();
    if (!products.length) {
        marketplaceGrid.innerHTML = '<div class="empty-state">No products available yet. Check back soon.</div>';
        return;
    }

    marketplaceGrid.innerHTML = products.map(product => {
        const isPending = product.status === 'Pending';
        const isClosed = product.status === 'Closed';
        const actionButton = isPending
            ? `<button class="mdc-button invest-button invest-disabled" disabled>Coming Up Soon</button>`
            : isClosed
                ? `<button class="mdc-button invest-button invest-disabled" disabled>Closed</button>`
                : `<button class="mdc-button invest-button" data-id="${product.id}">Invest</button>`;

        return `
        <div class="product-card">
            <div class="product-image">
                ${product.image ? `<img src="${product.image}" alt="${product.name}">` : '<div class="placeholder-image"><span class="material-icons">image</span></div>'}
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                ${isPending ? '<div class="product-tag pending">Coming Up Soon</div>' : ''}
                <p>${product.details || 'No description available.'}</p>
                <div class="product-attributes">
                    <span>Duration: ${product.duration} days</span>
                    <span>Total Return: ${product.totalReturn ? formatCurrency(product.totalReturn) : 'N/A'}</span>
                    <span>Daily: ${product.dailyEarning ? formatCurrency(product.dailyEarning) : 'N/A'}</span>
                </div>
                <div class="product-footer product-footer-grid">
                    <span class="product-price">${formatCurrency(product.price)}</span>
                    ${actionButton}
                </div>
            </div>
        </div>
    `;
    }).join('');
}

function getDaysLeft(order) {
    const startDate = order.startDate ? new Date(order.startDate) : new Date(order.date);
    const elapsedDays = Math.floor((Date.now() - startDate.getTime()) / (24 * 60 * 60 * 1000));
    return Math.max(0, order.duration - elapsedDays);
}

function renderOrdersList() {
    const ordersList = document.getElementById('ordersList');
    if (!ordersList) return;

    const orders = getUserOrders();
    if (!orders.length) {
        ordersList.innerHTML = '<div class="empty-state">No investment orders yet. Invest in a product from the marketplace.</div>';
        return;
    }

    ordersList.innerHTML = orders.map(order => {
        const daysLeft = getDaysLeft(order);
        const displayStatus = daysLeft === 0 ? 'Completed' : 'Active';
        const statusClass = daysLeft === 0 ? 'completed' : 'active';
        const runningLabel = daysLeft === 0 ? 'Finished' : 'Running 24/7';

        return `
        <div class="order-card">
            <div class="order-header">
                <h3>Order #${order.id} - <span class="product-name">${order.productName}</span></h3>
                <span class="order-status ${statusClass}">${displayStatus}</span>
            </div>
            <p class="order-description">${order.productDetails || 'Investment in product from marketplace.'}</p>
            <div class="order-meta">
                <span class="order-date">Date: ${new Date(order.date).toLocaleDateString()}</span>
                <div class="order-amount">
                    <span class="amount-label">Total: ${formatCurrency(order.amount)}</span>
                    <span class="amount-label">Balance left: ${formatCurrency(order.balanceAfterInvestment || 0)}</span>
                </div>
            </div>
            <div class="order-footer">
                <span class="order-quantity">Duration: ${order.duration} days</span>
                <span class="order-days-left">Days left: ${daysLeft}</span>
                <span class="order-running">${runningLabel}</span>
                <button class="mdc-button order-details-button" data-order-id="${order.id}">View Details</button>
            </div>
        </div>
    `;
    }).join('');
}

function handleMarketplaceClick(event) {
    const investButton = event.target.closest('.invest-button');
    if (!investButton) return;

    const productId = parseInt(investButton.dataset.id, 10);
    if (!productId) return;

    investInProduct(productId);
}

function getAnnouncements() {
    const defaultAnnouncements = [
        {
            id: 1,
            title: 'Welcome to AgroHub',
            message: 'Your dashboard is ready. Start investing and earn daily returns.',
            date: new Date().toISOString()
        },
        {
            id: 2,
            title: 'System Upgrade',
            message: 'Maintenance scheduled for tonight from 11:00 PM to 12:30 AM.',
            date: new Date(Date.now() - 86400000).toISOString()
        }
    ];
    return JSON.parse(localStorage.getItem('announcements') || JSON.stringify(defaultAnnouncements));
}

function saveAnnouncements(announcements) {
    localStorage.setItem('announcements', JSON.stringify(announcements));
}

function getMessages() {
    const defaultMessages = [
        {
            id: 1,
            type: 'admin',
            title: 'Private Message from Admin',
            message: 'Please update your profile information to keep your account secure.',
            recipientEmail: 'all',
            date: new Date(Date.now() - 43200000).toISOString(),
            status: 'Unread'
        }
    ];
    return JSON.parse(localStorage.getItem('messages') || JSON.stringify(defaultMessages));
}

function getCurrentUserMessages() {
    const allMessages = getMessages();
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const currentEmail = userData.email || '';

    return allMessages.filter(msg => {
        if (msg.recipientEmail === 'all') return true;
        if (!msg.recipientEmail) return true;
        return msg.recipientEmail === currentEmail;
    });
}

function saveMessages(messages) {
    localStorage.setItem('messages', JSON.stringify(messages));
}

function renderNotifications() {
    const announcements = getAnnouncements();
    const messages = getCurrentUserMessages();

    const announcementsList = document.getElementById('announcementsList');
    const messagesList = document.getElementById('messagesList');

    if (announcementsList) {
        announcementsList.innerHTML = announcements.length === 0
            ? '<li class="notification-empty">No announcements yet.</li>'
            : announcements.map(item => `
                <li class="notification-item announcement-item">
                    <div class="notification-item-header">
                        <strong>${item.title}</strong>
                        <span>${new Date(item.date).toLocaleDateString()}</span>
                    </div>
                    <p>${item.message}</p>
                </li>
            `).join('');
    }

    if (messagesList) {
        messagesList.innerHTML = messages.length === 0
            ? '<li class="notification-empty">No messages yet.</li>'
            : messages.map(item => `
                <li class="notification-item message-item ${item.status === 'Unread' ? 'unread' : ''}" data-id="${item.id}">
                    <div class="notification-item-header">
                        <strong>${item.title}</strong>
                        <span>${new Date(item.date).toLocaleDateString()}</span>
                    </div>
                    <p>${item.message}</p>
                    <div class="notification-actions">
                        <button class="message-delete" data-id="${item.id}">Delete</button>
                        <span class="message-status">${item.status}</span>
                    </div>
                </li>
            `).join('');
    }
}

function markMessageRead(id) {
    const allMessages = getMessages();
    const idx = allMessages.findIndex(m => m.id === id);
    if (idx === -1) return;
    allMessages[idx].status = 'Read';
    saveMessages(allMessages);
    renderNotifications();
}

function deleteMessageById(id) {
    let allMessages = getMessages();
    allMessages = allMessages.filter(m => m.id !== id);
    saveMessages(allMessages);
    renderNotifications();
}

function renderSettingsPanel(user) {
    const fullNameEl = document.getElementById('settingsFullName');
    const emailEl = document.getElementById('settingsEmail');
    if (fullNameEl) fullNameEl.textContent = user.fullName || 'User Name';
    if (emailEl) emailEl.textContent = user.email || 'user@email.com';

    const notifyAnnouncements = document.getElementById('notifyAnnouncements');
    const notifyMessages = document.getElementById('notifyMessages');
    const notifyPromotions = document.getElementById('notifyPromotions');
    const twoFactor = document.getElementById('securityTwoFactor');

    const settings = JSON.parse(localStorage.getItem('userSettings') || '{}');
    if (notifyAnnouncements) notifyAnnouncements.checked = settings.notifyAnnouncements !== false;
    if (notifyMessages) notifyMessages.checked = settings.notifyMessages !== false;
    if (notifyPromotions) notifyPromotions.checked = settings.notifyPromotions === true;
    if (twoFactor) twoFactor.checked = settings.twoFactor === true;

    [notifyAnnouncements, notifyMessages, notifyPromotions, twoFactor].forEach(input => {
        if (!input) return;
        input.addEventListener('change', () => {
            const saved = JSON.parse(localStorage.getItem('userSettings') || '{}');
            saved.notifyAnnouncements = notifyAnnouncements ? notifyAnnouncements.checked : saved.notifyAnnouncements;
            saved.notifyMessages = notifyMessages ? notifyMessages.checked : saved.notifyMessages;
            saved.notifyPromotions = notifyPromotions ? notifyPromotions.checked : saved.notifyPromotions;
            saved.twoFactor = twoFactor ? twoFactor.checked : saved.twoFactor;
            localStorage.setItem('userSettings', JSON.stringify(saved));
        });
    });

    const changePasswordBtn = document.getElementById('changePasswordBtn');
    if (changePasswordBtn) {
        changePasswordBtn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Change password feature coming soon.');
        });
    }
}

function investInProduct(productId) {
    const products = getMarketProducts();
    const product = products.find(item => item.id === productId);
    if (!product) {
        alert('Product not found.');
        return;
    }

    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const currentBalance = userData.balance || 0;
    if (currentBalance < product.price) {
        alert('Insufficient balance to invest in this product.');
        return;
    }

    userData.balance = currentBalance - product.price;
    localStorage.setItem('userData', JSON.stringify(userData));
    const balanceAmount = document.getElementById('balanceAmount');
    if (balanceAmount) {
        balanceAmount.textContent = `Le ${userData.balance.toLocaleString()}`;
    }

    const marketProducts = getMarketProducts();
    const marketProduct = marketProducts.find(item => item.id === product.id);
    if (marketProduct) {
        marketProduct.invested = (marketProduct.invested || 0) + product.price;
        localStorage.setItem('sampleProducts', JSON.stringify(marketProducts));
    }

    const orders = getUserOrders();
    const orderId = orders.length ? Math.max(...orders.map(order => order.id)) + 1 : 1;
    const newOrder = {
        id: orderId,
        productId: product.id,
        productName: product.name,
        productDetails: product.details || '',
        productTotalReturn: product.totalReturn || 0,
        productDailyEarning: product.dailyEarning || 0,
        amount: product.price,
        duration: product.duration,
        startDate: new Date().toISOString(),
        balanceAfterInvestment: userData.balance,
        date: new Date().toISOString(),
        status: 'Active'
    };
    orders.unshift(newOrder);
    saveUserOrders(orders);

    renderOrdersList();
    alert(`Invested Le ${product.price.toLocaleString()} in ${product.name}. Order #${orderId} created.`);
}

function formatCurrency(amount) {
    return `Le ${amount.toLocaleString('en-US')}`;
}

function copyInputValue(inputId, button) {
    const input = document.getElementById(inputId);
    if (!input) return;

    input.select();
    input.setSelectionRange(0, 99999);

    try {
        document.execCommand('copy');
        const originalText = button.textContent;
        button.textContent = 'Copied';
        setTimeout(() => {
            button.textContent = originalText;
        }, 1500);
    } catch (error) {
        console.error('Copy failed:', error);
    }
}

function renderInviteParties(user) {
    const invites = user.invites || [];
    
    // Party tiers with commission percentages
    const partyTiers = [
        { level: 1, commission: 10 },
        { level: 2, commission: 5 },
        { level: 3, commission: 2 }
    ];

    // Simulated invited users data (in real app, comes from backend)
    const sampleInvites = [
        { id: 1, name: 'John Doe', party: 1, invested: 100000 },
        { id: 2, name: 'Jane Smith', party: 1, invested: 150000 },
        { id: 3, name: 'Mike Johnson', party: 2, invested: 80000 },
        { id: 4, name: 'Sarah Williams', party: 2, invested: 120000 },
        { id: 5, name: 'Tom Brown', party: 3, invested: 50000 }
    ];

    const invitedUsers = invites.length > 0 ? invites : sampleInvites;

    // Update total invited count
    const totalInvitedEl = document.getElementById('totalInvited');
    if (totalInvitedEl) {
        totalInvitedEl.textContent = invitedUsers.length;
    }

    // Render each party tier
    partyTiers.forEach(tier => {
        const tierInvites = invitedUsers.filter(u => u.party === tier.level);
        
        // Update count
        const countEl = document.getElementById(`party${tier.level}Count`);
        if (countEl) countEl.textContent = tierInvites.length;

        // Calculate commission
        const totalInvested = tierInvites.reduce((sum, u) => sum + (u.invested || 0), 0);
        const commission = totalInvested * (tier.commission / 100);
        const commissionEl = document.getElementById(`party${tier.level}Commission`);
        if (commissionEl) {
            commissionEl.textContent = `Le ${commission.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
        }

        // Render invite list
        const listEl = document.getElementById(`party${tier.level}List`);
        if (listEl) {
            listEl.innerHTML = tierInvites.map(invite => `
                <li class="party-invite-item">
                    <span class="invite-name">${invite.name}</span>
                    <span class="invite-invested">Le ${(invite.invested || 0).toLocaleString()}</span>
                </li>
            `).join('');
        }
    });
}

// ============================================
// LOGOUT HANDLER
// ============================================

function handleLogout(e) {
    e.preventDefault();
    
    // Clear user data
    localStorage.removeItem('userData');
    localStorage.removeItem('email');
    localStorage.removeItem('rememberMe');
    
    // Redirect to login page
    window.location.href = 'index.html';
}

// ============================================
// CONTACT FORM HANDLER
// ============================================

async function handleContactSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;

    // Validate form
    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }

    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="mdc-button__ripple"></span><span class="mdc-button__label">Sending...</span>';

    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Success
        alert('Message sent successfully! We will contact you soon.');
        form.reset();
    } catch (error) {
        alert('Failed to send message. Please try again.');
        console.error('Error:', error);
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    }
}

// ============================================
// USER INTERACTION HANDLERS
// ============================================

// Handle new project button click
document.addEventListener('DOMContentLoaded', function() {
    const newProjectBtn = document.querySelector('.new-project-btn');
    if (newProjectBtn) {
        newProjectBtn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('New Project feature coming soon!');
        });
    }

    // Handle product view buttons
    const productViewBtns = document.querySelectorAll('.product-card .mdc-button');
    productViewBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Product details coming soon!');
        });
    });

    // Handle project view buttons
    const projectViewBtns = document.querySelectorAll('.project-card .mdc-button');
    projectViewBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Project details coming soon!');
        });
    });
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Check if user is logged in
function checkAuthentication() {
    const userData = localStorage.getItem('userData');
    if (!userData) {
        // Redirect to login if not authenticated
        window.location.href = 'index.html';
        return;
    }

    const user = JSON.parse(userData);
    const allUsers = JSON.parse(localStorage.getItem('sampleUsers') || '[]');
    const matched = allUsers.find(u => u.email.toLowerCase() === (user.email || '').toLowerCase());

    if (matched && matched.status === 'Blocked') {
        alert('You have been blocked by the administrator. You will be redirected to login.');
        localStorage.removeItem('userData');
        window.location.href = 'index.html';
    }
}

// Logout current session if block status changes in another tab
window.addEventListener('storage', function(event) {
    if (event.key === 'sampleUsers' || event.key === 'userData') {
        const currentUser = JSON.parse(localStorage.getItem('userData') || '{}');
        if (!currentUser.email) return;

        const allUsers = JSON.parse(localStorage.getItem('sampleUsers') || '[]');
        const matched = allUsers.find(u => u.email.toLowerCase() === currentUser.email.toLowerCase());
        if (matched && matched.status === 'Blocked') {
            alert('Your account has been blocked by the administrator. You will be redirected to login.');
            localStorage.removeItem('userData');
            window.location.href = 'index.html';
        }
    }
});

// Call on page load to ensure user is authenticated
checkAuthentication();

// ============================================
// DEPOSIT & WITHDRAW MODAL HANDLERS
// ============================================

// ============================================
// SETTINGS HANDLERS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const saveBtn = document.getElementById('saveSettingsBtn');
    const profileInput = document.getElementById('profilePictureInput');
    const profilePreview = document.getElementById('profilePreview');

    if (profileInput) {
        profileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(ev) {
                const dataUrl = ev.target.result;
                if (profilePreview) profilePreview.style.backgroundImage = `url(${dataUrl})`;
                // store temporarily in localStorage until server upload
                const user = JSON.parse(localStorage.getItem('userData') || '{}');
                user.avatar = dataUrl;
                localStorage.setItem('userData', JSON.stringify(user));
                // set top app bar avatar
                const userAvatarMini = document.getElementById('userAvatarMini');
                if (userAvatarMini) {
                    userAvatarMini.style.backgroundImage = `url(${dataUrl})`;
                    userAvatarMini.style.backgroundSize = 'cover';
                    userAvatarMini.style.backgroundPosition = 'center';
                    userAvatarMini.innerHTML = '';
                }
            };
            reader.readAsDataURL(file);
        });
    }

    if (saveBtn) {
        saveBtn.addEventListener('click', function(e) {
            e.preventDefault();

            const emailEl = document.getElementById('updateEmail');
            const currentPasswordEl = document.getElementById('currentPassword');
            const newPasswordEl = document.getElementById('newPassword');
            const confirmPasswordEl = document.getElementById('confirmPassword');

            const email = emailEl ? emailEl.value.trim() : '';
            const currentPassword = currentPasswordEl ? currentPasswordEl.value : '';
            const newPassword = newPasswordEl ? newPasswordEl.value : '';
            const confirmPassword = confirmPasswordEl ? confirmPasswordEl.value : '';

            // basic validation
            if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            if (newPassword || confirmPassword) {
                if (!currentPassword) {
                    alert('Enter current password to change password.');
                    return;
                }
                if (newPassword !== confirmPassword) {
                    alert('New passwords do not match.');
                    return;
                }
                if (newPassword.length < 8) {
                    alert('New password must be at least 8 characters.');
                    return;
                }
            }

            // Save to localStorage as fallback; in real app send to API endpoint
            const user = JSON.parse(localStorage.getItem('userData') || '{}');
            if (email) user.email = email;

            if (newPassword) {
                // simple client-side hash placeholder (NOT secure) — server must handle hashing
                user.passwordHash = btoa(newPassword);
            }

            localStorage.setItem('userData', JSON.stringify(user));

            // update settings toggles already saved via renderSettingsPanel listeners
            alert('Settings saved locally. Integrate backend to persist securely.');
            // reflect changes in UI
            renderSettingsPanel(user);
            const balanceAmount = document.getElementById('balanceAmount');
            if (balanceAmount && user.balance !== undefined) balanceAmount.textContent = `Le ${user.balance.toLocaleString()}`;
        });
    }
});

function closeSuccessModalFunc() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function syncTransactionBalance(mode) {
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const balance = userData.balance || 1250000;
    const depositBalanceEl = document.getElementById('depositBalance');
    const withdrawBalanceEl = document.getElementById('withdrawBalance');

    if (depositBalanceEl) {
        depositBalanceEl.textContent = `Le ${balance.toLocaleString()}`;
    }
    if (withdrawBalanceEl) {
        withdrawBalanceEl.textContent = `Le ${balance.toLocaleString()}`;
    }

    if (mode === 'withdraw') {
        updateMaxWithdraw();
    }
}

function resetTransactionForm(formId) {
    const form = document.getElementById(formId);
    if (form) form.reset();
}

function closeDepositSection() {
    resetTransactionForm('depositForm');
    showSection('home');
}

function closeWithdrawSection() {
    resetTransactionForm('withdrawForm');
    showSection('home');
}

function showSuccessModal(title, message) {
    document.getElementById('successTitle').textContent = title;
    document.getElementById('successMessage').textContent = message;
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function updateMaxWithdraw() {
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const balance = userData.balance || 1250000;
    const maxWithdrawElement = document.getElementById('maxWithdraw');
    if (maxWithdrawElement) {
        maxWithdrawElement.textContent = `Max: Le ${balance.toLocaleString()}`;
    }
}

function handleDepositSubmit(e) {
    e.preventDefault();

    const amount = parseFloat(document.getElementById('depositAmount').value);
    const method = document.getElementById('depositMethod').value;

    // Validation
    if (!amount || amount < 1000) {
        alert('Amount must be at least Le 1,000');
        return;
    }

    if (!method) {
        alert('Please select a payment method');
        return;
    }

    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';

    // Simulate API call
    setTimeout(() => {
        // Update balance in localStorage
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
        userData.balance = (userData.balance || 1250000) + amount;
        localStorage.setItem('userData', JSON.stringify(userData));

        // Update UI
        const balanceAmount = document.getElementById('balanceAmount');
        if (balanceAmount) {
            balanceAmount.textContent = `Le ${userData.balance.toLocaleString()}`;
        }

        // Reset form and close screen
        e.target.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        closeDepositSection();

        // Show success message
        showSuccessModal(
            'Deposit Successful! 🎉',
            `Le ${amount.toLocaleString()} has been added to your account.`
        );

        // Close success modal after 3 seconds
        setTimeout(closeSuccessModalFunc, 3000);
    }, 1500);
}

function handleWithdrawSubmit(e) {
    e.preventDefault();

    const amount = parseFloat(document.getElementById('withdrawAmount').value);
    const method = document.getElementById('withdrawMethod').value;
    const account = document.getElementById('bankAccount').value;

    // Get current balance
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const currentBalance = userData.balance || 1250000;

    // Validation
    if (!amount || amount < 1000) {
        alert('Amount must be at least Le 1,000');
        return;
    }

    if (amount > currentBalance) {
        alert(`Insufficient balance. Available: Le ${currentBalance.toLocaleString()}`);
        return;
    }

    if (!method) {
        alert('Please select a withdrawal method');
        return;
    }

    if (!account || account.trim().length === 0) {
        alert('Please enter your account or phone number');
        return;
    }

    // Calculate fee (0.4%)
    const fee = Math.round(amount * 0.004);
    const totalAmount = amount + fee;

    if (totalAmount > currentBalance) {
        alert(`Insufficient balance including fees. Required: Le ${totalAmount.toLocaleString()}`);
        return;
    }

    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';

    // Simulate API call: create a pending transaction (admin will approve)
    setTimeout(() => {
        // Create transaction object and persist in localStorage sampleTransactions
        const txs = JSON.parse(localStorage.getItem('sampleTransactions') || '[]');
        const txId = txs.length ? Math.max(...txs.map(t => t.id)) + 1 : 1;
        const user = JSON.parse(localStorage.getItem('userData') || '{}');
        const tx = {
            id: txId,
            userEmail: user.email || '',
            type: 'withdraw',
            amount: amount,
            method: method,
            account: account,
            fee: fee,
            date: new Date().toISOString(),
            status: 'Pending'
        };
        txs.unshift(tx);
        localStorage.setItem('sampleTransactions', JSON.stringify(txs));

        // Reset form and close screen
        e.target.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        closeWithdrawSection();

        // Show message
        showSuccessModal(
            'Withdrawal Request Submitted! 👍',
            `Your withdrawal request for Le ${amount.toLocaleString()} has been submitted and is pending admin approval. Fee: Le ${fee.toLocaleString()}`
        );

        // Close success modal after 4 seconds
        setTimeout(closeSuccessModalFunc, 4000);
    }, 800);
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', function(e) {
    // No special keyboard shortcuts needed with bottom nav
});

// ============================================
// SMOOTH SCROLLING
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        // Only apply smooth scroll to in-page anchors, not navigation links
        if (href !== '#' && !this.classList.contains('nav-link') && !this.classList.contains('mobile-nav-link')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ============================================
// LUCKY SPIN FUNCTIONALITY
// ============================================

const SPIN_REWARDS = [1, 2, 5, 25, 150, 100, 250];
let isSpinning = false;
let spinHistory = [];
let wheelRotation = 0;

// Wheel colors for available rewards
const WHEEL_COLORS = [
    '#e53935', // Red for 1
    '#fb8c00', // Orange for 2
    '#fdd835', // Yellow for 5
    '#43a047', // Green for 25
    '#1e88e5', // Blue for 150
    '#8e24aa', // Purple for 100
    '#00acc1'  // Cyan for 250
];

// Initialize canvas wheel on page load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const canvas = document.getElementById('wheelCanvas');
        if (canvas) {
            drawWheel(0);
        }
    }, 100);
});

function drawWheel(rotation = 0) {
    const canvas = document.getElementById('wheelCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 15;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Save current state
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate((rotation * Math.PI) / 180);
    
    // Draw segments
    const segmentAngle = (2 * Math.PI) / SPIN_REWARDS.length;
    
    SPIN_REWARDS.forEach((reward, i) => {
        const startAngle = i * segmentAngle;
        const endAngle = (i + 1) * segmentAngle;
        
        // Draw segment
        ctx.fillStyle = WHEEL_COLORS[i];
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fill();
        
        // Draw segment border
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Draw text (money amount)
        ctx.save();
        ctx.rotate(startAngle + segmentAngle / 2);
        ctx.fillStyle = 'white';
        ctx.font = 'bold 18px Arial';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 3;
        ctx.fillText(`Le ${reward}`, radius - 30, 0);
        ctx.restore();
    });
    
    // Draw center circle
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(0, 0, 25, 0, 2 * Math.PI);
    ctx.fill();
    
    // Draw center circle border
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Draw "START" text in center
    ctx.fillStyle = '#1a1a2e';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SPIN', 0, 0);
    
    ctx.restore();
}

function updateAvailableSpins(user) {
    if (user.availableSpins === undefined) {
        user.availableSpins = (user.invites || []).length;
        localStorage.setItem('userData', JSON.stringify(user));
    }

    prepareDailySpinCount(user);
    const availableSpins = Math.max(0, user.availableSpins || 0);

    const spinCountEl = document.getElementById('availableSpins');
    if (spinCountEl) {
        spinCountEl.textContent = availableSpins;
    }

    const spinButton = document.getElementById('spinButton');
    if (spinButton) {
        spinButton.disabled = availableSpins === 0;
    }

    renderDailySpinInfo(user);
    return availableSpins;
}

function prepareDailySpinCount(user) {
    const today = new Date().toISOString().slice(0, 10);
    if (user.dailySpinDate !== today) {
        user.dailySpinDate = today;
        user.dailySpinCount = 0;
        localStorage.setItem('userData', JSON.stringify(user));
    }
}

function renderDailySpinInfo(user) {
    const dayInfo = document.getElementById('dailySpinInfo');
    if (!dayInfo) return;

    const dailyCount = user.dailySpinCount || 0;
    dayInfo.textContent = `Today: ${dailyCount}/20 spins`;
}

function increaseAvailableSpins(amount, user) {
    user.availableSpins = (user.availableSpins || 0) + amount;
    localStorage.setItem('userData', JSON.stringify(user));
    updateAvailableSpins(user);
}

function awardSpinForInvite(user) {
    if (!user) return;
    increaseAvailableSpins(1, user);
    if (!user.invites) user.invites = [];
    user.invites.push({ id: Date.now(), name: 'New Referral', party: 1, invested: 0 });
    localStorage.setItem('userData', JSON.stringify(user));
    renderInviteParties(user);
}

function handleSpin() {
    if (isSpinning) return;
    
    const user = JSON.parse(localStorage.getItem('userData')) || {};
    let availableSpins = updateAvailableSpins(user);
    
    if (availableSpins === 0) {
        alert('You have no spins available. Invite more friends to get spins!');
        return;
    }
    
    isSpinning = true;
    const spinButton = document.getElementById('spinButton');
    if (spinButton) spinButton.disabled = true;
    
    const rewardIndex = getSpinRewardIndex(user);
    const reward = SPIN_REWARDS[rewardIndex];
    const baseRotation = 360 * (3 + Math.random()); // 3-4 full rotations
    const finalRotation = baseRotation + getTargetRotationForIndex(rewardIndex);
    
    // Animate wheel rotation
    animateWheel(finalRotation, () => {
        user.dailySpinCount = (user.dailySpinCount || 0) + 1;
        user.availableSpins = Math.max(0, (user.availableSpins || 0) - 1);
        localStorage.setItem('userData', JSON.stringify(user));
        
        showSpinReward(reward);
        addSpinToHistory(reward);
        renderDailySpinInfo(user);
        
        const spinCountEl = document.getElementById('availableSpins');
        if (spinCountEl) {
            spinCountEl.textContent = user.availableSpins;
        }
        
        if (spinButton) {
            spinButton.disabled = user.availableSpins === 0;
        }
        
        isSpinning = false;
    });
}

function getSpinRewardIndex(user) {
    const currentCount = user.dailySpinCount || 0;
    const nextSpinNumber = currentCount + 1;
    
    // Guarantee Le5 on every 20th spin in one day
    if (nextSpinNumber % 20 === 0) {
        return SPIN_REWARDS.indexOf(5);
    }
    
    // Guarantee Le2 on every 5th spin
    if (nextSpinNumber % 5 === 0) {
        return SPIN_REWARDS.indexOf(2);
    }
    
    // Otherwise choose randomly from the current board
    return Math.floor(Math.random() * SPIN_REWARDS.length);
}

function getTargetRotationForIndex(index) {
    const segmentAngle = 360 / SPIN_REWARDS.length;
    const halfSegment = segmentAngle / 2;
    
    // The wheel segments are drawn starting from 0 degrees on the right.
    // The fixed pointer sits at the top (-90 degrees). To align the target
    // segment with the top pointer, rotate the wheel until the target center
    // reaches -90 degrees.
    const targetAngle = 270 - (index * segmentAngle + halfSegment);
    return ((targetAngle % 360) + 360) % 360;
}

function animateWheel(targetRotation, callback) {
    const startTime = Date.now();
    const duration = 4000; // 4 seconds
    const startRotation = wheelRotation;
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out cubic for smooth deceleration
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        
        wheelRotation = startRotation + (targetRotation - startRotation) * easeProgress;
        drawWheel(wheelRotation);
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            wheelRotation = targetRotation % 360;
            drawWheel(wheelRotation);
            if (callback) callback();
        }
    }
    
    animate();
}

function showSpinReward(amount) {
    const rewardBox = document.getElementById('rewardBox');
    const rewardAmount = document.getElementById('rewardAmount');
    
    if (rewardAmount) {
        rewardAmount.textContent = `Le ${amount}`;
    }
    
    if (rewardBox) {
        rewardBox.style.display = 'block';
        // Add to user balance
        const user = JSON.parse(localStorage.getItem('userData')) || {};
        const currentBalance = parseInt(user.balance || 0);
        user.balance = currentBalance + amount;
        localStorage.setItem('userData', JSON.stringify(user));
        document.getElementById('balanceAmount').textContent = `Le ${user.balance.toLocaleString()}`;
    }
}

function addSpinToHistory(amount) {
    spinHistory.unshift({
        amount: amount,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    
    // Keep only last 10 spins
    if (spinHistory.length > 10) {
        spinHistory.pop();
    }
    
    renderSpinHistory();
}

function renderSpinHistory() {
    const historyList = document.getElementById('spinHistory');
    if (!historyList) return;
    
    if (spinHistory.length === 0) {
        historyList.innerHTML = '<li class="history-item">Your spin history will appear here</li>';
        return;
    }
    
    historyList.innerHTML = spinHistory.map((spin, index) => `
        <li class="history-item">
            <span>Spin ${index + 1}</span>
            <span class="history-amount">Le ${spin.amount}</span>
            <span class="history-time">${spin.time}</span>
        </li>
    `).join('');
}
