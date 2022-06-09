async function Start() {
    const url = "https://api.github.com/users/bw3sley";
    
    const user = await fetch(url).then(res => res.json());
    const repos = await fetch(user.repos_url).then(res => res.json());

    console.log(repos);
}

Start().catch(error => console.log(error));