// LoaderParams - holds initialization parameters for game objects
class LoaderParams {
    constructor(x, y, width, height, textureID, numFrames = 1, callbackID = null, animSpeed = 1) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.textureID = textureID;
        this.numFrames = numFrames;
        this.callbackID = callbackID;
        this.animSpeed = animSpeed;
    }

    getX() { return this.x; }
    getY() { return this.y; }
    getWidth() { return this.width; }
    getHeight() { return this.height; }
    getTextureID() { return this.textureID; }
    getNumFrames() { return this.numFrames; }
    getCallbackID() { return this.callbackID; }
    getAnimSpeed() { return this.animSpeed; }
}