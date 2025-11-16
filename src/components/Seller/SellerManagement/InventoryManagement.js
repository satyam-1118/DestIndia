import React, { useState } from 'react';
import '../Management-styles/inventory-management.css'
import Navbar from './Navbar';
const InventoryManagement = () => {
  const [inventory, setInventory] = useState([
    {
      category: 'Clothing',
      subcategories: [
        {
          name: 'Women',
          products: [
            { id: 1, name: 'Kurtis & Kurtas', price: 999, discount: 0 },
            { id: 2, name: 'Suits', price: 899, discount: 10 },
            { id: 1, name: 'Sarees', price: 999, discount: 0 },
            { id: 2, name: 'Lehengas', price: 899, discount: 10 },
            { id: 1, name: 'Bottoms', price: 999, discount: 0 },
            { id: 2, name: 'Blouses & Fabrics', price: 899, discount: 10 },
            { id: 1, name: 'Dupattas', price: 999, discount: 0 },
            { id: 2, name: 'Ethnic dresses', price: 899, discount: 10 },
          ],
        },
        {
          name: 'Men',
          products: [
            { id: 3, name: 'T-shirts', price: 1999, discount: 5 },
            { id: 4, name: 'Polo T-shirts', price: 1499, discount: 0 },
            { id: 3, name: 'Shirts', price: 1999, discount: 5 },
            { id: 4, name: 'Formal Shirts', price: 1499, discount: 0 },{ id: 3, name: 'MacBook Pro', price: 1999, discount: 5 },
            { id: 4, name: 'Sweatshirts', price: 1499, discount: 0 },{ id: 3, name: 'MacBook Pro', price: 1999, discount: 5 },
            { id: 4, name: 'Jackets', price: 1499, discount: 0 },
            { id: 3, name: 'Suits', price: 1999, discount: 5 },
            { id: 4, name: 'Blazers', price: 1499, discount: 0 },
          ],
        },
      ],
    },
    {
      category: '',
      subcategories: [
        {
          name: 'Kids',
          products: [
            { id: 5, name: 'Tops', price: 29, discount: 0 },
            { id: 6, name: 'Jeans & Trousers', price: 59, discount: 15 },
            { id: 5, name: 'Dresses', price: 29, discount: 0 },
            { id: 6, name: 'Activewear', price: 59, discount: 15 },{ id: 5, name: 'T-Shirt', price: 29, discount: 0 },
            { id: 6, name: 'Jumpsuits & Dungarees', price: 59, discount: 15 },
          ],
        },
        {
          name: 'Home & Kitchen',
          products: [
            { id: 7, name: 'Pillows & Mattresses', price: 79, discount: 20 },
            { id: 8, name: 'Bedsheets', price: 49, discount: 0 },
            { id: 7, name: 'Bedding Sets', price: 79, discount: 20 },
            { id: 8, name: 'Bed Covers', price: 49, discount: 0 },
            { id: 7, name: 'Pillow Covers', price: 79, discount: 20 },
            { id: 8, name: 'Quilts & Rajais', price: 49, discount: 0 },
          ],
        },
{
          name: 'Beauty',
          products: [
            { id: 7, name: 'Eyes', price: 79, discount: 20 },
            { id: 8, name: 'Perfumes', price: 49, discount: 0 },
            { id: 7, name: 'Deodorants & Anti-Perspirants', price: 79, discount: 20 },
            { id: 8, name: 'All Makeup', price: 49, discount: 0 }, 
            { id: 7, name: 'Hair Styling & Care', price: 79, discount: 20 },
            { id: 8, name: 'All Mens Grooming', price: 49, discount: 0 },
            { id: 7, name: 'Shampoos & Conditioners', price: 79, discount: 20 },
            { id: 8, name: 'Beard & Moustache Care', price: 49, discount: 0 },
          ],
        

        },
        {
            name: 'Furniture',
            products: [
              { id: 7, name: 'Bed Room Furniture', price: 79, discount: 20 },
              { id: 8, name: 'Wardrobes', price: 49, discount: 0 },
              { id: 7, name: 'Sofa Beds', price: 79, discount: 20 },
              { id: 8, name: 'Coffee Tables', price: 49, discount: 0 },  
              { id: 7, name: 'Shoe Racks', price: 79, discount: 20 },
              { id: 8, name: 'Mattresses', price: 49, discount: 0 },  
              { id: 7, name: 'Dining Tables & Chairs', price: 79, discount: 20 },
              { id: 8, name: 'Kids Room Furniture', price: 49, discount: 0 },  
              { id: 7, name: 'DIY Furniture', price: 79, discount: 20 },
              { id: 8, name: 'Bean Bags', price: 49, discount: 0 },
            ],
          
  
          }

      ],
    },
  ]);

  const handlePriceChange = (categoryIndex, subcategoryIndex, productIndex, newPrice) => {
    const updatedInventory = [...inventory];
    updatedInventory[categoryIndex].subcategories[subcategoryIndex].products[productIndex].price = newPrice;
    setInventory(updatedInventory);
  };

  const handleDiscountChange = (categoryIndex, subcategoryIndex, productIndex, newDiscount) => {
    const updatedInventory = [...inventory];
    updatedInventory[categoryIndex].subcategories[subcategoryIndex].products[productIndex].discount = newDiscount;
    setInventory(updatedInventory);
  };

  return (
    <div>
        <Navbar/>
      <h1>Inventory Management</h1>
      {inventory.map((category, categoryIndex) => (
        <div key={categoryIndex}>
          <h2>{category.category}</h2>
          {category.subcategories.map((subcategory, subcategoryIndex) => (
            <div key={subcategoryIndex}>
              <h3>{subcategory.name}</h3>
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Discount</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {subcategory.products.map((product, productIndex) => (
                    <tr key={product.id}>
                      <td>{product.name}</td>
                      <td>
                        <input
                          type="number"
                          value={product.price}
                          onChange={(e) =>
                            handlePriceChange(categoryIndex, subcategoryIndex, productIndex, Number(e.target.value))
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={product.discount}
                          onChange={(e) =>
                            handleDiscountChange(categoryIndex, subcategoryIndex, productIndex, Number(e.target.value))
                          }
                        />
                      </td>
                      <td>
                        <button>Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default InventoryManagement;