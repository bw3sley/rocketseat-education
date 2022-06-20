const URL = "http://localhost:3000/api";

function getUsers() {
    axios.get(URL)
        .then(response => renderAPIResult.textContent = JSON.stringify(response.data))
        .catch(error => console.error(error))
}

function getUser(id) {
    axios.get(`${URL}/${id}`)
        .then(response => {
            userName.textContent = response.data.name;
            userCity.textContent = response.data.city;
            userAvatar.src = response.data.avatar;
        })
        .catch(error => console.error(error))
}

const newUser = {
    name: "Vitória",
    avatar: "https://picsum.com.photos/200/400",
    city: "Itajubá"
}

function addUser(newUser) {
    axios.post(URL, newUser)
        .then(response => alertAPI.textContent = response.data)
        .catch(error => console.error(error))
}

const updatedUser = {
    name: "Lucas",
    avatar: "https://picsum.com.photos/200/400",
    city: "Itajubá"
}

function updateUser(updatedUser, id) {
    axios.put(`${URL}/${id}`, {
        updatedUser
    })
        .then(response => alertAPI.textContent = response.data)
        .catch(error => console.error(error))
}

function deleteUser(id) {
    axios.delete(`${URL}/${id}`)
        .then(response => alertAPI.textContent = response.data)
        .catch(error => console.error(error))
}

getUser(2);

getUsers();

addUser(newUser);

updateUser(updatedUser, 1);

deleteUser(1);