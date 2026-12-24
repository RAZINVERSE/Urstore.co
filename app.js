const products = [
 {id:1,name:"Everyday Canvas Tote",category:"Accessories",price:699,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=80",desc:"A roomy everyday carry-all with a clean, timeless look."},
 {id:2,name:"Minimal Ceramic Mug",category:"Home",price:399,tag:"JUST IN",image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80",desc:"A simple ceramic mug for slow mornings and coffee breaks."},
 {id:3,name:"Classic Analog Watch",category:"Fashion",price:1499,tag:"POPULAR",image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80",desc:"A versatile timepiece with a refined, understated finish."},
 {id:4,name:"Wireless Headphones",category:"Electronics",price:2199,tag:"GOOD FIND",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",desc:"A comfortable everyday audio companion."},
 {id:5,name:"Everyday Sneakers",category:"Fashion",price:1899,tag:"TRENDING",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",desc:"Easy-to-style sneakers for everyday plans."},
 {id:6,name:"Desk Companion Lamp",category:"Home",price:999,tag:"",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",desc:"A warm, minimal accent for your favourite corner."},
 {id:7,name:"Compact Camera",category:"Electronics",price:3299,tag:"",image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",desc:"Capture little moments and everyday adventures."},
 {id:8,name:"Daily Care Set",category:"Beauty",price:849,tag:"NEW",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=80",desc:"A thoughtful set of daily self-care essentials."},
 {id:9,name:"Pocket Notebook Set",category:"Stationery",price:299,tag:"",image:"https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=900&q=80",desc:"Keep ideas, lists and little thoughts close."},
 {id:10,name:"Sculpted Water Bottle",category:"Lifestyle",price:549,tag:"",image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80",desc:"A reusable everyday essential, made to go places."},
 {id:11,name:"Soft Throw Cushion",category:"Home",price:799,tag:"",image:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=80",desc:"An easy update for your favourite space."},
 {id:12,name:"Everyday Sunglasses",category:"Accessories",price:999,tag:"",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80",desc:"A clean finishing touch for sunny days."}
];
// Replace the demo products and image URLs with products you actually stock before accepting orders.
const categories = ["All","Fashion","Electronics","Accessories","Home","Beauty","Stationery","Lifestyle"];
const categoryPhotos = {
 "Fashion":"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=500&q=75",
 "Electronics":"https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=500&q=75",
 "Accessories":"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=500&q=75",
 "Home":"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=500&q=75",
 "Beauty":"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=500&q=75",
 "Stationery":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=500&q=75"
};
const $ = s => document.querySelector(s);
const money = n => "₹" + n.toLocaleString("en-IN");
let cart = JSON.parse(localStorage.getItem("urstore-cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("urstore-wishlist") || "[]");
let activeCategory = "All";
let searchTerm = "";
let toastTimer;
const save = () => { localStorage.setItem("urstore-cart",JSON.stringify(cart)); localStorage.setItem("urstore-wishlist",JSON.stringify(wishlist)); updateCounts(); };
function notify(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),1900)}
function updateCounts(){$("#cartCount").textContent=cart.reduce((n,x)=>n+x.qty,0);$("#wishCount").textContent=wishlist.length;$("#drawerCount").textContent=`(${cart.reduce((n,x)=>n+x.qty,0)})`;$("#subtotal").textContent=money(cart.reduce((n,x)=>n+product(x.id).price*x.qty,0))}
function product(id){return products.find(p=>p.id===Number(id))}
function renderCategories(){
 $("#categoryList").innerHTML=categories.slice(1).map(c=>`<button class="category-card" data-category="${c}"><img loading="lazy" src="${categoryPhotos[c] || products.find(p=>p.category===c)?.image || ""}" alt=""><span>${c} ↗</span></button>`).join("");
 $("#categoryList").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>selectCategory(b.dataset.category)));
}
function renderFilters(){
 $("#filterChips").innerHTML=categories.map(c=>`<button class="chip ${c===activeCategory?"active":""}" data-filter="${c}">${c}</button>`).join("");
 $("#filterChips").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>selectCategory(b.dataset.filter)));
}
function selectCategory(c){activeCategory=c;$("#productHeading").textContent=c==="All"?"A few current favourites":c+" favourites";renderFilters();renderProducts()}
function renderProducts(){
 let list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(`${p.name} ${p.category} ${p.desc}`.toLowerCase().includes(searchTerm)));
 const sort=$("#sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("#productGrid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-image-wrap" data-view="${p.id}"><img class="product-image" loading="lazy" src="${p.image}" alt="${p.name}"><span class="product-tag">${p.tag||"URSTORE PICK"}</span><button class="heart-btn ${wishlist.includes(p.id)?"saved":""}" data-wish="${p.id}" aria-label="Save ${p.name}">${wishlist.includes(p.id)?"♥":"♡"}</button></div><div class="product-info"><h3 class="product-title">${p.name}</h3><div class="product-meta"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">ADD +</button></div></div></article>`).join("");
 $("#emptyState").hidden=!!list.length;
 $("#productGrid").querySelectorAll("[data-view]").forEach(el=>el.addEventListener("click",e=>{if(!e.target.closest("[data-wish]"))showProduct(el.dataset.view)}));
 $("#productGrid").querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(b.dataset.add)));
 $("#productGrid").querySelectorAll("[data-wish]").forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();toggleWish(b.dataset.wish)}));
}
function addToCart(id){const found=cart.find(x=>x.id===Number(id));if(found)found.qty++;else cart.push({id:Number(id),qty:1});save();notify("Added to your bag")}
function toggleWish(id){id=Number(id);wishlist.includes(id)?wishlist=wishlist.filter(x=>x!==id):wishlist.push(id);save();renderProducts();renderWishlist();notify(wishlist.includes(id)?"Saved to wishlist":"Removed from wishlist")}
function renderCart(){
 $("#cartItems").innerHTML=cart.length?cart.map(x=>{const p=product(x.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h3>${p.name}</h3><p>${money(p.price)}</p><div class="qty"><button data-qty="${p.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><button class="remove-btn" data-remove="${p.id}">REMOVE</button></div>`}).join(""):'<p class="fine-print">Your bag is waiting for something good.</p>';
 $("#cartItems").querySelectorAll("[data-qty]").forEach(b=>b.addEventListener("click",()=>{const x=cart.find(x=>x.id===Number(b.dataset.qty));x.qty+=Number(b.dataset.delta);if(x.qty<=0)cart=cart.filter(y=>y.id!==x.id);save();renderCart()}));
 $("#cartItems").querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{cart=cart.filter(x=>x.id!==Number(b.dataset.remove));save();renderCart()}));updateCounts();
}
function renderWishlist(){
 $("#wishItems").innerHTML=wishlist.length?wishlist.map(id=>{const p=product(id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h3>${p.name}</h3><p>${money(p.price)}</p><button class="add-btn" data-wish-add="${id}">ADD TO BAG</button></div><button class="remove-btn" data-wish-remove="${id}">REMOVE</button></div>`}).join(""):'<p class="fine-print">Your saved finds will appear here.</p>';
 $("#wishItems").querySelectorAll("[data-wish-add]").forEach(b=>b.addEventListener("click",()=>addToCart(b.dataset.wishAdd)));
 $("#wishItems").querySelectorAll("[data-wish-remove]").forEach(b=>b.addEventListener("click",()=>toggleWish(b.dataset.wishRemove)));
}
function showProduct(id){const p=product(id);$("#dialogContent").innerHTML=`<div class="dialog-product"><img src="${p.image}" alt="${p.name}"><div class="dialog-copy"><p class="eyebrow">${p.category.toUpperCase()} · URSTORE PICK</p><h2>${p.name}</h2><p>${p.desc}</p><div class="price">${money(p.price)}</div><button class="button button-dark full" id="dialogAdd">ADD TO BAG <span>↗</span></button></div></div>`;$("#productDialog").showModal();$("#dialogAdd").addEventListener("click",()=>{addToCart(id);$("#productDialog").close()})}
function openDrawer(id){closeDrawers();$(id).classList.add("open");$("#scrim").classList.add("show");$(id).setAttribute("aria-hidden","false")}
function closeDrawers(){$$(".drawer").forEach(d=>{d.classList.remove("open");d.setAttribute("aria-hidden","true")});$("#scrim").classList.remove("show")}
function $$(s){return [...document.querySelectorAll(s)]}
$("#cartToggle").addEventListener("click",()=>{renderCart();openDrawer("#cartDrawer")});
$("#wishlistToggle").addEventListener("click",()=>{renderWishlist();openDrawer("#wishDrawer")});
$("#scrim").addEventListener("click",closeDrawers);
$$("[data-close]").forEach(b=>b.addEventListener("click",closeDrawers));
$("#dialogClose").addEventListener("click",()=>$("#productDialog").close());
$("#searchToggle").addEventListener("click",()=>{$("#searchBox").scrollIntoView({behavior:"smooth",block:"center"});$("#searchInput").focus()});
$("#searchInput").addEventListener("input",e=>{searchTerm=e.target.value.toLowerCase().trim();renderProducts()});
$("#sortSelect").addEventListener("change",renderProducts);
$("#checkoutBtn").addEventListener("click",()=>{if(!cart.length){notify("Your bag is empty");return}closeDrawers();$("#checkoutDialog").showModal()});
$("#checkoutClose").addEventListener("click",()=>$("#checkoutDialog").close());
$("#checkoutForm").addEventListener("submit",e=>{e.preventDefault();const data=new FormData(e.target);const lines=cart.map(x=>`${product(x.id).name} × ${x.qty} — ${money(product(x.id).price*x.qty)}`).join("\n");const summary=`URSTORE.CO — ORDER ENQUIRY\nName: ${data.get("name")}\nContact: ${data.get("contact")}\nDelivery area: ${data.get("area")}\n\n${lines}\n\nSubtotal: ${money(cart.reduce((n,x)=>n+product(x.id).price*x.qty,0))}\n\nThis is an enquiry only; no payment has been taken.`;$("#orderResult").hidden=false;$("#orderResult").textContent=summary;const copyBtn=document.createElement("button");copyBtn.className="button button-dark full";copyBtn.textContent="COPY ENQUIRY";copyBtn.onclick=async()=>{try{await navigator.clipboard.writeText(summary);notify("Enquiry copied")}catch{notify("Please select and copy the enquiry text")}};$("#orderResult").appendChild(copyBtn)});
$("#year").textContent=new Date().getFullYear();
renderCategories();renderFilters();renderProducts();renderCart();renderWishlist();updateCounts();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
