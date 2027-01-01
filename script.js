let products = {
    Kurti: {
        name: "Kurti",
        price: 200,
        description: "Beautiful cotton kurti for women.",
        category: "Fashion",
        availability: "Available"
    },

    Saree: {
        name: "Saree",
        price: 800,
        description: "Traditional and stylish saree.",
        category: "Fashion",
        availability: "Available"
    },

    Jeans: {
        name: "Jeans",
        price: 700,
        description: "Comfortable denim jeans.",
        category: "Fashion",
        availability: "Available"
    },

    Handbag: {
        name: "Handbag",
        price: 500,
        description: "Stylish handbag for daily use.",
        category: "Accessories",
        availability: "Available"
    },

    Shoes: {
        name: "Shoes",
        price: 900,
        description: "Comfortable casual shoes.",
        category: "Footwear",
        availability: "Available"
    },

    Watch: {
        name: "Watch",
        price: 1000,
        description: "Beautiful wrist watch.",
        category: "Accessories",
        availability: "Available"
    }
};

function showProduct(productName) {

    let product = products[productName];

    let information = `
        <h3>${product.name}</h3>

        <p>Price: ₹${product.price}</p>

        <p>Description: ${product.description}</p>

        <p>Category: ${product.category}</p>

        <p>Status: ${product.availability}</p>

        <button onclick="addProduct('${product.name}',
        ${product.price}, 'q1')">
        Add to Cart
        </button>
    `;

    document.getElementById("details").innerHTML =
        information;
}