function processInput(input) {
    if (typeof input === "string") {
        if (/^\d+$/.test(input)) {
            var numberValue = Number(input);
            console.log(Math.pow(numberValue, 2));
        }
        else {
            var letterCount = (input.match(/[a-zA-Z]/g) || []).length;
            console.log("".concat(letterCount, " k\u00FD t\u1EF1 ch\u1EEF c\u00E1i"));
        }
    }
    else if (typeof input === "number") {
        if (input < 2) {
            console.log("Không phải số nguyên tố");
            return;
        }
        for (var i = 2; i <= Math.sqrt(input); i++) {
            if (input % i === 0) {
                console.log("Không phải số nguyên tố");
                return;
            }
        }
        console.log("Là số nguyên tố");
    }
    else if (typeof input === "boolean") {
        if (input) {
            console.log("Giá trị là true - tiến hành xử lý");
        }
        else {
            console.log("Giá trị là false - dừng xử lý");
        }
    }
}
processInput("123");
processInput("abc123!");
processInput(7);
processInput(true);
processInput(false);
