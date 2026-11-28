function Product(name, price, category) {
        this.name = name;
        this.price = price;
        this.category = category;
    }

function registerProduct(event) {
    event.preventDefault(); // Prevent the default form submission

//get the values from the input fiels
let productName = document.getElementById("productName").value.trim();
let productPrice = document.getElementById("productPrice").value.trim();
let productCategory = document.getElementById("productCategory").value.trim();

// Validate the input fields
if(productName != "" && productPrice != "" && productCategory != ""){
  // use the values to create the object using the constructor
    let product = new Product(productName, productPrice, productCategory);

    // create the table tow and add it into the table body 
    let row = document.createElement("tr");
    row.innerHTML = `
        <td> ${product.name} </td>
        <td> $${product.price} </td>
        <td> ${product.category} </td>
        <td> <button class="btn btn-danger delete-btn">Delete</button>
        </td>
    `;
    let container = document.getElementById("container");
    container.appendChild(row);
} else {
    alert("All fields are required.");

}

// Delete Functionality
row.querySelector(".delete-btn").addEventListener("click", function() {
    let confirmation = confirm("Are you sure you want to delete this product?");
    if (confirmation) {
        row.remove();
    }
});

// clear the input fields
document.getElementById("productName").value = "";
document.getElementById("productPrice").value = "";
document.getElementById("productCategory").value = "";
}
