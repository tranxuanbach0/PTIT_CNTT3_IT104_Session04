function handleUnionType(input: string | number): void {
    if (typeof input === "string") {
        console.log(`${input} co ${input.length} ky tu`);
    } else if (typeof input === "number") {
        if (input % 2 === 0) {
            console.log(`${input} la so chan`);
        } else {
            console.log(`${input} la so le`);
        }
        }
    }

    handleUnionType("Hello");
    handleUnionType(42);   