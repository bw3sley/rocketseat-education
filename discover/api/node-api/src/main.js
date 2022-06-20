const URL = "http://localhost:3000/api";

function getUsers() {
    fetch(URL)
        .then(response => response.json())
        .then(data => renderAPIResult.textContent = JSON.stringify(data))
        .catch(error => console.error(error))
}

function getUser(id) {
    fetch(`${URL}/${id}`)
        .then(response => response.json())
        .then(data => {
            userName.textContent = data.name;
            userCity.textContent = data.city;
            userAvatar.src = data.avatar;
        })
        .catch(error => console.error(error))
}

const newUser = {
    name: "Vitória",
    avatar: "https://picsum.com.photos/200/400",
    city: "Itajubá"
}

function addUser(newUser) {
    fetch(URL, {
        method: "POST",
        body: JSON.stringify(newUser),
        headers: {
            "Content-type": "application/json; charset=UTF-8"
        }
    })
        .then(response => response.json())
        .then(data => alertAPI.textContent = data)
        .catch(error => console.error(error))
}

const updatedUser = {
    name: "Lucas",
    avatar: "https://picsum.photos/200/400",
    city: "Itajubá"
}

function updateUser(updatedUser, id) {
    fetch(`${URL}/${id}`, {
        method: "PUT",
        body: JSON.stringify(updatedUser),
        headers: {
            "Content-type": "application/json; charset=UTF-8"
        }
    })
        .then(response => response.json())
        .then(data => alertAPI.textContent = data)
        .catch(error => console.error(error))
}

function deleteUser(id) {
    fetch(`${URL}/${id}`, {
        method: "DELETE",
        headers: {
            "Content-type": "application/json"
        }
    })
        .then(response => response.json())
        .then(data => alertAPI.textContent = data)
        .catch(error => console.error(error))
}

addUser(newUser); // Saved user

updateUser(updatedUser, 1); // Updated user

// deleteUser(1); // Deleted user

getUser(1);

getUsers();