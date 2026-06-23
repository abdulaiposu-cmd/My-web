// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeMDC();
    setupEventListeners();
    loadStoredData();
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
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Login Form
    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', handleLoginSubmit);

    // Registration Form
    const registrationForm = document.getElementById('registrationForm');
    registrationForm.addEventListener('submit', handleRegistrationSubmit);

    // Input real-time validation
    const loginEmail = document.getElementById('loginEmail');
    const loginPassword = document.getElementById('loginPassword');
    const fullName = document.getElementById('fullName');
    const signupEmail = document.getElementById('signupEmail');
    const signupPassword = document.getElementById('signupPassword');
    const confirmPassword = document.getElementById('confirmPassword');

    loginEmail.addEventListener('blur', () => validateEmail('login'));
    loginPassword.addEventListener('blur', () => validatePassword('login'));
    fullName.addEventListener('blur', validateFullName);
    signupEmail.addEventListener('blur', () => validateEmail('signup'));
    signupPassword.addEventListener('blur', () => validatePassword('signup'));
    confirmPassword.addEventListener('blur', validateConfirmPassword);
}

// ============================================
// FORM SUBMISSION HANDLERS
// ============================================

async function handleLoginSubmit(e) {
    e.preventDefault();

    // Validate all fields
    const isEmailValid = validateEmail('login');
    const isPasswordValid = validatePassword('login');

    if (!isEmailValid || !isPasswordValid) {
        return;
    }

    // Get form data
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // Simulate API call
    showLoadingState(true);

    try {
        // Simulated delay for realistic UX
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Here you would make an actual API call
        const response = await simulateLoginAPI(email, password);

        if (response.success) {
            // Store user data
            const userData = {
                email: email,
                fullName: response.fullName || 'User',
                role: response.role || 'User'
            };
            localStorage.setItem('userData', JSON.stringify(userData));

            // Store remember me preference
            if (rememberMe) {
                localStorage.setItem('email', email);
                localStorage.setItem('rememberMe', 'true');
            } else {
                localStorage.removeItem('email');
                localStorage.removeItem('rememberMe');
            }

            showSuccessMessage('Login successful! Redirecting...');

            // Redirect to admin or dashboard after 2 seconds
            setTimeout(() => {
                if (userData.role === 'Admin') {
                    window.location.href = 'admin.html';
                } else {
                    window.location.href = 'dashboard.html';
                }
            }, 2000);
        } else {
            showErrorMessage('login', 'loginPassword', response.message || 'Invalid email or password');
        }
    } catch (error) {
        showErrorMessage('login', 'loginPassword', 'Login failed. Please try again.');
        console.error('Login error:', error);
    } finally {
        showLoadingState(false);
    }
}

async function handleRegistrationSubmit(e) {
    e.preventDefault();

    // Validate all fields
    const isFullNameValid = validateFullName();
    const isEmailValid = validateEmail('signup');
    const isPasswordValid = validatePassword('signup');
    const isConfirmPasswordValid = validateConfirmPassword();
    const isTermsChecked = validateTerms();

    if (!isFullNameValid || !isEmailValid || !isPasswordValid || !isConfirmPasswordValid || !isTermsChecked) {
        return;
    }

    // Get form data
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;

    // Simulate API call
    showLoadingState(true);

    try {
        // Simulated delay for realistic UX
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Here you would make an actual API call
        const response = await simulateRegistrationAPI(fullName, email, password);

        if (response.success) {
            // Store user data
            const userData = {
                email: email,
                fullName: fullName,
                role: 'User'
            };
            localStorage.setItem('userData', JSON.stringify(userData));

            showSuccessMessage('Account created successfully! Redirecting to dashboard...');

            // Redirect to dashboard after 2 seconds
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 2000);
        } else {
            showErrorMessage('signup', 'signupEmail', response.message || 'Email already exists');
        }
    } catch (error) {
        showErrorMessage('signup', 'signupEmail', 'Registration failed. Please try again.');
        console.error('Registration error:', error);
    } finally {
        showLoadingState(false);
    }
}

// ============================================
// VALIDATION FUNCTIONS
// ============================================

function validateEmail(formType) {
    const emailId = formType === 'login' ? 'loginEmail' : 'signupEmail';
    const errorId = formType === 'login' ? 'loginEmailError' : 'signupEmailError';
    const email = document.getElementById(emailId).value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
        showError(emailId, errorId, 'Email is required');
        return false;
    }

    if (!emailRegex.test(email)) {
        showError(emailId, errorId, 'Please enter a valid email address');
        return false;
    }

    clearError(emailId, errorId);
    return true;
}

function validatePassword(formType) {
    const passwordId = formType === 'login' ? 'loginPassword' : 'signupPassword';
    const errorId = formType === 'login' ? 'loginPasswordError' : 'signupPasswordError';
    const password = document.getElementById(passwordId).value;

    if (!password) {
        showError(passwordId, errorId, 'Password is required');
        return false;
    }

    if (formType === 'signup' && password.length < 8) {
        showError(passwordId, errorId, 'Password must be at least 8 characters');
        return false;
    }

    clearError(passwordId, errorId);
    return true;
}

function validateConfirmPassword() {
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const errorId = 'confirmPasswordError';
    const inputId = 'confirmPassword';

    if (!confirmPassword) {
        showError(inputId, errorId, 'Please confirm your password');
        return false;
    }

    if (password !== confirmPassword) {
        showError(inputId, errorId, 'Passwords do not match');
        return false;
    }

    clearError(inputId, errorId);
    return true;
}

function validateFullName() {
    const fullName = document.getElementById('fullName').value.trim();
    const errorId = 'fullNameError';
    const inputId = 'fullName';

    if (!fullName) {
        showError(inputId, errorId, 'Full name is required');
        return false;
    }

    if (fullName.length < 2) {
        showError(inputId, errorId, 'Name must be at least 2 characters');
        return false;
    }

    if (!/^[a-zA-Z\s'-]+$/.test(fullName)) {
        showError(inputId, errorId, 'Name can only contain letters, spaces, hyphens, and apostrophes');
        return false;
    }

    clearError(inputId, errorId);
    return true;
}

function validateTerms() {
    const checkbox = document.getElementById('termsCheckbox');
    const errorId = 'termsError';

    if (!checkbox.checked) {
        showError(null, errorId, 'You must agree to the terms and conditions');
        return false;
    }

    clearError(null, errorId);
    return true;
}

// ============================================
// ERROR & SUCCESS MESSAGES
// ============================================

function showError(inputId, errorId, message) {
    const errorElement = document.getElementById(errorId);
    errorElement.textContent = message;
    errorElement.classList.add('show');

    if (inputId) {
        const inputElement = document.getElementById(inputId);
        const textField = inputElement.closest('.mdc-text-field');
        if (textField) {
            textField.classList.add('error');
        }
    }
}

function clearError(inputId, errorId) {
    const errorElement = document.getElementById(errorId);
    errorElement.textContent = '';
    errorElement.classList.remove('show');

    if (inputId) {
        const inputElement = document.getElementById(inputId);
        const textField = inputElement.closest('.mdc-text-field');
        if (textField) {
            textField.classList.remove('error');
        }
    }
}

function clearAllErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(el => {
        el.textContent = '';
        el.classList.remove('show');
    });

    const textFields = document.querySelectorAll('.mdc-text-field');
    textFields.forEach(el => {
        el.classList.remove('error');
    });
}

function showSuccessMessage(message) {
    const successContainer = document.getElementById('successMessage');
    const successText = document.getElementById('successText');
    const authContainer = document.querySelector('.auth-container');

    successText.textContent = message;
    authContainer.style.display = 'none';
    successContainer.classList.add('show');
}

// ============================================
// FORM TOGGLE
// ============================================

function toggleForms(e) {
    if (e) {
        e.preventDefault();
    }

    const loginForm = document.getElementById('loginForm');
    const registrationForm = document.getElementById('registrationForm');
    const successMessage = document.getElementById('successMessage');

    // Hide success message if shown
    if (successMessage.classList.contains('show')) {
        successMessage.classList.remove('show');
        document.querySelector('.auth-container').style.display = 'block';
    }

    loginForm.classList.toggle('active-form');
    registrationForm.classList.toggle('active-form');

    clearAllErrors();
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function showLoadingState(isLoading) {
    const loginBtn = document.querySelector('.login-btn');
    const signupBtn = document.querySelector('.signup-btn');
    const buttons = [loginBtn, signupBtn];

    buttons.forEach(btn => {
        if (isLoading) {
            btn.disabled = true;
            btn.style.opacity = '0.7';
            btn.innerHTML = '<span class="mdc-button__ripple"></span><span class="mdc-button__label">Loading...</span>';
        } else {
            btn.disabled = false;
            btn.style.opacity = '1';
            btn.innerHTML = btn.classList.contains('login-btn') 
                ? '<span class="mdc-button__ripple"></span><span class="mdc-button__label">Login</span>'
                : '<span class="mdc-button__ripple"></span><span class="mdc-button__label">Sign Up</span>';
        }
    });
}

function loadStoredData() {
    const rememberMe = localStorage.getItem('rememberMe');
    const email = localStorage.getItem('email');

    if (rememberMe === 'true' && email) {
        document.getElementById('loginEmail').value = email;
        document.getElementById('rememberMe').checked = true;
        
        // Update MDC text field state
        const emailField = document.getElementById('loginEmail').closest('.mdc-text-field');
        emailField.classList.add('mdc-text-field--focused');
    }
}

function loadStoredUsers() {
    const defaultUsers = [
        { id: 1, name: 'Amina Conteh', email: 'amina@example.com', phone: '+232 77 123456', password: 'Pass@123', role: 'Admin', status: 'Active', balance: 1250000, totalInvested: 1420000 },
        { id: 2, name: 'Samuel Koroma', email: 'samuel@example.com', phone: '+232 76 987654', password: 'Samu2024!', role: 'Manager', status: 'Pending', balance: 820000, totalInvested: 980000 },
        { id: 3, name: 'Fatmata Bangura', email: 'fatmata@example.com', phone: '+232 78 112233', password: 'F@tmata99', role: 'Support', status: 'Active', balance: 430000, totalInvested: 520000 },
        { id: 4, name: 'Mohamed Turay', email: 'mohamed@example.com', phone: '+232 75 445566', password: 'M0hamed!', role: 'User', status: 'Blocked', balance: 60000, totalInvested: 250000 }
    ];

    const storedUsers = JSON.parse(localStorage.getItem('sampleUsers') || '[]');
    if (storedUsers.length) {
        return storedUsers;
    }

    localStorage.setItem('sampleUsers', JSON.stringify(defaultUsers));
    return defaultUsers;
}

function saveStoredUsers(users) {
    localStorage.setItem('sampleUsers', JSON.stringify(users));
}

function getNextUserId(users) {
    return users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
}

// ============================================
// SIMULATED API CALLS
// ============================================

async function simulateLoginAPI(email, password) {
    // Simulated API response
    // In a real application, this would be an actual API call

    const adminEmail = 'abdulaiposuwa@gmail.com';
    const adminPassword = 'Abp2007$';

    if (email.toLowerCase() === adminEmail.toLowerCase()) {
        if (password === adminPassword) {
            return {
                success: true,
                message: 'Admin login successful',
                fullName: 'Abdulai Posuwa',
                email: email,
                role: 'Admin'
            };
        }
        return { success: false, message: 'Invalid admin credentials' };
    }

    const users = loadStoredUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
        return { success: false, message: 'Invalid email or password' };
    }

    if (user.status === 'Blocked') {
        return { success: false, message: 'Your account has been blocked. Contact administration.' };
    }

    if (password !== user.password) {
        return { success: false, message: 'Invalid email or password' };
    }

    return {
        success: true,
        message: 'Login successful',
        fullName: user.name,
        email: user.email,
        role: user.role
    };
}

async function simulateRegistrationAPI(fullName, email, password) {
    // Simulated API response
    // In a real application, this would be an actual API call

    const users = loadStoredUsers();
    const emailLower = email.toLowerCase();
    if (users.some(u => u.email.toLowerCase() === emailLower)) {
        return { success: false, message: 'Email already registered' };
    }

    const newUser = {
        id: getNextUserId(users),
        name: fullName,
        email: email,
        phone: '',
        password: password,
        role: 'User',
        status: 'Active',
        balance: 0,
        totalInvested: 0
    };

    users.push(newUser);
    saveStoredUsers(users);

    return { 
        success: true, 
        message: 'Registration successful',
        fullName: fullName,
        email: email
    };
}

// ============================================
// PASSWORD VISIBILITY TOGGLE (Optional)
// ============================================

function togglePasswordVisibility(inputId) {
    const input = document.getElementById(inputId);
    const icon = event.target;

    if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = 'visibility_off';
    } else {
        input.type = 'password';
        icon.textContent = 'visibility';
    }
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', function(e) {
    // Enter key to submit form
    if (e.key === 'Enter') {
        const activeForm = document.querySelector('.auth-form.active-form');
        if (activeForm) {
            const submitBtn = activeForm.querySelector('button[type="submit"]');
            if (submitBtn && !submitBtn.disabled) {
                submitBtn.click();
            }
        }
    }
});
