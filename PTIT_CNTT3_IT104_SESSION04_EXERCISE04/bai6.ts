interface Category {
    id: string;
    name: string;
}

interface Product {
    id: string;
    name: string;
    price: number;
    category: Category;
    discount?: number; 
}
const listProduct: Product[] = [
    {
        id: "P001",
        name: "Áo thun nam",
        price: 200000,
        category: {
            id: "C01",
            name: "Thời trang"
        },
        discount: 10
    },
    {
        id: "P002",
        name: "Tai nghe Bluetooth",
        price: 1500000,
        category: {
            id: "C02",
            name: "Công nghệ"
        }
    },
    {
        id: "P003",
        name: "Giày thể thao",
        price: 800000,
        category: {
            id: "C01",
            name: "Thời trang"
        },
        discount: 20 
    }
];
function getFinalPrice(product: Product): number {
    if (product.discount) {
        return product.price - (product.price * product.discount / 100);
    }
    return product.price;
}
function printProductInfo(product: Product): void {
    const finalPrice = getFinalPrice(product);
    console.log(`Sản phẩm: ${product.name}`);
    console.log(`Mã: ${product.id}`);
    console.log(`Danh mục: ${product.category.name}`);
    console.log(`Giá gốc: ${product.price} VND`);
    if (product.discount) {
        console.log(`Giảm giá: ${product.discount}%`);
        console.log(`Giá sau giảm: ${finalPrice} VND`);
    } else {
        console.log(`Không có giảm giá.`);
    }
    console.log("--------------------------");
}
for (const product of listProduct) {
    printProductInfo(product);
}

