let products = [
    {
        id: 1,
        title: "Ipone 17",
        price: 3500,
        img : "https://media.gettyimages.com/id/2243457933/photo/brand-new-iphone-17-pro-max-in-cosmic-orange-on-white-background.jpg?s=612x612&w=gi&k=20&c=fUj2BM68IREXtT9b9jw4Vi-5oioyLqsq3iW2OeRbUbY="
    },
    {
        id: 2,
        title: "Macbook Pro",
        price: 5500,
        img : "https://www.apple.com/v/macbook-pro/av/images/overview/welcome/hero_endframe__e4ls9pihykya_xlarge.jpg"
    },
    {
        id: 3,
        title: "Meta Ray ban",
        price: 5500,
        img : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOxfn70ez8K7hRjFdqjD8h61JQDIqZAyKEdg&s"
    }
]






const container = document.getElementById("cardContainer")
const inputName = document.getElementById("name")
const inputImage = document.getElementById("image")
const inputPrice = document.getElementById("price")
const addBtn = document.getElementById("addProduct")
const formBtn = document.getElementById("formBtn")
const form = document.querySelector(".form")


function renderCards() {
    container.innerHTML = ""
    products.forEach((product) => {
    container.innerHTML += `
    <div class="card">
            <img src="${product.img}" alt="">
            <h3 class="card-title">${product.title}</h3>
            <p class="price"> 
                ${product.price}$
            </p>
        </div>

    `
})
}

renderCards();


formBtn.addEventListener("click",()=> {
    if(container.style.display == "none") {
        container.style.display = "grid"
        form.style.display = "none"
        formBtn.innerHTML = "Form"
    }else {
        container.style.display = "none"
        form.style.display = "flex"
        formBtn.innerHTML = "Products"
    }
    
    
})


addBtn.addEventListener("click",() => {
    const newProduct = {
        id: products.length + 1,
        title: inputName.value,
        img:inputImage.value,
        price:inputPrice.value
    }

    products.push(newProduct);
    renderCards();

    inputImage.value = ""
    inputName.value = ""
    inputPrice.value = ""
})