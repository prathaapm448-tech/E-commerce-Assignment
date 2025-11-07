// Frontend logic: fetch products and handle cart in localStorage
const apiBase = '/api';
const productsEl = document.getElementById('products');

async function fetchProducts(){
  const res = await fetch(apiBase + '/products');
  const data = await res.json();
  return data;
}

function getCart(){
  try{
    return JSON.parse(localStorage.getItem('cart')||'[]');
  }catch(e){ return []; }
}
function saveCart(c){ localStorage.setItem('cart', JSON.stringify(c)); updateLoginLink(); }

function updateLoginLink(){
  const token = localStorage.getItem('token');
  const link = document.getElementById('login-link');
  if (token) link.textContent = 'Account';
  else link.textContent = 'Login';
}

function renderProducts(list){
  productsEl.innerHTML = '';
  list.forEach(p => {
    const div = document.createElement('div');
    div.className='card';
    div.innerHTML = `
      <img src="${p.image || 'https://via.placeholder.com/400x300?text=Product'}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.description || ''}</p>
      <div class="row">
        <div>
          <div class="small">₹${p.price.toFixed(2)}</div>
          <div class="small" style="color:#9CA3AF">Stock: ${p.stock}</div>
        </div>
        <div>
          <button class="btn" ${p.stock<=0? 'disabled':''}>Add to Cart</button>
        </div>
      </div>
    `;
    const btn = div.querySelector('button');
    btn.addEventListener('click', ()=>{
      const cart = getCart();
      const existing = cart.find(i=>i.productId===p._id);
      if (existing) existing.qty++;
      else cart.push({ productId:p._id, name:p.name, price:p.price, qty:1, image:p.image });
      saveCart(cart);
      alert('Added to cart');
    });
    productsEl.appendChild(div);
  });
}

(async function init(){
  updateLoginLink();
  try{
    const list = await fetchProducts();
    renderProducts(list);
  }catch(err){
    productsEl.innerHTML = '<p>Failed to load products.</p>';
  }
})();
