function calculateOrderTotal(order) {
    return order.items.reduce(function (total, item) {
        return total + item.product.price * item.quantity;
    }, 0);
}
function printOrder(order) {
    console.log("\u0110\u01A1n h\u00E0ng: #".concat(order.orderId));
    console.log("Kh\u00E1ch h\u00E0ng: ".concat(order.customerName));
    console.log("S\u1EA3n ph\u1EA9m:");
    order.items.forEach(function (item) {
        var _a = item.product, name = _a.name, price = _a.price;
        var quantity = item.quantity;
        var total = price * quantity;
        console.log("- ".concat(name, " x ").concat(quantity, " => ").concat(total.toLocaleString(), " VND"));
    });
    var totalAmount = calculateOrderTotal(order);
    console.log("T\u1ED5ng c\u1ED9ng: ".concat(totalAmount.toLocaleString(), " VND"));
    if (order.note) {
        console.log("Ghi ch\u00FA: ".concat(order.note));
    }
}
var shirt = { id: "P001", name: "Áo sơ mi", price: 250000 };
var pants = { id: "P002", name: "Quần tây", price: 400000 };
var myOrder = {
    orderId: "ORD001",
    customerName: "Nguyễn Văn A",
    items: [
        { product: shirt, quantity: 2 },
        { product: pants, quantity: 1 },
    ],
    note: "Giao sau 18h"
};
printOrder(myOrder);
