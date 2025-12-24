# 🎮 SDL-Inspired Space Shooter Game

A professional HTML5 game built using **Object-Oriented Programming** concepts from the **SDL Game Development** book by Shaun Mitchell.

## 📚 Book Concepts Implemented

This game demonstrates the following patterns and concepts from the SDL Game Development book:

### 🏗️ Architecture Patterns

1. **Object-Oriented Design**
   - Abstract base classes (`GameObject`, `GameState`)
   - Inheritance hierarchy for game objects
   - Polymorphism for unified object handling

2. **Design Patterns**
   - **Singleton Pattern**: `Game`, `InputHandler`, `TextureManager`, `GameObjectFactory`
   - **Factory Pattern**: `GameObjectFactory` for object creation
   - **State Pattern**: Finite State Machine for game states

3. **Game Loop Architecture**
   - Fixed timestep game loop
   - Separated update and render cycles
   - Frame rate independence

4. **Finite State Machine (FSM)**
   - `MenuState` - Main menu
   - `PlayState` - Gameplay
   - `PauseState` - Pause menu
   - `GameOverState` - Game over screen
   - State transitions: `changeState()`, `pushState()`, `popState()`

5. **Component Systems**
   - `Vector2D` - 2D vector math (position, velocity, acceleration)
   - `LoaderParams` - Data-driven object initialization
   - `CollisionManager` - AABB collision detection
   - `InputHandler` - Centralized input management

## 🎯 Game Features

### Gameplay
- **Space shooter** with player-controlled spaceship
- **Enemy waves** with increasing difficulty
- **Shooting mechanics** for both player and enemies
- **Collision detection** system
- **Lives system** with invincibility frames
- **Score tracking** and level progression
- **Pause functionality** (ESC key)

### Technical Features
- **Object Factory** for dynamic object creation
- **Game State Machine** for menu/play/pause/gameover
- **Vector mathematics** for physics simulation
- **Inheritance-based** object hierarchy
- **Event system** for decoupled communication
- **Debug panel** showing FPS and current state

## 🎮 Controls

- **Arrow Keys**: Move spaceship
- **Space**: Shoot
- **ESC**: Pause game
- **Mouse**: Navigate menus

## 🗂️ Project Structure

```
sdl-inspired-web-game/
├── index.html              # Main HTML file
├── style.css               # Styling
├── js/
│   ├── Vector2D.js         # 2D vector math class
│   ├── LoaderParams.js     # Object initialization params
│   ├── GameObject.js       # Abstract base class
│   ├── GameObjectFactory.js # Factory pattern implementation
│   ├── InputHandler.js     # Singleton input manager
│   ├── TextureManager.js   # Singleton texture manager
│   ├── CollisionManager.js # Collision detection
│   │
│   ├── Player.js           # Player object
│   ├── Enemy.js            # Enemy object
│   ├── Bullet.js           # Bullet object
│   ├── MenuButton.js       # Interactive button
│   ├── AnimatedGraphic.js  # Animated graphics
│   │
│   ├── GameState.js        # Abstract state class
│   ├── MenuState.js        # Main menu state
│   ├── PlayState.js        # Gameplay state
│   ├── PauseState.js       # Pause state
│   ├── GameOverState.js    # Game over state
│   ├── GameStateMachine.js # FSM implementation
│   │
│   ├── Game.js             # Main game singleton
│   └── main.js             # Entry point & game loop
└── README.md
```

## 🔧 Class Hierarchy

```
GameObject (Abstract Base Class)
├── Player
├── Enemy
├── Bullet
├── MenuButton
└── AnimatedGraphic

GameState (Abstract Base Class)
├── MenuState
├── PlayState
├── PauseState
└── GameOverState
```

## 📖 SDL Book Concepts Mapping

| Book Concept | Implementation |
|--------------|----------------|
| Chapter 3: Game Objects | `GameObject` base class with inheritance |
| Chapter 4: Movement & Input | `Vector2D`, `InputHandler` |
| Chapter 5: Game States | `GameStateMachine`, `GameState` classes |
| Chapter 6: Data-driven Design | `LoaderParams`, `GameObjectFactory` |
| Polymorphism | Objects accessed through base class pointers |
| Singleton Pattern | `Game`, `InputHandler`, `TextureManager` |
| Factory Pattern | `GameObjectFactory` with registration |
| Collision Detection | `CollisionManager` with AABB |

## 🚀 How to Run

### Option 1: Local Development
```bash
git clone https://github.com/syedabersabil/sdl-inspired-web-game.git
cd sdl-inspired-web-game
# Open index.html in your browser
```

### Option 2: GitHub Pages
1. Go to [Repository Settings](https://github.com/syedabersabil/sdl-inspired-web-game/settings/pages)
2. Under "Source", select **main** branch
3. Click **Save**
4. Visit: `https://syedabersabil.github.io/sdl-inspired-web-game/`

## 💡 Learning Concepts

### 1. Abstract Base Classes
```javascript
class GameObject {
    draw(ctx) { /* Abstract */ }
    update() { /* Abstract */ }
}

class Player extends GameObject {
    draw(ctx) { /* Implementation */ }
}
```

### 2. Factory Pattern
```javascript
TheGameObjectFactory.registerType('Player', () => new Player());
const player = TheGameObjectFactory.create('Player');
```

### 3. State Machine
```javascript
stateMachine.changeState(new PlayState());  // Replace state
stateMachine.pushState(new PauseState());   // Add on top
stateMachine.popState();                     // Remove current
```

### 4. Vector Mathematics
```javascript
velocity = velocity.add(acceleration);
position = position.add(velocity);
```

## 🎓 Educational Value

This project demonstrates:
- ✅ **OOP principles**: Inheritance, polymorphism, encapsulation
- ✅ **Design patterns**: Singleton, Factory, State
- ✅ **Game architecture**: FSM, game loop, component systems
- ✅ **Clean code**: Separation of concerns, modularity
- ✅ **Physics simulation**: Vector math, collision detection

## 🔮 Possible Enhancements

- [ ] Power-ups system
- [ ] Multiple enemy types
- [ ] Boss battles
- [ ] Sound effects and music
- [ ] Particle effects
- [ ] High score persistence (localStorage)
- [ ] Mobile touch controls
- [ ] Weapon upgrades
- [ ] Background scrolling

## 📚 Reference

Based on concepts from:
- **Book**: SDL Game Development by Shaun Mitchell
- **Publisher**: Packt Publishing
- **Topics**: C++ game development, SDL library, OOP patterns

## 👨‍💻 Author

Created by [syedabersabil](https://github.com/syedabersabil)

Implements professional game development patterns in HTML5/JavaScript.

---

### 🎮 Ready to Play? Launch the Game!

**Learn by doing** - Explore the code to understand how professional games are architected!