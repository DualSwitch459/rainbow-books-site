
// Simple client-side prototype logic (no server)
const sampleBooks = [
  {"id":1,"title":"The Long Rainbow","author":"Veronica Watson","price":24.95,"desc":"A novel of journeys."},
  {"id":2,"title":"Paper Cities","author":"Jonathan Croft","price":19.95,"desc":"Essays on urban life."},
  {"id":3,"title":"Children of Gold","author":"Various","price":14.95,"desc":"Children's stories."}
];

function updateCartCount(){
  const cart = JSON.parse(localStorage.getItem('rb_cart')||'[]');
  document.querySelectorAll('#cart-count').forEach(el=>el.textContent=cart.length);
}

function renderCatalog(){
  const container = document.getElementById('books');
  if(!container) return;
  container.innerHTML='';
  sampleBooks.forEach(b=>{
    const div = document.createElement('div');
    div.className='book';
    div.innerHTML = `<h4>${b.title}</h4><p><em>${b.author}</em></p><p>$${b.price.toFixed(2)}</p>
      <p>${b.desc}</p><button onclick="addToCart(${b.id})">Add to cart</button> <a href="book.html?id=${b.id}">Details</a>`;
    container.appendChild(div);
  });
}

function addToCart(id){
  const b = sampleBooks.find(x=>x.id===id);
  let cart = JSON.parse(localStorage.getItem('rb_cart')||'[]');
  cart.push(b);
  localStorage.setItem('rb_cart',JSON.stringify(cart));
  updateCartCount();
  alert('Added to cart');
}

function renderCart(){
  const container = document.getElementById('cart-items');
  if(!container) return;
  const cart = JSON.parse(localStorage.getItem('rb_cart')||'[]');
  if(cart.length===0){container.innerHTML='<p>Your cart is empty.</p>';document.getElementById('cart-summary').innerHTML='';return;}
  container.innerHTML='';
  let total=0;
  cart.forEach((it,idx)=>{
    total+=it.price;
    const div=document.createElement('div');
    div.innerHTML=`<strong>${it.title}</strong> — $${it.price.toFixed(2)} <button onclick="removeFromCart(${idx})">Remove</button>`;
    container.appendChild(div);
  });
  document.getElementById('cart-summary').innerHTML=`<p>Total: $${total.toFixed(2)}</p>`;
}

function removeFromCart(index){
  let cart = JSON.parse(localStorage.getItem('rb_cart')||'[]');
  cart.splice(index,1);
  localStorage.setItem('rb_cart',JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

function renderBookDetails(){
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get('id'));
  const b = sampleBooks.find(x=>x.id===id) || sampleBooks[0];
  const main = document.getElementById('book-main');
  if(!main) return;
  document.getElementById('title').textContent = b.title;
  document.getElementById('book-info').innerHTML = `<p><em>${b.author}</em></p><p>${b.desc}</p><p>Price: $${b.price.toFixed(2)}</p>
    <button onclick="addToCart(${b.id})">Add to cart</button>`;
}

function handleCheckout(){
  const btn = document.getElementById('pay-btn');
  if(!btn) return;
  btn.addEventListener('click',()=>{
    // fake processing
    document.getElementById('order-result').innerHTML = '<p>Payment accepted (prototype). Order placed. Thank you!</p>';
    localStorage.removeItem('rb_cart');
    updateCartCount();
  });
}

function init(){
  updateCartCount();
  renderCatalog();
  renderCart();
  renderBookDetails();
  handleCheckout();
}

document.addEventListener('DOMContentLoaded', init);
