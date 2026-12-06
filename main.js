recipesGrid.innerHTML = '<p>Пока здесь нет рецептов.</p>';
    return;
  }

  filtered.forEach(recipe => {
    const inCart = cart.includes(recipe.id);
    const statusBadge = recipe.approved
      ? '<span class="badge approved">✅ Одобрено</span>'
      : '<span class="badge pending">⏳ Не одобрено</span>';

    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div>
        <div class="card-header">
          <h3>${recipe.title}</h3>
          ${statusBadge}
        </div>
        <div class="author">Автор: ${recipe.authorName}</div>
        <p><strong>Ингредиенты:</strong> ${recipe.ingredients}</p>
        <p><strong>Приготовление:</strong> ${recipe.steps}</p>
      </div>
      <button class="cart-btn ${inCart ? 'remove' : ''}" onclick="toggleCart(${recipe.id})">
        ${inCart ? '❌ Убрать из корзины' : '🛒 В корзину'}
      </button>
    `;
    recipesGrid.appendChild(card);
  });
}

// Отрисовка корзины
function renderCart() {
  const recipes = JSON.parse(localStorage.getItem('all_recipes')) || [];
  const cart = getCart();
  cartGrid.innerHTML = '';

  const cartRecipes = recipes.filter(r => cart.includes(r.id));

  if (cartRecipes.length === 0) {
    cartGrid.innerHTML = '<p>Ваша корзина пока пуста.</p>';
    return;
  }

  cartRecipes.forEach(recipe => {
    const statusBadge = recipe.approved
      ? '<span class="badge approved">✅ Одобрено</span>'
      : '<span class="badge pending">⏳ Не одобрено</span>';

    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div>
        <div class="card-header">
          <h3>${recipe.title}</h3>
          ${statusBadge}
        </div>
        <p><strong>Ингредиенты:</strong> ${recipe.ingredients}</p>
        <p><strong>Приготовление:</strong> ${recipe.steps}</p>
      </div>
      <button class="cart-btn remove" onclick="toggleCart(${recipe.id})">❌ Убрать из корзины</button>
    `;
    cartGrid.appendChild(card);
  });
}

// МАГИЯ РЕАЛЬНОГО ВРЕМЕНИ: слушаем изменения от модератора из другой вкладки
window.addEventListener('storage', (event) => {
  if (event.key === 'all_recipes') {
    renderRecipes();
    renderCart();
  }
});

// Первичная загрузка
updateCartCount();
renderRecipes();