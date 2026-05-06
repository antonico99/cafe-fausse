const menuData = {
  Starters: [
    { name: 'Bruschetta', desc: 'Fresh tomatoes, basil, olive oil, and toasted baguette slices', price: '$8.50' },
    { name: 'Caesar Salad', desc: 'Crisp romaine with homemade Caesar dressing', price: '$9.00' },
  ],
  'Main Courses': [
    { name: 'Grilled Salmon', desc: 'Served with lemon butter sauce and seasonal vegetables', price: '$22.00' },
    { name: 'Ribeye Steak', desc: '12 oz prime cut with garlic mashed potatoes', price: '$28.00', image: '/images/gallery-ribeye-steak.webp' },
    { name: 'Vegetable Risotto', desc: 'Creamy Arborio rice with wild mushrooms', price: '$18.00' },
  ],
  Desserts: [
    { name: 'Tiramisu', desc: 'Classic Italian dessert with mascarpone', price: '$7.50' },
    { name: 'Cheesecake', desc: 'Creamy cheesecake with berry compote', price: '$7.00' },
  ],
  Beverages: [
    { name: 'Red Wine (Glass)', desc: 'A selection of Italian reds', price: '$10.00' },
    { name: 'White Wine (Glass)', desc: 'Crisp and refreshing', price: '$9.00' },
    { name: 'Craft Beer', desc: 'Local artisan brews', price: '$6.00' },
    { name: 'Espresso', desc: 'Strong and aromatic', price: '$3.00' },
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