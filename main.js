let cards = document.querySelector(".cards");
let btn = document.querySelector("button")
let skip = 0
let limit = 3
async function products() {
  try {
    let api = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
    let data = await api.json();


    data.products.map((item) => {
      console.log(item);
      
      cards.innerHTML += `
        <div class="card" style="width: 18rem;">
          <img src="${item.thumbnail}" class="card-img-top" alt="...">
          <div class="card-body">
            <h5 class="card-title">${item.title}</h5>
            <p class="card-text">${item.description}</p>
          </div>
        </div>
      `;
    })
    skip +=3

  } catch (error) {
    console.log("error", error);
  }
}

products();


btn.addEventListener("click",products)