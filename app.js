const page = document.querySelector('.page');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnPopup = document.querySelector('.btnLogin-popup');
const iconClose = document.querySelector('.icon-close');

registerLink.addEventListener('click',()=> {
    page.classList.add('active');
    });
loginLink.addEventListener('click', ()=> {
    page.classList.remove('active');
});
btnPopup.addEventListener('click', ()=> {
    page.classList.add('active-popup');
});
iconClose.addEventListener('click', ()=> {
    page.classList.remove('active-popup');
});

const registerform = document.querySelector("#register_form");
const reglogin = document.querySelector("#reglogin");
const loginform = document.querySelector("#loginform");
const loginclose = document.querySelector("#loginformclose");
registerform.addEventListener("submit", (e)=>{
    e.preventDefault();
    const username = registerform.querySelector("#username").value
    const email = registerform.querySelector("#email").value
    const password = registerform.querySelector("#password").value
    // console.log(username, email, password)
    register(username, email, password);
});
loginform.addEventListener("submit", (e)=>{
    e.preventDefault();
    const email = loginform.querySelector("#loginemail").value;
    const password = loginform.querySelector("#loginpwd").value;
    login(email, password);
})
async function register(username, email, password) {
    const formdata = {
        username: username,
        email: email,
        password: password
    }
    try {
        const response = await fetch("https://alzika-backend.onrender.com/users/register", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formdata),
        });

        if (response.ok) {
            const data = await response.json();
            // console.log(data)
            
            if (data.message === "user already exists") {
                // console.log(data.message);
                loginLink.click();
                //return;
            } 
            loginLink.click();
        } else {
            // console.log(`Error: ${response.status} - ${response.statusText}`);
        }
    } catch (error) {
        // console.log(error)
    }
}
async function login(email, password) {
    const formdata = {
        email: email,
        password: password
    }
    try {
        const response = await fetch("https://alzika-backend.onrender.com/users/login", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formdata),
        });

        if (response.ok) {
            const data = await response.json();
            // console.log(data)
            
            loginclose.click();
        } else {
            // console.log(`Error: ${response.status} - ${response.statusText}`);
        }
    } catch (error) {
        // console.log(error)
    }
}

