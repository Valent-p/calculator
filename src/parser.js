class Parser {
    constructor(tokens) {
        this.tokens = tokens
        this.tokens.push({type: "eof", value: "eof"})
        this.index = 0
    }

    eval() {
        return this.parseAdd()
    }

    peek() {
        return this.tokens[this.index]
    }

    eat(type) {
        let current = this.tokens[this.index]
        if (type == current.type) {
            this.index++
            return current
        }
        // Fallback to prevent crash if syntax is weird
        console.error(`Error: Expecting ${type}; Found ${current.type}`)
        return { value: 0 } 
    }

    // 1. Lowest Priority: Addition & Subtraction
    parseAdd() {
        // Get the left side by checking for higher priority math first
        let left = this.parseMul() 

        while (this.peek().value === "+" || this.peek().value === "-") {
            let op = this.eat("op")
            
            let right = this.parseMul()

            if (op.value == "+") {
                left += right
            } else {
                left -= right
            }
        }

        return left
    }

    // 2. Medium Priority: Multiplication & Division
    parseMul() {
        // Call the next level down (Atomic numbers)
        let left = this.parsePrimary() 

        while (this.peek().value === "*" || this.peek().value === "÷" || this.peek().value === "/") {
            let op = this.eat("op")
            
            // Same here, get the next number via parsePrimary
            let right = this.parsePrimary()

            if (op.value == "*") {
                left *= right
            } else {
                left /= right
            }
        }

        return left
    }

    // 3. Highest Priority: Just the numbers (Atomic values)
    parsePrimary() {
        const token = this.eat("num")
        return parseFloat(token.value)
    }
}

export default Parser