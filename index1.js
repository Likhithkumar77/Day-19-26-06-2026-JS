// Create a mini application using an external API


const API_URL = "https://jsonplaceholder.typicode.com/users"
const btn = document.getElementById("loadBtn")
const usersDiv = document.getElementById("users")
const loading = document.getElementById("loading")

btn.addEventListener("click", getUsers)

async function getUsers(){
    loading.innerHTML = "Loading..."
    usersDiv.innerHTML = ""
    try{
    const response = await fetch(API_URL)
    if(!response.ok){
        throw new Error("Failed to fetch data");
    }
    const users = await response.json()
    loading.innerHTML = ""
    users.forEach(user=>{
    usersDiv.innerHTML += `
    <div class="card">
    <h2>${user.name}</h2>
    <p>Email : ${user.email}</p>
    <p>Phone : ${user.phone}</p>
    <p>Website : ${user.website}</p>
    <p>Company : ${user.company.name}</p>
    </div>
    `
  })
}
catch(error){
    loading.innerHTML = ""
    usersDiv.innerHTML = `<h2>${error.message}</h2>`
   }
}



















