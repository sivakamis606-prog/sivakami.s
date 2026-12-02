(() => {
  const $ = (s) => document.querySelector(s);
  const money = n => "₹" + Number(n || 0).toLocaleString("en-IN");
  const API = (window.__HATCHABLE__ && window.__HATCHABLE__.api) || "/api";
  const fallback = [
    {id:"truffle-pasta",name:"Wild Mushroom Truffle Pasta",category:"Italian",description:"Silky parmesan cream, roasted mushrooms and a whisper of truffle oil.",price:489,image_url:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900&q=85",badge:"CHEF’S PICK",popular:true},
    {id:"paneer-tikka",name:"Smoked Paneer Tikka",category:"Indian",description:"Charcoal-kissed paneer, mint yoghurt and house-made spice blend.",price:329,image_url:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=900&q=85",badge:"BESTSELLER",popular:true},
    {id:"sushi-set",name:"Signature Sushi Set",category:"Asian",description:"A delicate selection of avocado, cucumber and seasoned rice rolls.",price:559,image_url:"https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=900&q=85",badge:"NEW",popular:true},
    {id:"burrata-pizza",name:"Burrata Garden Pizza",category:"Italian",description:"Slow-fermented crust, basil pesto, cherry tomatoes and creamy burrata.",price:529,image_url:"https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900&q=85",badge:"POPULAR"},
    {id:"biryani",name:"Royal Dum Biryani",category:"Indian",description:"Fragrant basmati, caramelised onions, saffron and cooling raita.",price:379,image_url:"https://images.unsplash.com/photo-1563379091339-03246963d96c?w=900&q=85",badge:"COMFORT FAVOURITE"},
    {id:"choco-tart",name:"Dark Chocolate Tart",category:"Dessert",description:"Velvety 70% dark chocolate ganache in a crisp cocoa shell.",price:249,image_url:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=85",badge:"SWEET FINISH"},
    {id:"lemon-cooler",name:"Rose & Citrus Cooler",category:"Drinks",description:"Fresh lime, rose, mint and sparkling water over crushed ice.",price:169,image_url:"https://images.unsplash.com/photo-1513558161293-cuff3e2f8f3a?w=900&q=85",badge:"REFRESHING"}
  ];
  let menu = [], category = "All", mood = "", search = "";
  let cart = JSON.parse(localStorage.getItem("tasteora-cart") || "[]");
  let wishlist = JSON.parse(localStorage.getItem("tasteora-wishlist") || "[]");
  const save = () => { localStorage.setItem("tasteora-cart",JSON.stringify(cart)); localStorage.setItem("tasteora-wishlist",JSON.stringify(wishlist)); };
  const itemById = id => menu.find(x => x.id === id) || fallback.find(x => x.id === id);
  const count = () => cart.reduce((n,x) => n + x.qty,0);
  const subtotal = () => cart.reduce((n,x) => n + (itemById(x.id)?.price || 0)*x.qty,0);
  const fee = () => subtotal() >= 799 || subtotal() === 0 ? 0 : 39;
  const total = () => subtotal() + fee();
  function renderMenu() {
    const list = menu.filter(x => (category === "All" || x.category === category) && (!search || (x.name+" "+x.description+" "+x.category).toLowerCase().includes(search)) && (!mood || (mood === "comfort" ? ["Indian"].includes(x.category) : mood === "celebrate" ? x.popular : mood === "fresh" ? ["Asian","Drinks"].includes(x.category) : x.category === "Dessert")));
    $("#menu-grid").innerHTML = list.length ? list.map(x => `<article class="food-card"><div class="food-image"><img src="${x.image_url}" alt="${x.name}" loading="lazy"><span class="food-badge">${x.badge || x.category}</span><button class="heart ${wishlist.includes(x.id)?"saved":""}" data-wish="${x.id}" aria-label="Save ${x.name}">${wishlist.includes(x.id)?"♥":"♡"}</button></div><div class="food-info"><div class="food-meta"><span>${x.category}</span><span>✦ TASTEORA SELECT</span></div><h3>${x.name}</h3><p>${x.description}</p><div class="food-bottom"><span class="price">${money(x.price)}</span><button class="add-btn" data-add="${x.id}">＋ Add to bag</button></div></div></article>`).join("") : '<p class="empty">No dishes found. Try another search or category.</p>';
  }
  function renderCart() {
    $("#cart-count").textContent = count(); $("#drawer-count").textContent = "("+count()+")"; $("#cart-subtotal").textContent = money(subtotal()); $("#delivery-fee").textContent = fee() ? money(fee()) : "FREE"; $("#cart-total").textContent = money(total()); $("#checkout-total").textContent = money(total());
    $("#cart-lines").innerHTML = cart.length ? cart.map(x => {const p=itemById(x.id);return p?`<div class="drawer-line"><img src="${p.image_url}" alt=""><div><b>${p.name}</b><small>${money(p.price)} each</small><div class="qty"><button data-qty="${x.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${x.id}" data-delta="1">＋</button></div></div><span class="line-price">${money(p.price*x.qty)}</span></div>`:"";}).join("") : '<p class="empty">Your bag is waiting for something lovely.</p>';
    save();
  }
  function renderWishlist() {
    $("#wish-count").textContent = wishlist.length;
    const items = wishlist.map(itemById).filter(Boolean);
    $("#wish-lines").innerHTML = items.length ? items.map(p=>`<div class="drawer-line"><img src="${p.image_url}" alt=""><div><b>${p.name}</b><small>${money(p.price)}</small><div class="qty"><button data-wish="${p.id}">Remove ♥</button><button data-add="${p.id}">Add to bag</button></div></div></div>`).join("") : '<p class="empty">Your favourite dishes will live here.</p>';
  }
  function drawer(id) { $("#overlay").classList.add("show"); $(id).classList.add("open"); }
  function closeAll() { $("#overlay").classList.remove("show"); document.querySelectorAll(".drawer").forEach(x=>x.classList.remove("open")); document.querySelectorAll(".modal-wrap").forEach(x=>x.classList.remove("show")); }
  function modal(id) { closeAll(); $(id).classList.add("show"); }
  document.addEventListener("click", e => {
    const add=e.target.closest("[data-add]"); if(add){const id=add.dataset.add;const found=cart.find(x=>x.id===id);if(found)found.qty=Math.min(20,found.qty+1);else cart.push({id,qty:1});renderCart();add.textContent="✓ Added";setTimeout(()=>{if(add.isConnected)add.textContent="＋ Add to bag";},900);}
    const wish=e.target.closest("[data-wish]"); if(wish){const id=wish.dataset.wish;wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];renderWishlist();renderMenu();}
    const qty=e.target.closest("[data-qty]");if(qty){const x=cart.find(i=>i.id===qty.dataset.qty);if(x){x.qty+=Number(qty.dataset.delta);if(x.qty<=0)cart=cart.filter(i=>i!==x);renderCart();}}
    if(e.target.closest("[data-close]"))closeAll();
  });
  $("#overlay").addEventListener("click",closeAll);
  $("#cart-open").addEventListener("click",()=>drawer("#cart-drawer"));
  $("#wishlist-open").addEventListener("click",()=>{renderWishlist();drawer("#wish-drawer");});
  $("#checkout-open").addEventListener("click",()=>{if(!cart.length)return;modal("#checkout-modal");});
  $("#mobile-menu").addEventListener("click",()=>document.querySelector(".topbar nav").classList.toggle("show"));
  $("#search").addEventListener("input",e=>{search=e.target.value.trim().toLowerCase();renderMenu();});
  $("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderMenu();});
  document.querySelectorAll("[data-mood]").forEach(b=>b.addEventListener("click",()=>{mood=mood===b.dataset.mood?"":b.dataset.mood;document.querySelectorAll("[data-mood]").forEach(x=>x.classList.toggle("active",x===b&&!!mood));renderMenu();}));
  $("#clear-mood").addEventListener("click",()=>{mood="";document.querySelectorAll("[data-mood]").forEach(x=>x.classList.remove("active"));renderMenu();});
  $("#checkout-form").addEventListener("submit",async e=>{
    e.preventDefault();if(!cart.length)return;const button=$("#place-order"),error=$("#checkout-error");button.disabled=true;button.textContent="Placing your order...";error.textContent="";
    const f=new FormData(e.currentTarget);const payload={name:f.get("name"),phone:f.get("phone"),email:f.get("email"),address:f.get("address"),notes:f.get("notes"),payment:f.get("payment"),items:cart.map(x=>({id:x.id,qty:x.qty}))};
    try{const r=await fetch(API+"/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const data=await r.json();if(!r.ok)throw new Error(data.error||"We couldn't place your order.");cart=[];renderCart();$("#success-code").textContent=data.order.tracking_code;$("#checkout-modal").classList.remove("show");modal("#success-modal");}
    catch(err){error.textContent=err.message+" Please try again.";button.disabled=false;button.textContent="Place my order →";return;}
    button.disabled=false;button.textContent="Place my order →";e.currentTarget.reset();
  });
  $("#copy-code").addEventListener("click",async()=>{const code=$("#success-code").textContent;try{await navigator.clipboard.writeText(code);$("#copy-code").textContent="Copied ✓";}catch(e){$("#copy-code").textContent=code;}});
  $("#track-form").addEventListener("submit",async e=>{e.preventDefault();const code=$("#track-code").value.trim().toUpperCase();const out=$("#track-result");out.textContent="Looking up your order...";try{const r=await fetch(API+"/orders?code="+encodeURIComponent(code));const d=await r.json();if(!r.ok)throw new Error(d.error);const o=d.order;const date=new Date(o.created_at).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"});out.innerHTML="";const card=document.createElement("div");card.className="track-card";const title=document.createElement("b");title.textContent="Order "+o.tracking_code;const status=document.createElement("span");status.className="status-pill";status.textContent=o.status;const info=document.createElement("p");info.textContent="Placed "+date+" · "+money(o.total)+" · "+o.items.map(x=>x.name+" × "+x.qty).join(", ");card.append(title,document.createTextNode(" "),status,info);out.append(card);}catch(err){out.textContent=err.message;}});
  async function init(){try{const r=await fetch(API+"/menu");if(!r.ok)throw new Error("Menu unavailable");const d=await r.json();menu=Array.isArray(d.items)&&d.items.length?d.items:fallback;}catch(e){menu=fallback;console.warn("Using demo menu:",e);}renderMenu();renderCart();renderWishlist();}
  init();
})();