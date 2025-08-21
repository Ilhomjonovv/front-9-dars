const foodWrapperEl = document.querySelector(".food-wrapper")
const foodSkeletonEl = document.querySelector(".food-skeleton")

const loadingEl = document.querySelector(".loading")

function fetchData(endpoint, callback, closeSkeleton){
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
        .finally(()=> {
            closeSkeleton()
        })
}

fetchData("/recipes?limit=4", createFood, closeFoodSkeleton)

function closeFoodSkeleton() {
    foodSkeletonEl.style.display = "none"

    loadingEl.style.display = "none"
}

function createFood(data){
    console.log(data);
    
    data?.recipes?.forEach((item) => {
        const cardEl = document.createElement("div")
        cardEl.className = "food-card"

        cardEl.innerHTML = `
              <div class="food-card__image">
                    <img loading="lazy" src=${item.image} alt="">
                </div>
                <div class="food-card__body">
                    <h3>${item.name}</h3>
                    <strong>${item.caloriesPerServing} Kkaloriya</strong>
            </div>
        `
        foodWrapperEl.appendChild(cardEl)
    })
}

let offset = 0

function seeMore (){
    offset++
    foodSkeletonEl.style.display = "grid"
    loadingEl.style.display = "block"
    fetchData(`/recipes?limit=4&skip=${offset * 4}`, createFood, closeFoodSkeleton)
}
