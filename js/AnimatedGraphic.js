// Animated Graphic class
class AnimatedGraphic extends GameObject {
    constructor() {
        super();
        this.animSpeed = 1;
    }

    load(params) {
        super.load(params);
        this.animSpeed = params.getAnimSpeed();
    }

    update() {
        this.currentFrame = Math.floor(Date.now() / (1000 / this.animSpeed)) % this.numFrames;
    }

    draw(ctx) {
        // Simple animated text/graphic
        ctx.save();
        ctx.fillStyle = `hsl(${Date.now() / 10 % 360}, 100%, 50%)`;
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('GAME OVER', this.position.x, this.position.y);
        ctx.restore();
    }
}

TheGameObjectFactory.registerType('AnimatedGraphic', () => new AnimatedGraphic());