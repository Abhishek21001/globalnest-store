const products = [
 {id:1,name:"Everyday Essential Tee",category:"Apparel",price:29.99,tag:"Bestseller",desc:"A clean, easy-to-style everyday tee.",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85"},
 {id:2,name:"Quiet Moments Print",category:"Wall art",price:19.99,tag:"Artful living",desc:"A minimal art print for a calm corner.",image:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85"},
 {id:3,name:"The Daily Carry Tote",category:"Accessories",price:24.99,tag:"Everyday pick",desc:"A versatile tote for your daily essentials.",image:"https://images.unsplash.com/photo-1590872024685-ec9f7f7d1b8c?auto=format&fit=crop&w=900&q=85"},
 {id:4,name:"Slow Morning Mug",category:"Gifts",price:19.99,tag:"Gift idea",desc:"A simple companion for your coffee break.",image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85"},
 {id:5,name:"Soft Lines Poster",category:"Wall art",price:22.99,tag:"New edit",desc:"A contemporary print with a softer feel.",image:"https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=85"},
 {id:6,name:"Weekend Comfort Tee",category:"Apparel",price:31.99,tag:"Easy favourite",desc:"Relaxed styling for off-duty days.",image:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85"}
];
const rates={USD:1,GBP:.79,CAD:1.37,AUD:1.53};
const symbols={USD:"$",GBP:"£",CAD:"CA$",AUD:"A$"};
let currency="USD",cart={};
const $=s=>document.querySelector(s);
const fmt=n=>symbols[currency]+(n*rates[currency]).toFixed(2);
function renderProducts(filter="All"){
 const list=products.filter(p=>filter==="All"||p.category===filter);
 $("#product-grid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span><button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.category} · Sample listing</p></div><span class="product-price">${fmt(p.price)}</span></div></article>`).join("");
}
function updateCart(){
 const entries=Object.entries(cart).filter(([,q])=>q>0);
 const count=entries.reduce((s,[,q])=>s+q,0);
 $("#cart-count").textContent=count;$("#drawer-count").textContent=`(${count})`;
 $("#cart-items").innerHTML=entries.length?entries.map(([id,q])=>{const p=products.find(x=>x.id===+id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><small>${fmt(p.price)} each</small><div class="quantity"><button data-minus="${id}" aria-label="Decrease quantity">−</button><span>${q}</span><button data-plus="${id}" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${id}" aria-label="Remove item">×</button></div>`}).join(""):`<p class="empty-cart">Your bag is waiting for something lovely.</p>`;
 const total=entries.reduce((s,[id,q])=>s+products.find(p=>p.id===+id).price*q,0);
 $("#subtotal").textContent=fmt(total);
}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function openCart(){ $("#cart-drawer").classList.add("open");$("#cart-backdrop").classList.add("show");$("#cart-drawer").setAttribute("aria-hidden","false");}
function closeCart(){ $("#cart-drawer").classList.remove("open");$("#cart-backdrop").classList.remove("show");$("#cart-drawer").setAttribute("aria-hidden","true");}
document.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]");if(add){const id=add.dataset.add;cart[id]=(cart[id]||0)+1;updateCart();toast("Added to your bag");}
 const plus=e.target.closest("[data-plus]");if(plus){const id=plus.dataset.plus;cart[id]++;updateCart();}
 const minus=e.target.closest("[data-minus]");if(minus){const id=minus.dataset.minus;cart[id]--;if(cart[id]<=0)delete cart[id];updateCart();}
 const rem=e.target.closest("[data-remove]");if(rem){delete cart[rem.dataset.remove];updateCart();}
 const filter=e.target.closest("[data-filter]");if(filter){document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));filter.classList.add("active");renderProducts(filter.dataset.filter);}
});
$("#currency").addEventListener("change",e=>{currency=e.target.value;renderProducts(document.querySelector(".filter.active").dataset.filter);updateCart();});
$("#open-cart").addEventListener("click",openCart);$("#close-cart").addEventListener("click",closeCart);$("#cart-backdrop").addEventListener("click",closeCart);
$("#checkout").addEventListener("click",()=>{
 const entries=Object.entries(cart).filter(([,q])=>q>0);if(!entries.length){toast("Your bag is empty");return;}
 const lines=entries.map(([id,q])=>{const p=products.find(x=>x.id===+id);return `${p.name} x ${q} — ${fmt(p.price*q)}`});
 const total=entries.reduce((s,[id,q])=>s+products.find(p=>p.id===+id).price*q,0);
 const message=`Hello GlobalNest! I'd like to enquire about:\n${lines.join("\n")}\nEstimated catalogue subtotal: ${fmt(total)}\nPlease confirm product availability, final price, shipping, taxes and delivery estimate. I understand this is an enquiry, not a confirmed order.`;
 const number=(window.GLOBALNEST_CONFIG?.whatsappNumber||"").replace(/\D/g,"");
 if(number.length<8){toast("Store WhatsApp number is not configured yet");return;}
 window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
function contact(){
 const number=(window.GLOBALNEST_CONFIG?.whatsappNumber||"").replace(/\D/g,"");
 if(number.length>=8)window.open(`https://wa.me/${number}?text=${encodeURIComponent("Hello GlobalNest! I have a question about your products.")}`,"_blank","noopener");
 else toast("Add your WhatsApp number in config.js before publishing");
}
$("#contact-button").addEventListener("click",e=>{e.preventDefault();contact();});
$("#contact-link").addEventListener("click",e=>{e.preventDefault();document.querySelector("#contact").scrollIntoView({behavior:"smooth"});});
$("#year").textContent=new Date().getFullYear();
renderProducts();updateCart();