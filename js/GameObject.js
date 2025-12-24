// Abstract base class for all game objects
class GameObject {
    constructor() {
        this.position = new Vector2D();
        this.velocity = new Vector2D();
        this.acceleration = new Vector2D();
        this.width = 0;
        this.height = 0;
        this.textureID = '';
        this.currentFrame = 0;
        this.currentRow = 0;
        this.numFrames = 1;
        this.isDead = false;
    }

    // Abstract methods - must be implemented by derived classes
    load(params) {
        this.position.set(params.getX(), params.getY());
        this.width = params.getWidth();
        this.height = params.getHeight();
        this.textureID = params.getTextureID();
        this.numFrames = params.getNumFrames();
    }

    draw(ctx) {
        // To be overridden
    }

    update() {
        // Basic physics update
        this.velocity = this.velocity.add(this.acceleration);
        this.position = this.position.add(this.velocity);
    }

    clean() {
        // Cleanup resources
    }

    // Collision detection helper
    getRect() {
        return {
            x: this.position.x,
            y: this.position.y,
            width: this.width,
            height: this.height
        };
    }
}