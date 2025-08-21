function fetchData(endpoint, callback){
    const promise = fetch(`https://dummyjson.com${endpoint}`)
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
fetchData("/comments", createComment)

const commentWrapperEl = document.querySelector(".comment-wrapper")

function createComment(data){
    data?.comments?.forEach((item) => {
        const cardEl = document.createElement("div")
        cardEl.className = "comment-card"

        cardEl.innerHTML = `
            <div class="comment-card__image">
                    <img loading="lazy" src=${item.image} alt="">
                </div>
                <div class="comment-card__body">
                    <h3>ID: ${item.id}</h3>
                    <h3>BODY: ${item.body}</h3>
                    <h3>POSTId: ${item.postId}</h3>
                    <strong>LIKES: ${item.likes}</strong>
            </div>
        `
        commentWrapperEl.appendChild(cardEl)
    })
}