function fetchData(endpoint, callback){
    const promise = fetch(`https://dummyjson.com${endpoint}`) // return Promise
    promise 
        .then(response => {
            if(!response.ok){
                throw new Error('something went wrong')
            }
            return response.json()
        })
        .then(res => callback(res))
        .catch((err) => console.log(err))
        .finally()
}
fetchData("/users", createUser) // /recipes

const userWrapperEl = document.querySelector(".user-wrapper")

function createUser(data){
    data?.users?.forEach((item) => {
        const cardEl = document.createElement("div")
        cardEl.className = "user-card"

        cardEl.innerHTML = `
            <div class="user-card__image">
                    <img loading="lazy" src=${item.image} alt="">
                </div>
                <div class="user-card__body">
                    <h3>Ismi: ${item.firstName}</h3>
                    <h3>familyasi: ${item.lastName}</h3>
                    <h3>Jinsi: ${item.gender}</h3>
                    <strong>Yoshi: ${item.age}</strong>
            </div>
        `
        userWrapperEl.appendChild(cardEl)
    })
}