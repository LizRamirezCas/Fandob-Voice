let user = {
    email: "",
    password: "",
    confirmed: false
};

// Cambiar páginas
function showPage(pageId) {
    document.querySelectorAll('.container').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// Crear cuenta
function createAccount() {
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    if (!email || !password) {
        alert("Completa todos los campos");
        return;
    }

    user.email = email;
    user.password = password;
    user.confirmed = false;

    alert(
        "Cuenta creada correctamente.\n" +
        "Hemos enviado un correo para confirmar que el email existe."
    );

    showPage('login');
}

// Simular confirmación de email
function confirmEmail() {
    if (!user.email) {
        alert("No hay ningún usuario registrado");
        return;
    }

    user.confirmed = true;
    alert("Correo confirmado exitosamente ✅");
}

// Iniciar sesión
function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    if (email !== user.email || password !== user.password) {
        alert("Correo o contraseña incorrectos");
        return;
    }

    if (!user.confirmed) {
        alert("Debes confirmar tu correo antes de ingresar");
        return;
    }

    showPage('profile-view');
}
