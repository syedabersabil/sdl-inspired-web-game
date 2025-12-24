// Singleton Texture Manager
class TextureManager {
    constructor() {
        if (TextureManager.instance) {
            return TextureManager.instance;
        }
        this.textures = new Map();
        TextureManager.instance = this;
    }

    static getInstance() {
        if (!TextureManager.instance) {
            TextureManager.instance = new TextureManager();
        }
        return TextureManager.instance;
    }

    // Create procedural textures
    createTexture(id, width, height, drawFunction) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        
        drawFunction(ctx, width, height);
        
        this.textures.set(id, canvas);
        return true;
    }

    getTexture(id) {
        return this.textures.get(id);
    }

    drawFrame(textureID, x, y, width, height, currentRow, currentFrame, ctx, flip = false) {
        const texture = this.getTexture(textureID);
        if (!texture) return;

        const frameWidth = texture.width / currentFrame;
        const srcX = (currentFrame - 1) * frameWidth;
        const srcY = (currentRow - 1) * (texture.height / currentRow);

        ctx.save();
        if (flip) {
            ctx.translate(x + width, y);
            ctx.scale(-1, 1);
            ctx.drawImage(texture, srcX, srcY, frameWidth, texture.height, 0, 0, width, height);
        } else {
            ctx.drawImage(texture, srcX, srcY, frameWidth, texture.height, x, y, width, height);
        }
        ctx.restore();
    }

    clearFromTextureMap(id) {
        this.textures.delete(id);
    }
}

const TheTextureManager = TextureManager.getInstance();