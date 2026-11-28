
// ==========================================
// FARMCONNECT - ADD PRODUCT
// COMPLETE UPDATED CODE
// ==========================================


// Get product form
const productForm = document.getElementById("productForm");


// ==========================================
// READ LOCAL STORAGE SAFELY
// ==========================================

function readProductData(key, fallback = {}) {

    try {

        const savedData = localStorage.getItem(key);

        return savedData
            ? JSON.parse(savedData)
            : fallback;

    } catch (error) {

        console.error("Storage error:", error);

        return fallback;

    }

}


// ==========================================
// WHEN FARMER SUBMITS THE FORM
// ==========================================

if (productForm) {

    productForm.addEventListener("submit", function(event) {

        event.preventDefault();


        // ==========================================
        // GET FARMER ACCOUNT
        // ==========================================

        const farmerAccount = readProductData(
            "farmConnectFarmerAccount",
            {}
        );


        // ==========================================
        // GET FARMER PROFILE
        // ==========================================

        const farmerProfile = readProductData(
            "farmerProfile",
            {}
        );


        // ==========================================
        // GET FARMER DETAILS
        // ==========================================

        const farmerName =
            farmerProfile.name ||
            farmerAccount.name ||
            "";

        const farmerEmail =
            farmerProfile.email ||
            farmerAccount.email ||
            "";


        // Use farmer email as unique farmer ID
        const farmerId =
            farmerEmail.trim().toLowerCase();


        // Check farmer login
        const farmerLoggedIn =
            localStorage.getItem(
                "farmConnectFarmerLoggedIn"
            );


        if (farmerLoggedIn !== "true") {

            alert("Please login as a farmer first.");

            return;

        }


        if (!farmerId) {

            alert(
                "Farmer information not found. Please login again."
            );

            return;

        }


        // ==========================================
        // GET PRODUCT FORM VALUES
        // ==========================================

        const productName =
            document.getElementById("productName").value.trim();

        const category =
            document.getElementById("category").value;

        const price =
            Number(document.getElementById("price").value);

        const unit =
            document.getElementById("unit").value;

        const quantity =
            Number(document.getElementById("quantity").value);

        const location =
            document.getElementById("location").value.trim();

        const description =
            document.getElementById("description").value.trim();

        const emoji =
            document.getElementById("emoji").value;


        // ==========================================
        // VALIDATE PRODUCT DETAILS
        // ==========================================

        if (
            !productName ||
            !category ||
            !unit ||
            !location ||
            !Number.isFinite(price) ||
            price < 0 ||
            !Number.isFinite(quantity) ||
            quantity < 0
        ) {

            alert("Please enter valid product details.");

            return;

        }


        // ==========================================
        // CREATE NEW PRODUCT
        // ==========================================

        const newProduct = {

            id: Date.now(),

            name: productName,

            category: category,

            price: price,

            unit: unit,

            quantity: quantity,

            location: location,

            description: description,

            emoji: emoji,

            dateAdded:
                new Date().toLocaleDateString(),


            // ======================================
            // FARMER INFORMATION
            // REQUIRED FOR CHECKOUT
            // ======================================

            farmerId: farmerId,

            farmerName: farmerName,

            farmerEmail: farmerEmail,

            farmer: {

                id: farmerId,

                farmerId: farmerId,

                name: farmerName,

                email: farmerEmail

            }

        };


        // ==========================================
        // GET EXISTING PRODUCTS
        // ==========================================

        let products = readProductData(
            "farmProducts",
            []
        );


        if (!Array.isArray(products)) {

            products = [];

        }


        // ==========================================
        // ADD NEW PRODUCT
        // ==========================================

        products.push(newProduct);


        // ==========================================
        // SAVE PRODUCTS
        // ==========================================

        try {

            localStorage.setItem(
                "farmProducts",
                JSON.stringify(products)
            );

        } catch (error) {

            console.error("Product saving error:", error);

            alert(
                "Unable to save product. Please try again."
            );

            return;

        }


        // ==========================================
        // SUCCESS MESSAGE
        // ==========================================

        alert(
            "Product added successfully! 🌾"
        );


        // ==========================================
        // REDIRECT TO MY PRODUCTS
        // ==========================================

        window.location.href = "products.html";


    });

}
