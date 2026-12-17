// Store app ka base API URL:
// limit=0 ka matlab "saare products lao", sirf ek fixed limit nahi.
const API = "https://dummyjson.com/products?limit=0";

// Ye API available categories ki list provide karti hai.
const CATEGORY_API = "https://dummyjson.com/products/categories";

// DOM elements ko ek baar select karke variables me store karna
// isse baar-baar document.querySelector likhne ki zarurat nahi padti.
const productsContainer = document.querySelector("#products-container");
const categoryFilters = document.querySelector("#category-filters");
const searchInput = document.querySelector("#search-input");
const wishlistCount = document.querySelector("#wishlist-count");

// API se mile category objects ko aur "All" filter ko
// ek hi array me store karne ke liye ye variable use hota hai.
let allCaregoroties = [];




//convertToINR function
function convertToINR(price) {
  return (price * 96.29).toFixed(2)
}

// Category name ko UI ke liye readable banata hai.
// Example: "mens-shirts" -> "mens shirts"
// replace() sirf first match badalta hai, is example me ek hyphen hi hai.
function formateCategory(category) {
  return category.replace("-", " ");
}
function getItem(key) {
  return JSON.parse(localStorage.getItem(key)) || []
}

// Fetch ka use server/API se data lene ke liye hota hai.
// async isliye use hua kyunki network se response aane me time lagta hai.
async function fetchProducts(url) {
  try {
    // Request process hone tak user ko loading state dikhate hain.
    productsContainer.innerHTML = "Loading...";

    // fetch() request bhejta hai aur await response complete hone ka wait karta hai.
    const response = await fetch(url);

    // JSON text ko JavaScript object/array me convert karte hain.
    const data = await response.json();

    // Converted data ke products array ko card render karne ke liye bhejte hain.
    renderProducts(data.products);
  } catch (error) {
    // Agar internet/API me problem ho to user ko blank screen ki jagah
    // clear error message dikhate hain.
    productsContainer.innerHTML =
      "<p class='text-slate-600'>Products load nahi ho paaye. Thodi der baad try karein.</p>";
  }
}

// Products array ko HTML cards me convert karke page par dikhata hai.
function renderProducts(products) {
  // Purane cards ko remove karta hai, taki naya/filter data
  // purane data ke saath duplicate na ho.
  productsContainer.innerHTML = "";

  // forEach har product par ek-ek baar code chalata hai.
  // "p" ek complete product object hai: p.title, p.price, p.category, etc.
  if (products.length > 0) {
    products.forEach((p) => {
      // Har product ke liye ek independent <article> card container banate hain.
      let article = document.createElement("article");

      // Tailwind classes se card ki size, border, shadow aur hover style set hoti hai.
      article.className =
        "bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between hover:border-slate-300 hover:shadow-sm transition";

      // Template literal se dynamic product values ko card HTML ke andar inject karte hain.
      // 96.29 ka number approximate USD-to-INR conversion ke liye use hua hai.
      let card = `
          <div class="h-48 w-full flex items-center justify-center p-3 mb-4 bg-white">
            <img src=${p.thumbnail}
              alt=${p.title} class="max-h-full max-w-full object-contain" loading="lazy">
          </div>
          <div class="flex-grow flex flex-col">
            <span class="text-xs font-semibold text-teal-700 uppercase tracking-wider mb-1">
              ${formateCategory(p.category)}
            </span>
            <h2 class="font-semibold text-slate-900 text-sm mb-2 line-clamp-2" title=${p.title}>
              ${p.title}
            </h2>
            <div class="mt-auto pt-2">
              <span class="text-lg font-bold text-slate-900">
                ${convertToINR(p.price)}
              </span>
            </div>
            <a href="product-details.html?id=${p.id}"
              class="mt-4 block w-full text-center bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium py-2 px-4 rounded transition">
              View Details
            </a>
          </div>
       `;

      // Created article ke andar card ka HTML content insert karte hain.
      article.innerHTML = card;

      // Final article ko products container me append karne se card page par visible hota hai.
      productsContainer.append(article);
    });
  } else {
    productsContainer.innerHTML = "Product Not Found"
  }
}

// Categories API se data leta hai aur category filter buttons banata hai.
async function fetchCategories() {
  try {
    const response = await fetch(CATEGORY_API);
    const data = await response.json();

    // Spread operator (...) existing categories ke aage "All" ko add karta hai.
    // All button API ke full product URL par click hone par saare products load karega.
    allCaregoroties = [{ name: "all", slug: "all", url: API }, ...data];

    // Categories ko DOM buttons ke form me render karte hain.
    renderCategories();
  } catch (error) {
    // Category request fail hone par All filter ko bhi fallback ke taur par
    // manually set kar dete hain, isse user kam se kam sab products dekh sakta hai.
    allCaregoroties = [{ name: "all", slug: "all", url: API }];
    renderCategories();
  }
}

// Category array se ek-ek button banata aur page par append karta hai.
function renderCategories(currentCategory = "all") {
  // Naye buttons se pehle purane filter buttons clear karte hain.
  categoryFilters.innerHTML = "";

  // Destructuring se har category object ke name, slug aur url ko
  // direct variables ki tarah use karte hain.
  allCaregoroties.forEach(({ name, slug, url }) => {
    // Har category ke liye ek <button> element create hota hai.
    let button = document.createElement("button");

    // Active category ko highlight karne ke liye dark teal style lagate hain.
    // Baaki categories ko normal white-style button banate hain.
    if (currentCategory === slug) {
      button.className =
        "px-4 py-1.5 rounded-md text-sm font-medium bg-teal-700 capitalize text-white transition";
    } else {
      button.className =
        "px-4 py-1.5 rounded-md text-sm font-medium bg-white text-slate-700 border border-slate-300 hover:bg-slate-100 transition capitalize";
    }

    // Button ko form submit behavior se rokne ke liye type="button" set karte hain.
    button.type = "button";

    // Visible button label, jaise All, Beauty, Laptops, wagairah.
    button.textContent = name;

    // Dataset values HTML ke data-* attributes me store hoti hain.
    // Click par inhe e.target.dataset se read kar sakte hain.
    button.dataset.category = slug;
    button.dataset.url = url;

    // Finished button ko category filter container me add karte hain.
    categoryFilters.append(button);
  });
}

// Event delegation:
// Har button par separate listener add karne ke bajay parent container par
// ek hi listener lagate hain. Andar ka koi bhi button click ho, event yahan bubble hota hai.
if (categoryFilters) {
  categoryFilters.addEventListener("click", (e) => {
    // Event parent ke aur listeners tak na jay, isliye propagation rok dete hain.
    e.stopPropagation();

    // e.target batata hai ki exactly kis button/text par click hua.
    const element = e.target;

    // Check isliye zaroori hai ki click button par hi hua ho.
    // Button ke type property ke base par valid target identify hota hai.
    if (element.type) {
      const url = element.dataset.url;
      const text = element.dataset.category;

      // Selected button ko active highlight aur baaki products ko filter karte hain.
      renderCategories(text);
      fetchProducts(url);
    }
  });
}


//Search
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    e.stopPropagation();
    let value = searchInput.value;
    fetchProducts(`https://dummyjson.com/products/search?q=${value}`)
  })
}

//product details
async function loadProductPage() {
  const productDetailContainer = document.querySelector("#product-detail-container");

  // 1. Agar detail container page par nahi hai (jaise home page par), to yahin ruk jao
  if (!productDetailContainer) return;

  // 2. Pehle id nikalo, phir check karo
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    productDetailContainer.innerHTML = "Product ID not found in URL";
    return;
  }

  const url = `https://dummyjson.com/products/${id}`;
  productDetailContainer.innerHTML = "Loading...";

  try {
    const response = await fetch(url);
    const data = await response.json();
    const { thumbnail, category, price, rating, reviews = [], title, description } = data;
    if (data.message) {
      productDetailContainer.innerHTML = "Faild to load product details."
      return
    }
    const div = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        <div class="bg-white border border-slate-200 rounded-lg p-8 flex items-center justify-center min-h-[350px] md:min-h-[440px]">
          <img 
            src="${thumbnail}" 
            alt="${title}"  
            class="max-h-96 max-w-full object-contain"
          >
        </div>

        <div class="flex flex-col">
          <div>
            <span class="inline-block text-xs font-semibold text-teal-700 uppercase tracking-wider mb-2">
              ${category} 
            </span>
          </div>

          <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mb-3">
            ${title} 
          </h1>

          <div class="flex items-center gap-1 mb-4">
            <div class="flex items-center" aria-label="${rating} out of 5 stars">
              <svg class="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            </div>
            <span class="ml-2 text-sm text-slate-500 font-medium">
              ${rating} (${reviews.length} reviews)
            </span>
          </div>

          <div class="mb-6">
            <span class="text-2xl sm:text-3xl font-bold text-slate-900">
              ₹${convertToINR(price)}
            </span>
          </div>

          <div class="border-t border-b border-slate-200 py-6 mb-6">
            <p class="text-slate-600 text-base leading-relaxed">
              ${description}
            </p>
          </div>

          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div class="flex items-center border border-slate-300 rounded-md bg-white w-fit">
              <button type="button" id="qty-minus" class="p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-l-md transition" aria-label="Decrease quantity">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path></svg>
              </button>
              <span id="qty-value" class="w-12 text-center text-sm font-semibold text-slate-900 select-none">1</span>
              <button type="button" id="qty-plus" class="p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-r-md transition" aria-label="Increase quantity">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
              </button>
            </div>

            <button type="button" id="add-to-cart-btn" class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white font-medium py-2.5 px-6 rounded-md shadow-sm transition">
              <span>Add to Cart</span>
            </button>

            <button type="button" id="add-to-wishlist-btn" class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 border border-teal-700 text-teal-700 hover:bg-teal-50 font-medium py-2.5 px-6 rounded-md shadow-sm transition">
              <span id="wishlist-btn-text">Add to Wishlist</span>
            </button>
          </div>
        </div>
      </div>
    `;
    productDetailContainer.innerHTML = div;
    //Add to wishlist
    // Add to wishlist
    const addToWishlistBtn = document.querySelector("#add-to-wishlist-btn");
    addToWishlistBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const wishListProducts = getItem("wishlist")
      if (wishListProducts.length) {
        const isExist = wishListProducts.some(p => p.id === data.id)
        if (!isExist) {
          localStorage.setItem("wishlist", JSON.stringify([data, ...wishListProducts]));

        }
        // for (let i = 0; i < wishListProducts.length; i++) {
        //   if (wishListProducts[i].id === data.id) {
        //     break;
        //   }
        //   localStorage.setItem("wishlist", JSON.stringify([data, ...wishListProducts]));
        // }

      }
      else {

        localStorage.setItem("wishlist", JSON.stringify([data, ...wishListProducts]));

      }
      updatewishlistCount()
    });



  } catch (error) {
    productDetailContainer.innerHTML = "<p class='text-red-600'>Product details load nahi ho paaye.</p>";
  }

}

// Dono pages par safe execution ke liye check lagayein:
if (productsContainer && categoryFilters) {
  fetchCategories();
  fetchProducts(API);
}


function updatewishlistCount() {
  if (wishlistCount) {
    wishlistCount.textContent = getItem("wishlist").length;
  }
}
updatewishlistCount()

// Page load hone par categories aur default (saare) products fetch karo.
loadProductPage();
