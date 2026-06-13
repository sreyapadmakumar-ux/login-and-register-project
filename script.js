document.addEventListener('DOMContentLoaded', () => {
    
    // Core Form Nodes Identification
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    // Basic Validation Helper Regular Expressions
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // --- Validation UI Handler Utilities ---
    const flagInvalidInput = (inputField, isValid) => {
        const structuralParent = inputField.parentElement;
        if (!isValid) {
            structuralParent.classList.add('invalid-field');
        } else {
            structuralParent.classList.remove('invalid-field');
        }
    };

    // --- Form Login Rules Interception ---
    if (loginForm) {
        const loginEmail = document.getElementById('loginEmail');
        const loginPass = document.getElementById('loginPassword');

        loginForm.addEventListener('submit', (event) => {
            let isFormValid = true;

            // Email integrity checking logic
            if (!emailPattern.test(loginEmail.value.trim())) {
                flagInvalidInput(loginEmail, false);
                isFormValid = false;
            } else {
                flagInvalidInput(loginEmail, true);
            }

            // Minimal character parsing validation 
            if (loginPass.value.length < 6) {
                flagInvalidInput(loginPass, false);
                isFormValid = false;
            } else {
                flagInvalidInput(loginPass, true);
            }

            if (!isFormValid) {
                event.preventDefault(); // HALT event cascade if execution bounds are violated
            } else {
                console.log('Login checks approved. Dispatching operations chain.');
            }
        });

        // Dynamic change state cleaning loops
        loginEmail.addEventListener('input', () => flagInvalidInput(loginEmail, true));
        loginPass.addEventListener('input', () => flagInvalidInput(loginPass, true));
    }

    // --- Form Signup Rules Interception ---
    if (signupForm) {
        const signupName = document.getElementById('signupName');
        const signupEmail = document.getElementById('signupEmail');
        const signupPass = document.getElementById('signupPassword');

        signupForm.addEventListener('submit', (event) => {
            let isFormValid = true;

            // Name evaluation criteria
            if (signupName.value.trim() === "") {
                flagInvalidInput(signupName, false);
                isFormValid = false;
            } else {
                flagInvalidInput(signupName, true);
            }

            // Email structural evaluation criteria
            if (!emailPattern.test(signupEmail.value.trim())) {
                flagInvalidInput(signupEmail, false);
                isFormValid = false;
            } else {
                flagInvalidInput(signupEmail, true);
            }

            // Security complexity target evaluation criteria 
            if (signupPass.value.length < 6) {
                flagInvalidInput(signupPass, false);
                isFormValid = false;
            } else {
                flagInvalidInput(signupPass, true);
            }

            if (!isFormValid) {
                event.preventDefault();
            } else {
                console.log('Signup parameters validated. Proceeding with account registration initialization.');
            }
        });

        signupName.addEventListener('input', () => flagInvalidInput(signupName, true));
        signupEmail.addEventListener('input', () => flagInvalidInput(signupEmail, true));
        signupPass.addEventListener('input', () => flagInvalidInput(signupPass, true));
    }
});