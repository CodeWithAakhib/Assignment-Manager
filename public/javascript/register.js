// ===== Toggle Password Visibility =====
function togglePassword(inputId, eyeId) {
    const input = document.getElementById(inputId);
    const eye = document.getElementById(eyeId);
    if (input.type === 'password') {
        input.type = 'text';
        eye.textContent = '🙈';
    } else {
        input.type = 'password';
        eye.textContent = '👁';
    }
}

// ===== Password Strength Checker =====
document.getElementById('password').addEventListener('input', function () {
    const val = this.value;
    const bar = document.getElementById('strength-bar');
    const text = document.getElementById('strength-text');

    let strength = 0;
    if (val.length >= 6) strength++;
    if (val.length >= 10) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;

    const levels = [
        { label: '', color: '', width: '0%' },
        { label: 'Very Weak', color: '#e74c3c', width: '20%' },
        { label: 'Weak', color: '#e67e22', width: '40%' },
        { label: 'Fair', color: '#f1c40f', width: '60%' },
        { label: 'Strong', color: '#2ecc71', width: '80%' },
        { label: 'Very Strong 💪', color: '#1abc9c', width: '100%' },
    ];

    const level = levels[strength] || levels[0];
    bar.style.width = level.width;
    bar.style.backgroundColor = level.color;
    text.textContent = val.length > 0 ? level.label : '';
    text.style.color = level.color;
});

// ===== Clear Error for a Field =====
function clearError(fieldId) {
    const errorEl = document.getElementById(fieldId + '-error');
    const inputEl = document.getElementById(fieldId);
    if (errorEl) errorEl.textContent = '';
    if (inputEl) inputEl.classList.remove('error-input');
}

// ===== Show Field Error =====
function showError(fieldId, message) {
    const errorEl = document.getElementById(fieldId + '-error');
    const inputEl = document.getElementById(fieldId);
    if (errorEl) errorEl.textContent = message;
    if (inputEl) inputEl.classList.add('error-input');
}

// ===== Live Validation =====
['fullname', 'email', 'student-id', 'password', 'confirm-password'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
        el.addEventListener('input', () => clearError(id));
    }
});

// ===== Email Validator =====
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ===== Student ID Validator (basic) =====
function isValidStudentId(id) {
    // e.g. STU20230045 — alphanumeric, 6–15 chars
    return /^[A-Za-z0-9]{6,15}$/.test(id);
}

// ===== Main Register Handler =====
function handleRegister() {
    // Reset all errors
    ['fullname', 'email', 'student-id', 'password', 'confirm-password'].forEach(id => clearError(id));
    document.getElementById('terms-error').textContent = '';
    document.getElementById('error-msg').classList.add('hidden');
    document.getElementById('success-msg').classList.add('hidden');

    const fullname = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const studentId = document.getElementById('student-id').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const terms = document.getElementById('terms').checked;

    let hasError = false;

    // Full Name
    if (!fullname) {
        showError('fullname', 'Please enter your full name.');
        hasError = true;
    } else if (fullname.length < 3) {
        showError('fullname', 'Name must be at least 3 characters.');
        hasError = true;
    }

    // Email
    if (!email) {
        showError('email', 'Please enter your email address.');
        hasError = true;
    } else if (!isValidEmail(email)) {
        showError('email', 'Enter a valid email (e.g. student@college.edu).');
        hasError = true;
    }

    // Student ID
    if (!studentId) {
        showError('student-id', 'Please enter your Student ID.');
        hasError = true;
    } else if (!isValidStudentId(studentId)) {
        showError('student-id', 'Student ID must be 6–15 alphanumeric characters.');
        hasError = true;
    }

    // Password
    if (!password) {
        showError('password', 'Please create a password.');
        hasError = true;
    } else if (password.length < 6) {
        showError('password', 'Password must be at least 6 characters.');
        hasError = true;
    }

    // Confirm Password
    if (!confirmPassword) {
        showError('confirm-password', 'Please confirm your password.');
        hasError = true;
    } else if (password !== confirmPassword) {
        showError('confirm-password', 'Passwords do not match!');
        hasError = true;
    }

    // Terms
    if (!terms) {
        document.getElementById('terms-error').textContent = 'You must agree to the Terms & Conditions.';
        hasError = true;
    }

    if (hasError) return;

    // ===== Simulate Registration =====
    const btn = document.querySelector('.btn-register');
    btn.textContent = 'Creating Account...';
    btn.disabled = true;

    setTimeout(() => {
        btn.textContent = 'Sign Up';
        btn.disabled = false;

        const successEl = document.getElementById('success-msg');
        successEl.textContent = `🎉 Account created successfully! Welcome, ${fullname}!`;
        successEl.classList.remove('hidden');

        // Reset form
        document.getElementById('fullname').value = '';
        document.getElementById('email').value = '';
        document.getElementById('student-id').value = '';
        document.getElementById('password').value = '';
        document.getElementById('confirm-password').value = '';
        document.getElementById('terms').checked = false;
        document.getElementById('strength-bar').style.width = '0%';
        document.getElementById('strength-text').textContent = '';

        // Redirect to login after 2 seconds
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);

    }, 1200);
}
