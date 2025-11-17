# Lesen Lernen - Reading Learning App 📚

A fun and interactive reading learning application for German first-class children, based on the "Einsteins Schwester" first-class books.

## Features 🌟

- **Interactive Reading Practice**: Children practice reading simple German sentences with prepositions (im/am)
- **Visual Learning**: Each question includes an emoji to help children understand context
- **Immediate Feedback**:
  - ✅ Correct answers trigger a beautiful confetti celebration animation
  - ❌ Wrong answers show a collapse animation for visual feedback
- **Progress Tracking**: Visual progress bar and score display
- **Child-Friendly Design**: Colorful, engaging UI with large buttons and friendly fonts
- **10 Different Questions**: Varied sentences to practice "im" (in dem) vs "am" (an dem)

## Quick Start 🚀

### Running Locally

Simply open `index.html` in a web browser:

```bash
# Navigate to the add-on directory
cd lesenlernen

# Using Python's built-in server
python3 -m http.server 8080

# Then open http://localhost:8080 in your browser
```

### Using Docker 🐳

Build and run the Docker container:

```bash
# Navigate to the add-on directory
cd lesenlernen

# Build the image
docker build -t lesenlernen .

# Run the container
docker run -d -p 8099:80 lesenlernen

# Access the app at http://localhost:8099
```

### Home Assistant Add-on Installation 🏠

1. **Add this repository to your Home Assistant**:
   - Navigate to: **Settings** → **Add-ons** → **Add-on Store** → **⋮** (three dots menu) → **Repositories**
   - Add: `https://github.com/schmacka/lesenlernen`
   - Click **"Add"**

2. **Install the add-on**:
   - Refresh the Add-on Store
   - Find **"Lesen Lernen - Reading Learning"** in the list
   - Click on it and then click **"Install"**

3. **Start the add-on**:
   - Click **"Start"**
   - Optionally enable **"Start on boot"** and **"Watchdog"**

4. **Access the app**:
   - Click **"Open Web UI"** button
   - Or navigate to `http://[your-homeassistant]:8099`

## How It Works 🎮

1. Children see an emoji (like 🌳 for tree)
2. Two sentence options are presented:
   - "Oma ist im 🌳" (Oma is in the tree)
   - "Oma ist am 🌳" (Oma is at the tree)
3. Child selects the correct sentence
4. **Correct answer**: Confetti celebration! 🎉
5. **Wrong answer**: Page collapses with animation
6. Progress through 10 different questions
7. Final score and option to play again

## Educational Value 📖

This app helps children learn:
- The difference between "im" (in dem - inside/in) and "am" (an dem - at/by)
- Reading comprehension
- Context clues from emojis
- Building confidence through immediate feedback

## Technical Stack 💻

- **HTML5**: Structure
- **CSS3**: Styling with animations
- **JavaScript**: Interactive logic and confetti animation
- **Docker**: Containerization
- **Nginx**: Web server for deployment

## File Structure 📁

```
lesenlernen/                    # Repository root
├── lesenlernen/                # Home Assistant add-on directory
│   ├── index.html              # Main HTML structure
│   ├── style.css               # Styling and animations
│   ├── app.js                  # Main application logic
│   ├── confetti.js             # Confetti animation system
│   ├── Dockerfile              # Docker configuration
│   ├── config.json             # Add-on configuration
│   ├── .dockerignore           # Docker ignore file
│   └── README.md               # Add-on documentation
├── repository.json             # Home Assistant repository config
├── README.md                   # Main documentation (this file)
├── DEPLOYMENT.md               # Deployment guide
└── USAGE.md                    # Usage instructions
```

## Customization 🎨

You can easily add more questions by editing the `questions` array in `app.js`:

```javascript
{
    image: '🌳',
    correctAnswer: 'Oma ist im 🌳',
    wrongAnswer: 'Oma ist am 🌳',
    explanation: 'im = in dem (inside)'
}
```

## Browser Compatibility 🌐

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## License 📄

Open source - feel free to use and modify for educational purposes!

## Contributing 🤝

Contributions are welcome! Feel free to:
- Add more questions
- Improve animations
- Enhance the UI
- Add sound effects
- Translate to other languages

## Credits 👏

Based on "Einsteins Schwester" first-class reading books methodology.