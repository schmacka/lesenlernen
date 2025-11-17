# Usage Guide - Lesen Lernen App 📖

## For Parents and Teachers 👨‍👩‍👧‍👦

### What is this app?
This is an interactive reading learning application designed for German first-class children (ages 6-7). It helps children practice the difference between the German prepositions "im" (in dem) and "am" (an dem).

### How does it work?
1. Children see an emoji representing a location or object
2. Two German sentences are shown, differing only in the preposition used
3. Children select the sentence they think is correct
4. **Correct answer**: A fun confetti celebration appears! 🎉
5. **Wrong answer**: The question card collapses with an animation
6. Children progress through 10 different questions
7. At the end, they see their final score

### Educational Value
The app helps children:
- Understand when to use "im" (inside something) vs "am" (at/by something)
- Build confidence with immediate visual feedback
- Practice reading in a fun, engaging way
- Learn through context clues (emojis help understanding)

## Running the App 🚀

### Option 1: Simple Browser (Easiest)
1. Download all files from this repository
2. Navigate to the `lesenlernen` folder
3. Double-click on `index.html`
4. The app will open in your default web browser
5. No internet connection needed!

### Option 2: Local Web Server
If double-clicking doesn't work, use a local web server:

**Using Python (most computers have this):**
```bash
# Open Terminal/Command Prompt and navigate to the lesenlernen folder
cd lesenlernen
python3 -m http.server 8080
# Then open your browser to: http://localhost:8080
```

**Using Node.js:**
```bash
cd lesenlernen
npx http-server -p 8080
# Then open your browser to: http://localhost:8080
```

### Option 3: Docker (For Tech-Savvy Users)
```bash
# Navigate to the lesenlernen folder
cd lesenlernen

# Build the container
docker build -t lesenlernen .

# Run the container
docker run -d -p 8099:80 lesenlernen

# Open browser to: http://localhost:8099
```

### Option 4: Home Assistant Add-on (Recommended)
1. In Home Assistant, go to **Settings** → **Add-ons** → **Add-on Store**
2. Click the three dots menu (⋮) → **Repositories**
3. Add repository URL: `https://github.com/schmacka/lesenlernen`
4. Find and install **"Lesen Lernen - Reading Learning"** add-on
5. Start the add-on
6. Click **"Open Web UI"** or access via port 8099

## Questions and Answers 💭

### What letters/words should my child know?
Children should be able to read:
- Basic words: "Oma", "ist"
- Letters: O, m, a, i, s, t
- Simple sight recognition of "im" and "am"

### How long should a session be?
We recommend:
- 5-10 minutes per session for young children
- One complete game (10 questions) at a time
- Multiple short sessions rather than one long session

### Can I add my own questions?
Yes! Edit the `app.js` file and add new questions to the `questions` array:
```javascript
{
    image: '🎈',  // Any emoji
    correctAnswer: 'Oma ist am 🎈',  // Correct sentence
    wrongAnswer: 'Oma ist im 🎈',    // Wrong sentence
    explanation: 'am = an dem'       // For your reference
}
```

### Is internet required?
No! Once you download the files, the app works completely offline. Perfect for tablets or computers without internet access.

### What devices are supported?
- Desktop computers (Windows, Mac, Linux)
- Tablets (iPad, Android tablets)
- Smartphones (iOS, Android)
- Any device with a modern web browser

### Can multiple children use it?
Yes! Each time the app starts, questions are shuffled randomly. The score resets, so each child gets a fresh experience.

## Tips for Best Results 📝

1. **Sit with your child**: Help them sound out the words at first
2. **Explain the emojis**: Make sure they understand what each emoji represents
3. **Celebrate correct answers**: The confetti is fun - let them enjoy it!
4. **Don't worry about wrong answers**: The app is for practice and learning
5. **Repeat often**: Regular short sessions are better than occasional long ones
6. **Make it fun**: This is a game, not a test!

## Troubleshooting 🔧

### The app won't open
- Make sure you have a modern web browser (Chrome, Firefox, Safari, Edge)
- Try opening `index.html` directly in your browser
- Use a local web server (see Option 2 above)

### Emojis look weird
- Different devices show emojis differently - this is normal
- The functionality works the same regardless of emoji appearance

### Browser shows a security warning
- This is normal for local files
- The app is completely safe and runs only on your device
- No data is collected or sent anywhere

### Container won't start
- Make sure Docker is installed and running
- Check that port 8099 is not already in use
- Try a different port: `docker run -d -p 8080:80 lesenlernen`

## Contact and Feedback 💌

Found a bug? Have a suggestion? Want to add more questions?
Please visit the GitHub repository and open an issue or pull request!

## License
This educational app is open source and free to use for educational purposes.
