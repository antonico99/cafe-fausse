const menuData = {
  Starters: [
    { name: 'Bruschetta', desc: 'Fresh tomatoes, basil, olive oil, and toasted baguette slices', price: 'CHF 14.00', image: '/images/menu-bruschetta.webp' },
    { name: 'Caesar Salad', desc: 'Crisp romaine with homemade Caesar dressing and shaved parmesan', price: 'CHF 16.00', image: '/images/menu-caesar-salad.webp' },
    { name: 'Beef Carpaccio', desc: 'Thinly sliced prime beef with truffle oil, capers, and rocket', price: 'CHF 22.00', image: '/images/menu-carpaccio.webp' },
    { name: 'Burrata', desc: 'Fresh burrata with heirloom tomatoes, basil oil, and sea salt', price: 'CHF 19.00', image: '/images/menu-burrata.webp' },
  ],
  'Main Courses': [
    { name: 'Grilled Salmon', desc: 'Atlantic salmon with lemon butter sauce and seasonal Swiss vegetables', price: 'CHF 38.00', image: '/images/menu-grilled-salmon.webp' },
    { name: 'Ribeye Steak', desc: '250g prime cut with garlic mashed potatoes and red wine jus', price: 'CHF 52.00', image: '/images/gallery-ribeye-steak.webp' },
    { name: 'Vegetable Risotto', desc: 'Creamy Arborio rice with wild mushrooms and aged parmesan', price: 'CHF 32.00', image: '/images/menu-risotto.webp' },
    { name: 'Pan-Seared Duck Breast', desc: 'With cherry reduction, celeriac purée, and seasonal greens', price: 'CHF 46.00', image: '/images/menu-duck.webp'},
    { name: 'Black Truffle Pasta', desc: 'Fresh tagliatelle with black truffle, butter, and parmesan', price: 'CHF 42.00', image: '/images/menu-truffle-pasta.webp' },
  ],
  Desserts: [
    { name: 'Tiramisu', desc: 'Classic Italian dessert with mascarpone and espresso-soaked ladyfingers', price: 'CHF 14.00', image: '/images/menu-tiramisu.webp' },
    { name: 'Cheesecake', desc: 'Creamy cheesecake with Swiss berry compote', price: 'CHF 13.00', image: '/images/menu-cheesecake.webp' },
    { name: 'Chocolate Fondant', desc: 'Warm dark chocolate fondant with vanilla gelato', price: 'CHF 15.00', image: '/images/menu-chocolate-fondant.webp' },
    { name: 'Panna Cotta', desc: 'Vanilla panna cotta with seasonal fruit coulis', price: 'CHF 12.00', image: '/images/menu-panna-cotta.webp' },
  ],
  Beverages: [
    { name: 'Red Wine (Glass)', desc: 'Curated selection of Italian and Swiss reds', price: 'CHF 16.00'},
    { name: 'White Wine (Glass)', desc: 'Crisp Swiss Chasselas or Italian Pinot Grigio', price: 'CHF 15.00' },
    { name: 'Champagne (Glass)', desc: 'Premium Champagne to celebrate any occasion', price: 'CHF 22.00' },
    { name: 'Craft Beer', desc: 'Local Zürich artisan brews', price: 'CHF 9.00' },
    { name: 'Espresso', desc: 'Strong and aromatic Italian roast', price: 'CHF 5.00' },
    { name: 'Still / Sparkling Water', desc: 'Swiss mountain spring water', price: 'CHF 6.00' },
  ],
}

function Menu() {
  return (
    <main className="page-content">
      <div className="page-header">
        <h1>Our Menu</h1>
        <p>Crafted with locally sourced ingredients and Italian inspiration</p>
      </div>
      {Object.entries(menuData).map(([category, items]) => (
        <section key={category} className="menu-category">
          <h2>{category}</h2>
          <div className="menu-grid">
            {items.map(item => (
              <div key={item.name} className="menu-card">
                {item.image && <img src={item.image} alt={item.name} className="menu-img" />}
                <div className="menu-card-body">
                  <div className="menu-card-header">
                    <h3>{item.name}</h3>
                    <span className="price">{item.price}</span>
                  </div>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}

export default Menu