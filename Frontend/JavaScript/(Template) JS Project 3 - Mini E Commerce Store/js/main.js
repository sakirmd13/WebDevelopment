// Store app ka base API URL:
// limit=0 ka matlab "saare products lao", sirf ek fixed limit nahi.
const API = "https://dummyjson.com/products?limit=0";

// Ye API available categories ki list provide karti hai.
const CATEGORY_API = "https://dummyjson.com/products/categories";

// DOM elements ko ek baar select karke variables me store karna
// isse baar-baar document.querySelector likhne ki zarurat nahi padti.
const productsContainer = document.querySelector("#products-container");
const categoryFilters = document.querySelector("#category-filters");

// API se mile category objects ko aur "All" filter ko
// ek hi array me store karne ke liye ye variable use hota hai.
let allCaregoroties = [];

// Category name ko UI ke liye readable banata hai.
// Example: "mens-shirts" -> "mens shirts"
// replace() sirf first match badalta hai, is example me ek hyphen hi hai.
function formateCategory(category) {
  return category.replace("-", " ");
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
                ${(p.price * 96.29).toFixed(2)}
              </span>
            </div>
            <a href="product-details.html"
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

// Page load hone par categories aur default (saare) products fetch karo.
fetchCategories();
fetchProducts(API);