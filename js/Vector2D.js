// Vector2D class for position, velocity, and acceleration
class Vector2D {
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }

    // Addition
    add(v) {
        return new Vector2D(this.x + v.x, this.y + v.y);
    }

    // Subtraction
    subtract(v) {
        return new Vector2D(this.x - v.x, this.y - v.y);
    }

    // Multiply by scalar
    multiply(scalar) {
        return new Vector2D(this.x * scalar, this.y * scalar);
    }

    // Divide by scalar
    divide(scalar) {
        if (scalar !== 0) {
            return new Vector2D(this.x / scalar, this.y / scalar);
        }
        return new Vector2D(0, 0);
    }

    // Get length/magnitude
    length() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }

    // Normalize (make length = 1)
    normalize() {
        const len = this.length();
        if (len > 0) {
            return this.divide(len);
        }
        return new Vector2D(0, 0);
    }

    // Set values
    set(x, y) {
        this.x = x;
        this.y = y;
    }

    // Clone
    clone() {
        return new Vector2D(this.x, this.y);
    }
}