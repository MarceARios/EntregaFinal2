
  // 1. Product Catalog Data
    
      const products = [
 
  {
    id: 100,
    image: "Images/dulce_guayaba.jfif",
    name: "Dulce de Guayaba",
    category: "Food",
    availability: "Si",
    description: "Dulce de guayaba artesanal/Homemade guava sauce.",
    price: 1800,
    
  },
  
  {
    id: 204,
    name: "Equipo de terere 1 Lt",
    category: "Drinkware",
    availability: "Si",
    description: "Equipo para terere 1 litro de capacidad/Terere set, 1 liter capacity.",
    price: 200000,
    image: "Images/equipo_1litro.jfif"
  },

    {
    id: 205,
    name: "Equipo de terere 2 Lt",
    category: "Drinkware",
    availability: "Si",
    description: "Equipo para terere grande de capacidad/Terere set, large capacity.",
    price: 280000,
    image: "Images/equipo_grande.jfif"
  },

   {
    id: 120,
    name: "Dulce de mani",
    category: "Food",
    availability: "Si",
    description: "Ka'i ladrillo artesanal/Dulce de maní artesanal/Homemade peanut sauce.",
    price: 22000,
    image: "Images/dulce_mani.jfif"
  },

    {
    id: 871,
    name: "Camisa Mba'eichapa (talles varios)",
    category: "Clothing",
    availability: "Si",
    description: "Kamisa Mba-eichapa/Camisa Mba-eichapa/Shirt Mba-eichapa.",
    price: 220000,
    image: "Images/kamisa.jfif"
  },

  {
    id: 457,
    name: "Ñanduti",
    category: "Clothing",
    availability: "No",
    description: "Ñanduti/Tradicional artesania paraguaya/Traditional Paraguayan craftsmanship.",
    price: 220000,
    image: "Images/ñanduti-1024x683.jpg"
  },

     {
    id: 872,
    name: "Kuña Camisa Mba'eichapa (talles varios)",
    category: "Clothing",
    availability: "Si",
    description: "Kuña Kamisa Mba-eichapa/Camisa Mba-eichapa/Shirt Mba-eichapa..",
    price: 12300,
    image: "Images/kamisa2.jfif"
  },

  {
   id: 972,
    name: "Sombrero Piri",
    category: "Clothing",
    availability: "No",
    description: "Sombrero Piri/Tradicional artesania paraguaya/Traditional Paraguayan craftsmanship.",
    price: 42300,
    image: "Images/sombrero_piri.jfif"
  },

  {
   id: 975,
    name: "Hamaca",
    category: "",
    availability: "Si",
    description: "Hamaca/Tradicional artesania paraguaya/Traditional Paraguayan craftsmanship.",
    price: 400000,
    image: "Images/hamaca-image.jpg"
  }

    ];



      // 2. Safe Cart State Initialization (prevents crashes from corrupted localStorage)
    let cart = [];
    try {
      const savedCart = localStorage.getItem('simple_cart');
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) cart = parsed;
      }
    } catch (error) {
      console.warn("Storage unavailable or corrupted, starting fresh cart.");
      cart = [];
    }

    // 3. Save Cart Safely
    function saveCart() {
      try {
        localStorage.setItem('simple_cart', JSON.stringify(cart));
      } catch (error) {
        console.warn("Could not save to localStorage.");
      }
    }

    
    // 4. Render Available Products
    function renderProducts() {
      const productList = document.getElementById('product-list');
      if (!productList) return;

      productList.innerHTML = products.map(product => `
        <div class="product">
          <h3>${product.name}</h3>
          <div class="price">$${product.price.toFixed(2)}</div>
          <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      `).join('');
    }

       // 5. Add Item to Cart
    function addToCart(productId) {
      const product = products.find(p => p.id === productId);
      if (!product) return; // Guard against invalid IDs

      const existingItem = cart.find(item => item.id === productId);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({ ...product, quantity: 1 });
      }
      updateCart();
    }

       // 6. Change Quantity or Remove Item
    function changeQuantity(productId, delta) {
      const itemIndex = cart.findIndex(item => item.id === productId);
      if (itemIndex === -1) return;

      cart[itemIndex].quantity += delta;
      if (cart[itemIndex].quantity <= 0) {
        cart.splice(itemIndex, 1); // Remove if quantity hits 0
      }
      updateCart();
    }

    function removeItem(productId) {
      cart = cart.filter(item => item.id !== productId);
      updateCart();
    }

       // 7. Update UI and Totals
    function updateCart() {
      saveCart();
      const cartContainer = document.getElementById('cart-items');
      const totalElement = document.getElementById('cart-total');
      if (!cartContainer || !totalElement) return;

      if (cart.length === 0) {
        cartContainer.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        totalElement.textContent = '0.00';
        return;
      }

         let total = 0;
      cartContainer.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
          <div class="cart-item">
            <div>
              <strong>${item.name}</strong><br>
              <small>$${item.price.toFixed(2)} x ${item.quantity}</small>
            </div>
            <div>
              <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
              <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
              <button class="danger" onclick="removeItem(${item.id})">X</button>
            </div>
          </div>
        `;
      }).join('');

      totalElement.textContent = total.toFixed(2);
    }

    
    // 8. Clear Cart Button
    document.getElementById('clear-cart')?.addEventListener('click', () => {
      cart = [];
      updateCart();
    });

    // Initialize App
    renderProducts();
    updateCart();
