function handleUnionType(input) {
    if (typeof input === "string") {
        console.log("".concat(input, " co ").concat(input.length, " ky tu"));
    }
    else if (typeof input === "number") {
        if (input % 2 === 0) {
            console.log("".concat(input, " la so chan"));
        }
        else {
            console.log("".concat(input, " la so le"));
        }
    }
}
handleUnionType("Hello");
handleUnionType(42);
