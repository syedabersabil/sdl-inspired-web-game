// Singleton Factory for creating game objects
class GameObjectFactory {
    constructor() {
        if (GameObjectFactory.instance) {
            return GameObjectFactory.instance;
        }
        this.creators = new Map();
        GameObjectFactory.instance = this;
    }

    static getInstance() {
        if (!GameObjectFactory.instance) {
            GameObjectFactory.instance = new GameObjectFactory();
        }
        return GameObjectFactory.instance;
    }

    // Register object type with factory
    registerType(typeID, createFunction) {
        if (this.creators.has(typeID)) {
            console.warn(`Type ${typeID} already registered`);
            return false;
        }
        this.creators.set(typeID, createFunction);
        return true;
    }

    // Create object by type
    create(typeID) {
        const creator = this.creators.get(typeID);
        if (creator) {
            return creator();
        }
        console.error(`Could not find type: ${typeID}`);
        return null;
    }
}

// Global factory instance
const TheGameObjectFactory = GameObjectFactory.getInstance();