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
const cartCount = document.querySelector("#cart-count");

// API se mile category objects ko aur "All" filter ko
// ek hi array me store karne ke liye ye variable use hota hai.
let allCaregoroties = [];

// Dollar price ko approximate Indian Rupees me badalta hai.
// toFixed(2) answer ko 2 decimal places tak dikhata hai, jaise "120.50".
function convertToINR(price) {
  return (price * 96.29).toFixed(2)
}

// Category name ko UI ke liye readable banata hai.
// Example: "mens-shirts" -> "mens shirts"
// replace() sirf first match badalta hai, is example me ek hyphen hi hai.
function formateCategory(category) {
  return category.replace("-", " ");
}

// localStorage sirf text save kar sakta hai, isliye saved JSON text ko
// wapas JavaScript data me badalte hain. Key na mile to khaali list dete hain.
function getItem(key) {
  return JSON.parse(localStorage.getItem(key)) || []
}

// JavaScript data ko JSON text bana kar browser ke localStorage me save karta hai.
// Isse page band karke dobara kholne par bhi wishlist bani rehti hai.
function setItem(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// Quantity ko hamesha 1 se 5 ke beech rakhta hai.
function clampQuantity(quantity) {
  return Math.min(5, Math.max(1, Number(quantity) || 1));
}

// Product ko cart me save karta hai; pehle se cart me ho to uski quantity badhata hai.
function addToCart(product, quantity = 1) {
  // Cart ki saved list lao, taaki purane items ko naye item ke saath rakha ja sake.
  const cartProducts = getItem("cart");

  // Dekho ki isi ID wala product cart me pehle se maujood hai ya nahi.
  const existingProduct = cartProducts.find((item) => item.id === product.id);

  if (existingProduct) {
    // Purani aur nayi quantity jodo, aur final number ko 1-5 ke beech rakho.
    existingProduct.quantity = clampQuantity(
      clampQuantity(existingProduct.quantity) + clampQuantity(quantity)
    );
  } else {
    // Naya product list ke shuru me add karo; ...product uski saari details copy karta hai.
    cartProducts.unshift({ ...product, quantity: clampQuantity(quantity) });
  }

  // Nayi list save karo, header count badlo, aur agar cart page khula hai to use redraw karo.
  setItem("cart", cartProducts);
  updateCartCount();
  loadCartPage();
}

// Fetch ka use server/API se data lene ke liye hota hai.
// async isliye use hua kyunki network se response aane me time lagta hai.
async function fetchProducts(url) {
  try {
    // Request process hone tak user ko loading state dikhate hain.
    productsContainer.innerHTML = "Loading...";

    // Server ko diye gaye URL par product data maangte hain.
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

      // Backticks wala template literal HTML aur product ki values ko jodta hai.
      // ${...} ke andar JavaScript value likh kar use HTML me dikhate hain.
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
    // Search ya category me koi result na mile to khaali page ke bajay message dikhate hain.
    productsContainer.innerHTML = "Product Not Found"
  }
}

// Categories API se data leta hai aur category filter buttons banata hai.
async function fetchCategories() {
  try {
    // Server se category list maang kar JavaScript data me badalte hain.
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
      // Button ka URL products laane ke kaam aata hai; category ka naam
      // decide karta hai ki kaunsa button selected/highlighted dikhega.
      const url = element.dataset.url;
      const text = element.dataset.category;

      // Selected button ko active highlight aur baaki products ko filter karte hain.
      renderCategories(text);
      fetchProducts(url);
    }
  });
}


// Search box har typing par input event bhejta hai.
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    e.stopPropagation();
    // User ka likha hua text le kar us text se match karte products maangte hain.
    let value = searchInput.value;
    fetchProducts(`https://dummyjson.com/products/search?q=${value}`)
  })
}

// URL me di gayi product ID ke basis par details page ka content banata hai.
async function loadProductPage() {
  const productDetailContainer = document.querySelector("#product-detail-container");

  // 1. Agar detail container page par nahi hai (jaise home page par), to yahin ruk jao
  if (!productDetailContainer) return;

  // URLSearchParams address ke ? ke baad wali values padhne me madad karta hai.
  // Example: product-details.html?id=7 me id ki value "7" hogi.
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    productDetailContainer.innerHTML = "Product ID not found in URL";
    return;
  }

  // Ab isi ID ka ek product API se mangte hain.
  const url = `https://dummyjson.com/products/${id}`;
  productDetailContainer.innerHTML = "Loading...";

  try {
    const response = await fetch(url);
    const data = await response.json();

    // Product object ki zaroori properties alag variables me nikalte hain.
    const { thumbnail, category, price, rating, reviews = [], title, description } = data;

    // API error object bheje to uski details ko product samajh kar render nahi karte.
    if (data.message) {
      productDetailContainer.innerHTML = "Faild to load product details."
      return
    }
    // Product details ka HTML banate hain. ${...} se API ki values HTML me aati hain.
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

    // Purana placeholder hata kar naya product detail HTML page par lagate hain.
    productDetailContainer.innerHTML = div;

    // Button HTML ke andar abhi-abhi bana hai, isliye usse select karke
    // click hone par chalne wala function jodte hain.
    const addToWishlistBtn = document.querySelector("#add-to-wishlist-btn");
    const addToCartBtn = document.querySelector("#add-to-cart-btn");
    const quantityValue = document.querySelector("#qty-value");

    // Is page par quantity 1 se shuru hoti hai; user plus/minus se ise badal sakta hai.
    let selectedQuantity = 1;

    // Plus button quantity ko ek se badhata hai.
    document.querySelector("#qty-plus").addEventListener("click", () => {
      selectedQuantity = Math.min(5, selectedQuantity + 1);
      quantityValue.textContent = selectedQuantity;
    });

    // Minus button quantity ko ghatata hai, lekin 1 se kam nahi hone deta.
    document.querySelector("#qty-minus").addEventListener("click", () => {
      selectedQuantity = clampQuantity(selectedQuantity - 1);
      quantityValue.textContent = selectedQuantity;
    });

    addToCartBtn.addEventListener("click", (e) => {
      e.preventDefault();
      // Button dabane par chuni hui quantity ke saath current product cart me bhejo.
      addToCart(data, selectedQuantity);
    });
    addToWishlistBtn.addEventListener("click", (e) => {
      e.preventDefault();

      // Browser me pehle se save wishlist padho.
      const wishListProducts = getItem("wishlist");

      // some() true deta hai agar list me kisi ek product ki ID same ho.
      if (wishListProducts.length) {
        const isExist = wishListProducts.some(p => p.id === data.id)

        // Naya product hi list ke aage add karke dobara storage me save hota hai.
        if (!isExist) {
          setItem("wishlist", [data, ...wishListProducts]);
        }

        // Ye loop same duplicate-check ka doosra tareeka hai.
        // Ise use karna ho to upar ka some() wala check comment kar dein.
        // Alternative loop method: pehle check karo ki product pehle se list me hai ya nahi.
        // Is example ko chalana ho to upar ka some() wala check comment kar dein.
        // let isExist = false;
        // for (let i = 0; i < wishListProducts.length; i++) {
        //   if (wishListProducts[i].id === data.id) {
        //     isExist = true;
        //     break; // Product mil gaya, isliye loop ko aage chalane ki zaroorat nahi.
        //   }
        // }
        // if (!isExist) {
        //   setItem("wishlist", [data, ...wishListProducts]);
        // }

      } else {
        // Agar storage me wishlist abhi nahi hai, to pehla product list bana deta hai.
        setItem("wishlist", [data, ...wishListProducts]);
      }

      // Save ke baad header me wishlist ka naya total dikhate hain.
      updatewishlistCount();
    });



  } catch (error) {
    // Network ya API fail ho to user ko details ki jagah error message dikhate hain.
    productDetailContainer.innerHTML = "<p class='text-red-600'>Product details load nahi ho paaye.</p>";
  }

}


// Saved wishlist ko wishlist page par cards ke roop me dikhata hai.
function loadWishListPage() {
  const wishlistContainer = document.querySelector("#wishlist-container");

  // Ye function home/details page par bhi load hota hai.
  // Wishlist container na ho to us page par kuch render karne ki zaroorat nahi.
  if (!wishlistContainer) {
    return
  }

  // Browser me save ki hui products ki list padho.
  const wishListProducts = getItem("wishlist")

  // Saare product cards ko rakhne ke liye ek parent box banate hain.
  const outerDiv = document.createElement("div");

  outerDiv.className = "bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 overflow-hidden shadow-sm"

  // List khaali ho to empty-state message dikhao aur function yahin khatam karo.
  if (!wishListProducts.length) {
    wishlistContainer.innerHTML = `
    <div class="bg-white border border-slate-200 rounded-lg p-12 text-center max-w-md mx-auto my-8">
        <div class="w-16 h-16 mx-auto mb-4 text-slate-300 flex items-center justify-center">
          <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
          </svg>
        </div>
        <h2 class="text-xl font-semibold text-slate-800 mb-2">Your wishlist is empty</h2>
        <p class="text-slate-500 text-sm mb-6">Looks like you haven't saved any products to your wishlist yet.</p>
        <a href="index.html" class="inline-flex items-center justify-center bg-teal-700 hover:bg-teal-800 text-white font-medium px-6 py-2.5 rounded-md transition text-sm">
          Start Shopping
        </a>
      </div>`
      return
  }

  // Purana/static content hata kar saved products se naya content banayenge.
  wishlistContainer.innerHTML = ""

  // Har saved product ke liye alag card banao.
  // { title, thumbnail, price, id } product object se ye chaar values nikalta hai.
  wishListProducts.forEach(({ title, thumbnail, price, id }) => {
    const div = document.createElement("div");

    div.className = "p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-between"

    // Card ke andar product image, naam, price aur action buttons ka HTML hai.
    const card = `
          <div class="flex items-center gap-4 w-full sm:w-auto flex-1 min-w-0">
            <div class="w-16 h-16 sm:w-20 sm:h-20 bg-white border border-slate-200 rounded p-1.5 flex items-center justify-center shrink-0">
              <img 
                src=${thumbnail} 
                alt=${title} 
                class="max-h-full max-w-full object-contain"
              >
            </div>
            <div class="min-w-0 flex-1">
              <a 
                href="product-details.html" 
                class="text-sm font-semibold text-slate-900 hover:text-teal-700 line-clamp-2 transition" 
                title=${title}
              >
               ${title}
              </a>
              <p class="text-sm font-bold text-slate-900 mt-1">${convertToINR(price)}</p>
            </div>
          </div>
          <div class="flex items-center gap-3 w-full sm:w-auto shrink-0 justify-end">
            <button 
            data-id=${id}
              type="button" 
              class="wishlist-add-cart-btn inline-flex items-center justify-center gap-1.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium py-2 px-4 rounded transition shadow-sm"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
              <span>Add to Cart</span>
            </button>
            <button 
            data-id=${id}
              type="button" 
              class="wishlist-remove-btn inline-flex items-center justify-center gap-1.5 text-slate-500 hover:text-red-600 border border-slate-300 hover:border-red-300 text-sm font-medium py-2 px-3 rounded transition"
              title="Remove from Wishlist"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
              </svg>
              <span>Remove from Wishlist</span>
            </button>
          </div>`

          // HTML ko card ke andar aur card ko outer list box ke andar rakhte hain.
    div.innerHTML = card;
    outerDiv.append(div);
  })

  // Saare cards tayyar hone ke baad unhe wishlist page par dikhate hain.
  wishlistContainer.append(outerDiv);

  // Listener sirf ek baar jodo; render ke har refresh par naya listener nahi chahiye.
  if (!wishlistContainer.dataset.clickHandlerAttached) {
    wishlistContainer.addEventListener("click", (e) => {
      e.stopPropagation();

      // Closest button batata hai ki click Add to Cart par hua ya Remove par.
      const addToCartButton = e.target.closest(".wishlist-add-cart-btn");
      if (addToCartButton) {
        const productId = Number(addToCartButton.dataset.id);
        const product = getItem("wishlist").find((item) => item.id === productId);
        if (product) {
          addToCart(product);
        }
        return;
      }

      const removeWishlistBtn = e.target.closest(".wishlist-remove-btn");
      if (removeWishlistBtn) {
        const removeProductId = Number(removeWishlistBtn.dataset.id);
        const filterProducts = getItem("wishlist").filter(({ id }) => id !== removeProductId);
        setItem("wishlist", filterProducts);
        updatewishlistCount();
        loadWishListPage();
      }
    });
    wishlistContainer.dataset.clickHandlerAttached = "true";
  }

}

// localStorage me saved products ko cart page par dikhata hai.
function loadCartPage() {
  // Ye element sirf cart.html par hota hai; doosre pages par function kuch nahi karega.
  const cartContainer = document.querySelector("#cart-container");
  if (!cartContainer) {
    return;
  }

  // Cart ke items browser storage se aate hain, HTML ke sample items se nahi.
  const cartProducts = getItem("cart");

  // Khaali cart ho to empty message dikhao aur aage card banane ki zaroorat nahi.
  if (!cartProducts.length) {
    cartContainer.innerHTML = `
      <div class="bg-white border border-slate-200 rounded-lg p-12 text-center max-w-md mx-auto my-8">
        <h2 class="text-xl font-semibold text-slate-800 mb-2">Your cart is empty</h2>
        <p class="text-slate-500 text-sm mb-6">Add a product to your cart to see it here.</p>
        <a href="index.html" class="inline-flex items-center justify-center bg-teal-700 hover:bg-teal-800 text-white font-medium px-6 py-2.5 rounded-md transition text-sm">
          Start Shopping
        </a>
      </div>`;
    return;
  }

  // Page ko do hisso me baantne wala parent: product list aur order summary.
  const cartLayout = document.createElement("div");
  cartLayout.className = "grid grid-cols-1 lg:grid-cols-3 gap-8 items-start";

  // Is box ke andar cart ke saare product rows rakhe jayenge.
  const cartItems = document.createElement("div");
  cartItems.className =
    "lg:col-span-2 bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 overflow-hidden shadow-sm";

  // Sab products ke prices jod kar checkout summary ka total banayenge.
  let total = 0;

  // Cart ke har saved product ke liye ek row banate hain.
  cartProducts.forEach(({ id, title, thumbnail, price, quantity }) => {
    // Purane saved items me quantity na ho sakti hai; clampQuantity use 1 maanta hai.
    const itemQuantity = clampQuantity(quantity);

    // Is item ka price uski quantity se multiply karke order total me jodo.
    total += price * itemQuantity;

    // Ek product ki row banate hain.
    const item = document.createElement("div");
    item.className = "p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-between";

    // Row me image, naam, per-item price, quantity buttons aur row ka subtotal hota hai.
    item.innerHTML = `
      <div class="flex items-center gap-4 w-full flex-1 min-w-0">
        <div class="w-16 h-16 sm:w-20 sm:h-20 bg-white border border-slate-200 rounded p-1.5 flex items-center justify-center shrink-0">
          <img src="${thumbnail}" alt="${title}" class="max-h-full max-w-full object-contain">
        </div>
        <div class="min-w-0 flex-1">
          <a href="product-details.html?id=${id}" class="text-sm font-semibold text-slate-900 hover:text-teal-700 line-clamp-2 transition">
            ${title}
          </a>
          <p class="text-xs text-slate-500 mt-1">₹${convertToINR(price)} each</p>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <div class="flex items-center border border-slate-300 rounded bg-white">
          <button type="button" data-id="${id}" class="cart-qty-minus px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-l" aria-label="Decrease quantity">-</button>
          <span class="w-9 text-center text-sm font-semibold">${itemQuantity}</span>
          <button type="button" data-id="${id}" class="cart-qty-plus px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-r" aria-label="Increase quantity">+</button>
        </div>
        <span class="w-20 text-right text-sm font-bold text-slate-900">₹${convertToINR(price * itemQuantity)}</span>
      </div>
      <button type="button" data-id="${id}" class="cart-remove-btn text-slate-500 hover:text-red-600 border border-slate-300 hover:border-red-300 text-sm font-medium py-2 px-3 rounded transition">
        Remove
      </button>`;
    cartItems.append(item);
  });

  // Order summary me saare product rows ka total aur checkout button dikhate hain.
  const orderSummary = document.createElement("div");
  orderSummary.className = "bg-white border border-slate-200 rounded-lg p-6 shadow-sm sticky top-24";
  orderSummary.innerHTML = `
    <h2 class="text-lg font-bold text-slate-900 mb-4 pb-3 border-b border-slate-200">Order Summary</h2>
    <div class="flex items-center justify-between text-base font-semibold text-slate-900 mb-6">
      <span>Total Amount</span>
      <span class="text-xl font-bold text-teal-700">₹${convertToINR(total)}</span>
    </div>
    <button type="button" id="checkout-btn" class="w-full bg-teal-700 hover:bg-teal-800 text-white font-medium py-3 px-4 rounded-md shadow-sm transition text-center">
      Proceed to Checkout
    </button>`;

  // Dono sections ko layout me jod kar purane cart content ki jagah lagate hain.
  cartLayout.append(cartItems, orderSummary);
  cartContainer.replaceChildren(cartLayout);

  // Parent par ek hi click listener lagate hain; isse naye bane buttons bhi kaam karte hain.
  if (!cartContainer.dataset.clickHandlerAttached) {
    cartContainer.addEventListener("click", (e) => {
      // Pehle dekhte hain click quantity ke plus ya minus button par hua tha ya nahi.
      const quantityButton = e.target.closest(".cart-qty-minus, .cart-qty-plus");
      if (quantityButton) {
        // data-id HTML me text hota hai, Number() use product ki numeric ID banata hai.
        const productId = Number(quantityButton.dataset.id);
        const products = getItem("cart");
        const product = products.find((item) => item.id === productId);

        if (product) {
          // Plus par 1 jodo, minus par 1 ghatao; clampQuantity result ko 1-5 me rokta hai.
          const currentQuantity = clampQuantity(product.quantity);
          const change = quantityButton.classList.contains("cart-qty-plus") ? 1 : -1;
          product.quantity = clampQuantity(currentQuantity + change);

          // Quantity save karke badge aur cart rows dono ko refresh karo.
          setItem("cart", products);
          updateCartCount();
          loadCartPage();
        }
        return;
      }

      // Agar click Remove button par nahi hua, to cart item hatane ki zaroorat nahi.
      const removeButton = e.target.closest(".cart-remove-btn");
      if (!removeButton) {
        return;
      }

      // Remove button ki ID se us product ko chhod kar baaki items ki list banao.
      const removeProductId = Number(removeButton.dataset.id);
      const remainingProducts = getItem("cart").filter(({ id }) => id !== removeProductId);

      // Updated cart save karke badge aur page ko dobara update karo.
      setItem("cart", remainingProducts);
      updateCartCount();
      loadCartPage();
    });

    // Is nishaan se pata chalega ki agle redraw me listener dobara na lagaya jaye.
    cartContainer.dataset.clickHandlerAttached = "true";
  }
}


// Home page par dono containers honge. Sirf us page par categories aur products load karo.
if (productsContainer && categoryFilters) {
  fetchCategories();
  fetchProducts(API);
}


// Header ke wishlist number ko localStorage me saved products ke count se match karta hai.
function updatewishlistCount() {
  if (wishlistCount) {
    // Wishlist badge me saved unique products ki total ginti dikhate hain.
    wishlistCount.textContent = getItem("wishlist").length;
  }
}

// Page khulte hi saved count header me dikhao.
updatewishlistCount()


function updateCartCount() {
  if (cartCount) {
    // Cart badge me alag products nahi, sab products ki total quantity dikhate hain.
    // reduce() har product ki quantity jod kar ek final number deta hai.
    cartCount.textContent = getItem("cart")
      .reduce((total, product) => total + clampQuantity(product.quantity), 0);
  }
}

// Page khulte hi saved count header me dikhao.
updateCartCount()

// Dono functions apna matching page container dhoondhte hain;
// doosre page par container na ho to bina kuch kiye return karte hain.
loadProductPage();
loadWishListPage();
loadCartPage();
