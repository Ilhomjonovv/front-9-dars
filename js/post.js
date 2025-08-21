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
fetchData("/posts", createPost)

const postWrapperEl = document.querySelector(".post-wrapper")

function createPost(data){
    data?.posts?.forEach((item) => {
        const cardEl = document.createElement("div")
        cardEl.className = "post-card"

        cardEl.innerHTML = `
            <div class="post-card__image">
                    <img loading="lazy" src=${item.image} alt="">
                </div>
                <div class="post-card__body">
                    <h3>TITLE: ${item.title}</h3>
                    <h3>BODY: ${item.body}</h3>
                    <h3>VIEWS: ${item.views}</h3>
                    <strong>USERID: ${item.userId}</strong>
            </div>
        `
        postWrapperEl.appendChild(cardEl)
    })
}