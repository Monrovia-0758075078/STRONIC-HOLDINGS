// CAROUSEL
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');
const totalSlides = slides.length;

function showSlide(index) {
    if (!slides.length) return;
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (dots[i]) dots[i].classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
            if (dots[i]) dots[i].classList.add('active');
        }
    });
    const carousel = document.querySelector('.carousel');
    if (carousel) carousel.style.transform = `translateX(-${index * (100 / totalSlides)}%)`;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

if (dots.length) {
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            currentSlide = parseInt(dot.getAttribute('data-slide'));
            showSlide(currentSlide);
        });
    });
}

if (totalSlides > 1) setInterval(nextSlide, 5000);




        // Add delete event listeners
        document.querySelectorAll('.delete-item').forEach(button => {
            button.addEventListener('click', (e) => {
                const index = parseInt(e.target.getAttribute('data-index'));
                cart.splice(index, 1);
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartCount();
                updateCartDisplay();
            });
        });
    

// Only set selectedProduct when clicking the image link
document.querySelectorAll('.product-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const item = link.closest('.product-item');
        const product = {
            id: item.getAttribute('data-id'),
            name: item.getAttribute('data-name'),
            price: parseFloat(item.getAttribute('data-price')) || 0,
            image: item.getAttribute('data-image')
        };
        localStorage.setItem('selectedProduct', JSON.stringify(product));
    });
});


// Cart Modal
const cartModal = document.getElementById('cart-modal');
const cartIcon = document.getElementById('cart-icon');
const closeModal = document.querySelector('.close');
const continueShopping = document.getElementById('continue-shopping');

if (cartIcon && cartModal && closeModal && continueShopping) {
    cartIcon.addEventListener('click', () => {
        cartModal.style.display = 'block';
        updateCartDisplay();
    });

    closeModal.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    continueShopping.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });
} const modal = document.getElementById('modal');
if (modal) {
  // your modal logic here
} else {
  console.warn('Modal element not found');
}




document.addEventListener('DOMContentLoaded', () => {
  const products = [
    {
      id: "p001",
      name: "Hoffmans Electric Pressure Cooker",
      price: 200000,
      oldPrice: 250000,
      image: "IMAGES/4-2024-05-14T122929.742-1024x1024.jpg",
      
    },
    {
      id: "p002",
      name: "Silver Crest Elkectric Pressure Cooker",
      price: 200000,
      oldPrice: 250000,
      image: "IMAGES/5-2024-05-14T122932.365-1024x1024.jpg"
    },
    {
      id: "p003",
      name: "8L Electric Pressure Cooker",
      price: 300000,
      oldPrice: 350000,
      image: "IMAGES/IMG_20250922_121825.jpg"
    },
    {id: "p004",
      name: "6.5L Electric Pressure cooker",
      price: 200000,
      oldPrice: 250000,
      image: "IMAGES/IMG_20250922_121910.jpg"
    },
    {
      id: "p005",
      name: "6L Electric Pressure Cooker",
      price: 180000,
      oldPrice: 200000,
      image: "IMAGES/p1.jpg"
    },
    {
      id: "p006",
      name: "Hoffmans Electric Pressure Cooker",
      price: 300000,
      oldPrice: 250000,
      image: "IMAGES/p2.jpg"
    },
    {
      id: "p007",
      name: "Silver Crest Elkectric Pressure Cooker",
      price: 200000,
      oldPrice: 180000,
      image: "IMAGES/ai-generated-8854274_1280.jpg"
    },
    {
      id: "p008",
      name: "Testosterone Booster Pressure Cooker",
      price: 200000,
      oldPrice: 180000,
      image: "IMAGES/pots-163888_1280.jpg"
    },




    {
      id: "p009",
      name: "Hoffmans Electric Pressure Cooker",
      price: 200000,
      oldPrice: 250000,
      image: "IMAGES/4-2024-05-14T122929.742-1024x1024.jpg"
    },
    {
      id: "p0010",
      name: "Silver Crest Elkectric Pressure Cooker",
      price: 200000,
      oldPrice: 250000,
      image: "IMAGES/5-2024-05-14T122932.365-1024x1024.jpg"
    },
    {
      id: "p0011",
      name: "8L Electric Pressure Cooker",
      price: 300000,
      oldPrice: 350000,
      image: "IMAGES/IMG_20250922_121825.jpg"
    },
    {id: "p0012",
      name: "6.5L Electric Pressure cooker",
      price: 200000,
      oldPrice: 250000,
      image: "IMAGES/IMG_20250922_121910.jpg"
    },
    {
      id: "p0013",
      name: "6L Electric Pressure Cooker",
      price: 180000,
      oldPrice: 200000,
      image: "IMAGES/p1.jpg"
    },
    {
      id: "p0014",
      name: "Hoffmans Electric Pressure Cooker",
      price: 300000,
      oldPrice: 250000,
      image: "IMAGES/p2.jpg"
    },
    {
      id: "p0015",
      name: "Silver Crest Elkectric Pressure Cooker",
      price: 200000,
      oldPrice: 180000,
      image: "IMAGES/ai-generated-8854274_1280.jpg"
    },
    {
      id: "p0016",
      name: "Testosterone Booster Pressure Cooker",
      price: 200000,
      oldPrice: 180000,
      image: "IMAGES/pots-163888_1280.jpg"
      
    },
    {
  id: 'p0017',
  name: 'Silver Crest Cooker',
  price: 200000,
  image: 'img1.jpg',
  category: 'cooker',
  brand: 'silver crest',
  rating: 4.5
}

  ];




  const container = document.querySelector('.product-grid');
  if (!container) {
    console.warn("No .product-grid container found");
    return;
  }
localStorage.setItem('products', JSON.stringify(products));

  container.innerHTML = '';

  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
  <a href="product-detail.html?id=${product.id}" style="text-decoration:none; color:inherit;">
    <img src="${product.image}" alt="${product.name}">
    <h4>${product.name}</h4>
    <div class="price-row">
      <div>
        <div class="price">UGX${product.price.toFixed(2)}</div>
        <div class="old">UGX${typeof product.oldPrice === 'number' ? product.oldPrice.toFixed(2) : 'N/A'}</div>

      </div>
    </div>
  </a>
`;
    container.appendChild(card);
  });
});


function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCount = document.getElementById('cart-count');
  if (cartCount) cartCount.textContent = count;
}

document.addEventListener('DOMContentLoaded', updateCartCount);
document.addEventListener('DOMContentLoaded', () => {
  const cartIcon = document.getElementById('cart-icon');
  const miniCart = document.getElementById('miniCartPreview');

  if (cartIcon && miniCart) {
    cartIcon.addEventListener('mouseenter', () => {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      if (cart.length === 0) {
        miniCart.innerHTML = '<p>No items in cart</p>';
      } else {
        miniCart.innerHTML = cart.map(item => `
          <div>${item.name} x${item.quantity} - UGX ${(item.price * item.quantity).toLocaleString()}</div>
        `).join('');
      }
      miniCart.style.display = 'block';
    });

    cartIcon.addEventListener('mouseleave', () => {
      miniCart.style.display = 'none';
    });
  };''
});
const products = JSON.parse(localStorage.getItem('products')) || [];

const deals = products.filter(p => p.category?.toLowerCase() === 'deal');

if (deals.length === 0) {
 
}
document.addEventListener('DOMContentLoaded', () => {
  const products = JSON.parse(localStorage.getItem('products')) || [];
  const grid = document.getElementById('product-grid');
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');

  function renderProducts(list) {
  const grid = document.getElementById('product-grid');
  if (!grid) {
    console.warn('⚠️ product-grid element not found');
    return;
  }

  grid.innerHTML = '';
  // continue rendering...
}
 {
    grid.innerHTML = '';
    if (list.length === 0) {
      grid.innerHTML = '<p>No products found.</p>';
      return;
    }

    list.forEach(p => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <a href="product-detail.html?id=${p.id}">
          <img src="${p.image}" alt="${p.name}" />
          <h4>${p.name}</h4>
          <p>UGX ${p.price.toLocaleString()}</p>
        </a>
      `;
      grid.appendChild(card);
    });
  }

  // Initial render
  renderProducts(products);

  // Search on button click
  searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(query)
    );
    renderProducts(filtered);
  });

  // Optional: Live search as you type
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(query)
    );
    renderProducts(filtered);
  });
});
const data = JSON.parse(localStorage.getItem('products')) || [];
searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  renderProducts(filtered);
});
const product = products.find(p => p.id === id);
if (!product) {
  window.location.href = '404.html';
}
const track = document.querySelector('.carousel-track');
let scrollAmount = 0;
const cardWidth = 270; // adjust based on your card size

function autoSlide() {
  scrollAmount += cardWidth;
  if (scrollAmount >= track.scrollWidth - track.clientWidth) {
    scrollAmount = 0; // reset to start
  }
  track.scrollTo({ left: scrollAmount, behavior: 'smooth' });
}

setInterval(autoSlide, 4000); // slides every 4 seconds
function addToCart(productName, price) {
  alert(`${productName} added to cart at UGX ${price}`);
  // You can later connect this to your cart logic
}

