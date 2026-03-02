
var users = [];


function toggleForm() {
    var signup = document.getElementById("signupForm");
    var login = document.getElementById("loginForm");
    var title = document.getElementById("form-title");
    var toggleText = document.getElementById("toggleText");

    if (signup.style.display === "none") {
        signup.style.display = "block";
        login.style.display = "none";
        title.innerText = "Signup";
        toggleText.innerHTML = 'Already have an account? <span onclick="toggleForm()">Login</span>';
    } else {
        signup.style.display = "none";
        login.style.display = "block";
        title.innerText = "Login";
        toggleText.innerHTML = 'Don\'t have an account? <span onclick="toggleForm()">Signup</span>';
    }
}

document.getElementById("signupForm").onsubmit = function(e) {
    e.preventDefault();

    var name = document.getElementById("signupName").value;
    var email = document.getElementById("signupEmail").value;
    var password = document.getElementById("signupPassword").value;

    var user = {
        name: name,
        email: email,
        password: password
    };

    users.push(user);

   
    console.log("Signup User:", user);


    document.getElementById("output").innerHTML =
        "<h3>Signup Successful</h3>" +
        "Name: " + name + "<br>Email: " + email;

    this.reset();
};


document.getElementById("loginForm").onsubmit = function(e) {
    e.preventDefault();

    var email = document.getElementById("loginEmail").value;
    var password = document.getElementById("loginPassword").value;

    var found = false;
    var userName = "";

    for (var i = 0; i < users.length; i++) {
        if (users[i].email === email && users[i].password === password) {
            found = true;
            userName = users[i].name;
            break;
        }
    }

    console.log("Login Attempt:", email, password);

    if (found) {
        console.log("Login Success");

        document.getElementById("output").innerHTML =
            "<h3>Login Successful</h3>" +
            "Welcome " + userName;
    } else {
        console.log("Login Failed");

        document.getElementById("output").innerHTML =
            "<h3 style='color:red;'>Invalid Email or Password</h3>";
    }

    this.reset();
};