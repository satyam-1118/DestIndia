const mockProducts = [
    {
      id: 1,
      title: "DENIM BUSTIER TOP",
      price: 999,
      originalPrice: 2699,
      discount: 63,
      rating: 4.75,
      ratingCount: 128,
      description: "A stylish denim bustier top perfect for any occasion. Made with premium quality denim fabric.",
      details: [
        "Material: 100% Cotton Denim",
        "Wash Care: Machine wash cold",
        "Fit Type: Regular fit",
        "Pattern: Solid",
        "Style: Casual"
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: [
        { name: "Dark Blue", code: "#1a237e" },
        { name: "Light Blue", code: "#1976d2" },
        { name: "Black", code: "#212121" }
      ],
      images: [
        "https://freakins.com/cdn/shop/files/DSC08030.jpg?v=1719254956&width=700",
        "https://freakins.com/cdn/shop/files/DSC08031.jpg?v=1719254956&width=700",
        "https://freakins.com/cdn/shop/files/DSC08032.jpg?v=1719254956&width=700"
      ]
    },
    {
      id: 2,
      title: "CASUAL OVERSIZED TEE",
      price: 799,
      originalPrice: 1599,
      discount: 50,
      rating: 4.6,
      ratingCount: 94,
      description: "A comfy oversized tee made from premium cotton for everyday casual wear.",
      details: [
        "Material: 100% Cotton",
        "Wash Care: Machine wash cold",
        "Fit Type: Oversized",
        "Pattern: Printed",
        "Style: Casual"
      ],
      sizes: ["S", "M", "L", "XL"],
      colors: [
        { name: "White", code: "#ffffff" },
        { name: "Black", code: "#000000" }
      ],
      images: [
        "https://example.com/images/oversized-tee1.jpg",
        "https://example.com/images/oversized-tee2.jpg",
        "https://example.com/images/oversized-tee3.jpg"
      ]
    },
    {
      id: 3,
      title: "RIPPED DENIM JEANS",
      price: 1499,
      originalPrice: 2999,
      discount: 50,
      rating: 4.8,
      ratingCount: 210,
      description: "Trendy ripped denim jeans made for a bold and stylish look.",
      details: [
        "Material: Denim",
        "Wash Care: Hand wash only",
        "Fit Type: Slim fit",
        "Pattern: Ripped",
        "Style: Streetwear"
      ],
      sizes: ["28", "30", "32", "34", "36"],
      colors: [
        { name: "Light Blue", code: "#87ceeb" },
        { name: "Dark Blue", code: "#1a237e" }
      ],
      images: [
        "https://example.com/images/ripped-jeans1.jpg",
        "https://example.com/images/ripped-jeans2.jpg",
        "https://example.com/images/ripped-jeans3.jpg"
      ]
    }
  ];
  
  export default mockProducts;
  