function calculateTotal() {

    let burgers = document.getElementById("burger").value;
    let fries = document.getElementById("fries").value;
    let result = document.getElementById("result");

    burgers = Number(burgers);
    fries = Number(fries);

    // Validation
    if (
        burgers === "" || fries === "" ||
        isNaN(burgers) || isNaN(fries) ||
        burgers < 0 || fries < 0
    ) {
        result.innerHTML = "❌ Please enter valid positive numbers!";
        result.className = "receipt-total text-danger";
        return;
    }

    let total = (burgers * 500) + (fries * 200);

    result.innerHTML = "Your total bill is Rs. " + total;
    result.className = "receipt-total text-success";
}