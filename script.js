function showRegister() {
    document.getElementById('registerForm').style.display = 'block';
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('dashboard').style.display = 'none';
}

function showLogin() {
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('dashboard').style.display = 'none';
}

function registerUser() {
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value.trim();

    if(username === "" || password === "") {
        alert("Please enter username and password!");
        return;
    }

    let users = JSON.parse(localStorage.getItem('users')) || {};

    if(users[username]) {
        alert("Username already exists!");
        return;
    }

    users[username] = password;
    localStorage.setItem('users', JSON.stringify(users));
    alert("Registration successful! Please login.");
    showLogin();
}

function loginUser() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    let users = JSON.parse(localStorage.getItem('users')) || {};

    if(users[username] && users[username] === password) {
        document.getElementById('userDisplay').innerText = username;
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('dashboard').style.display = 'block';
    } else {
        alert("Invalid username or password!");
    }
}

function logoutUser() {
    alert("Logged out successfully!");
    showLogin();
}
