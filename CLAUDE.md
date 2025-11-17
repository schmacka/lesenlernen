# CLAUDE.md - AI Assistant Guide

> **Last Updated:** 2025-11-17
> **Project:** Lesen Lernen - German Reading Learning App
> **Version:** 1.0.0

This document provides comprehensive guidance for AI assistants (like Claude) working on this codebase. It explains the project structure, development workflows, coding conventions, and important context.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Repository Structure](#repository-structure)
3. [Technology Stack](#technology-stack)
4. [Development Workflows](#development-workflows)
5. [Coding Conventions](#coding-conventions)
6. [Key Files and Their Purposes](#key-files-and-their-purposes)
7. [Common Tasks](#common-tasks)
8. [Testing Guidelines](#testing-guidelines)
9. [Deployment Information](#deployment-information)
10. [Important Constraints](#important-constraints)

---

## Project Overview

**Name:** Lesen Lernen (German for "Learning to Read")

**Purpose:** An interactive web-based educational application designed for German first-class children (ages 6-7) to practice reading and understanding the difference between German prepositions "im" (in dem / inside) and "am" (an dem / at).

**Educational Methodology:** Based on "Einsteins Schwester" first-class reading books.

**Key Features:**
- 10 randomized quiz questions with emoji visual aids
- Immediate feedback with confetti celebration (correct) or collapse animation (wrong)
- Progress tracking (score and visual progress bar)
- Child-friendly, colorful UI with large buttons
- Fully offline-capable, no external dependencies
- Home Assistant add-on compatible

**Target Users:**
- Primary: German-speaking children (6-7 years old)
- Secondary: Parents, teachers, educators
- Tertiary: Home Assistant users

---

## Repository Structure

```
/home/user/lesenlernen/              # Repository root
├── lesenlernen/                     # Home Assistant add-on directory (main app)
│   ├── index.html                   # HTML structure (36 lines)
│   ├── app.js                       # Main application logic (252 lines)
│   ├── confetti.js                  # Confetti animation system (90 lines)
│   ├── style.css                    # Styling and animations (254 lines)
│   ├── Dockerfile                   # Docker containerization config
│   ├── config.json                  # Home Assistant add-on configuration
│   ├── .dockerignore                # Docker build exclusions
│   ├── README.md                    # Add-on specific documentation
│   └── CHANGELOG.md                 # Version history
├── repository.json                  # Home Assistant repository manifest
├── README.md                        # Main project documentation
├── DEPLOYMENT.md                    # Comprehensive deployment guide (10+ platforms)
├── USAGE.md                         # Parent/teacher usage guide
└── CLAUDE.md                        # This file - AI assistant guide
```

### Important Notes:
- **Nested Structure:** The `lesenlernen/` subdirectory is the actual add-on directory for Home Assistant
- **No Build System:** This is a pure HTML/CSS/JS project with no build step required
- **Self-Contained:** All code is in the repository, no external dependencies

---

## Technology Stack

### Frontend
- **HTML5:** Semantic markup, German language support (`lang="de"`)
- **CSS3:** Modern features (flexbox, gradients, animations, transitions)
- **JavaScript ES6+:** Classes, arrow functions, template literals, destructuring

### Backend/Deployment
- **Docker:** Alpine-based Nginx container
- **Nginx:** Lightweight web server (Alpine Linux image)
- **Home Assistant:** Native add-on ecosystem integration

### No External Dependencies
- **Zero npm packages** - No package.json, no node_modules
- **Zero JavaScript libraries** - No jQuery, React, Vue, etc.
- **Zero CSS frameworks** - No Bootstrap, Tailwind, etc.
- **Zero CDN dependencies** - Completely offline-capable

### Browser APIs Used
- Canvas API (confetti particle animation)
- DOM API (UI manipulation)
- Window API (resize events)
- requestAnimationFrame (smooth 60fps animations)

---

## Development Workflows

### Local Development

**Option 1: Direct File Opening**
```bash
# Simply open the HTML file in a browser
open lesenlernen/index.html  # macOS
xdg-open lesenlernen/index.html  # Linux
start lesenlernen/index.html  # Windows
```

**Option 2: Python HTTP Server (Recommended)**
```bash
cd lesenlernen
python3 -m http.server 8080
# Access at http://localhost:8080
```

**Option 3: Docker Development**
```bash
cd lesenlernen
docker build -t lesenlernen-dev .
docker run -d -p 8099:80 --name lesenlernen-dev lesenlernen-dev
# Access at http://localhost:8099
```

### Making Changes

1. **Edit source files** in `lesenlernen/` directory:
   - `index.html` for structure
   - `style.css` for design/animations
   - `app.js` for game logic
   - `confetti.js` for confetti effects

2. **Test changes** by refreshing browser (no build step needed)

3. **Commit changes** with clear, descriptive messages:
   ```bash
   git add lesenlernen/
   git commit -m "Add new question: Oma ist im Park"
   ```

4. **Push to feature branch** (always use `claude/` prefix):
   ```bash
   git push -u origin claude/[branch-name]
   ```

### Git Workflow

**Branch Naming Convention:**
- Feature branches: `claude/[feature-name]-[session-id]`
- Example: `claude/claude-md-mi36qsbkgjdhi73q-01HF2jtz25bwBafQ62iPfeXH`

**Commit Message Guidelines:**
- Use clear, concise messages
- Focus on "why" rather than "what"
- Examples:
  - ✅ "Fix collapse animation timing for better UX"
  - ✅ "Add question about playground to expand vocabulary"
  - ❌ "Update app.js"
  - ❌ "Changes"

**Push Retry Logic:**
- If push fails due to network errors, retry up to 4 times
- Use exponential backoff: 2s, 4s, 8s, 16s
- Example:
  ```bash
  git push -u origin claude/feature-branch || \
    (sleep 2 && git push) || \
    (sleep 4 && git push) || \
    (sleep 8 && git push)
  ```

---

## Coding Conventions

### JavaScript

**Style:**
- ES6+ modern syntax (classes, arrow functions, template literals)
- Semicolons required at end of statements
- CamelCase for variables and methods: `currentQuestionIndex`, `displayQuestion()`
- PascalCase for classes: `ReadingApp`, `ConfettiSystem`
- Descriptive variable names (avoid abbreviations)

**Object-Oriented Pattern:**
```javascript
class ReadingApp {
    constructor() {
        // Initialize state and dependencies
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.confettiSystem = new ConfettiSystem();
    }

    methodName() {
        // Implementation
    }
}

// Instantiate and start
const app = new ReadingApp();
```

**DOM Interaction:**
- Cache DOM references in `initElements()` method
- Avoid repeated `document.getElementById()` calls
- Use event delegation where appropriate
- Arrow functions to preserve `this` context in event handlers

**Array Manipulation:**
- Use modern array methods: `forEach`, `map`, `filter`, `splice`
- Fisher-Yates shuffle algorithm for randomization
- Spread operator for array copies: `[...array]`
- Destructuring for swaps: `[a, b] = [b, a]`

**Animation Patterns:**
- Use `setTimeout` for sequential animations with delays
- Use `requestAnimationFrame` for continuous animations
- Add/remove CSS classes for state-based animations
- Clean up event listeners to prevent memory leaks

### CSS

**Design System:**
- **Colors:**
  - Primary gradient: `#667eea` to `#764ba2` (purple)
  - Success: `#4CAF50` (green)
  - Error: `#f44336` (red)
  - Text: `#333` (dark gray)
- **Typography:**
  - Font family: `'Comic Sans MS', cursive` (child-friendly)
  - Large sizes: 24px+ for buttons, 32px+ for titles
- **Border Radius:** 15-30px (rounded corners throughout)
- **Box Shadows:** Used for depth and elevation
- **Spacing:** Consistent 10px, 20px, 30px increments

**Responsive Design:**
- Mobile breakpoint: `@media (max-width: 600px)`
- Adjust font sizes, padding, and layout for smaller screens
- Maintain touch-friendly button sizes (minimum 44px)

**Animation Guidelines:**
- **Collapse:** Wrong answer feedback (scale + opacity)
- **Pulse:** Correct answer feedback (scale bounce)
- **Shake:** Button shake on incorrect selection
- **Bounce:** Final results message entrance
- Duration: 0.3-0.6s for most animations
- Use `ease-in-out` or `cubic-bezier` for smooth transitions

### HTML

**Structure:**
- Semantic HTML5 elements
- Set `lang="de"` for German language support
- Minimal markup, leverage CSS for styling
- IDs for major sections, classes for reusable styles
- Script loading order matters: `confetti.js` before `app.js`

**Accessibility:**
- Use semantic tags: `<header>`, `<main>`, `<section>`
- Alt text for images (currently using emojis, no img tags)
- Clear button labels in German and context
- High contrast colors for readability

---

## Key Files and Their Purposes

### lesenlernen/index.html (36 lines)
**Purpose:** HTML structure and layout

**Key Elements:**
- `<canvas id="confetti-canvas">` - Confetti animation layer
- `#question-card` - Main quiz card container
- `#image-display` - Emoji display area
- `.options` - Button container for answer choices
- `#score-display` - Current score
- `#progress-bar` - Visual progress indicator
- `#result-message` - Feedback message area

**Script Loading Order:**
1. `confetti.js` (loaded first)
2. `app.js` (depends on ConfettiSystem)

### lesenlernen/app.js (252 lines)
**Purpose:** Main application logic and quiz game flow

**Main Class:** `ReadingApp`

**Key Methods:**
- `constructor()` - Initialize questions, state, confetti system
- `shuffleQuestions()` - Fisher-Yates randomization algorithm
- `initElements()` - Cache DOM element references
- `attachEventListeners()` - Set up event handlers
- `displayQuestion()` - Render current question with randomized options
- `checkAnswer(selectedOption, button)` - Validate answer and trigger feedback
- `nextQuestion()` - Progress to next question or show final results
- `updateScore()` - Update score display
- `updateProgress()` - Update progress bar width
- `showFinalResults()` - Display final score and restart option
- `restart()` - Reset game state for new session

**Data Structure - Questions Array:**
```javascript
{
    image: '🌳',                        // Unicode emoji
    correctAnswer: 'Oma ist im 🌳',     // Correct sentence with 'im'
    wrongAnswer: 'Oma ist am 🌳',       // Incorrect sentence with 'am'
    explanation: 'im = in dem (inside)' // Educational note
}
```

**Game Constants:**
- Total questions: 10
- Points per question: 10
- Maximum score: 100
- Option randomization: 50% chance to swap order

### lesenlernen/confetti.js (90 lines)
**Purpose:** Canvas-based confetti particle animation system

**Main Class:** `ConfettiSystem`

**Key Methods:**
- `constructor()` - Initialize canvas and resize handling
- `celebrate()` - Trigger confetti burst (150 particles)
- `createConfetti()` - Create individual confetti particle object
- `animate()` - requestAnimationFrame loop for smooth rendering
- `clear()` - Clean up canvas and stop animation

**Confetti Properties:**
- Count: 150 particles per celebration
- Colors: 8 vibrant colors (red, cyan, blue, coral, etc.)
- Physics: Gravity, velocity, rotation, opacity fade
- Lifespan: Auto-cleanup when off-screen

### lesenlernen/style.css (254 lines)
**Purpose:** Visual design, layout, and animations

**Key Sections:**
1. **Global Styles** - Reset, body gradient background, font
2. **Container** - Main app container with max-width and centering
3. **Typography** - Title, score, and text styles
4. **Progress Bar** - Visual progress indicator with transition
5. **Quiz Card** - Question container with shadow and rounded corners
6. **Buttons** - Large, colorful answer buttons with hover effects
7. **Result Messages** - Success/error feedback styling
8. **Animations** - Collapse, pulse, shake, bounce keyframes
9. **Responsive** - Mobile adjustments (@media query)

**Animation Keyframes:**
- `collapse` - Scale down + fade out (wrong answer)
- `pulse` - Scale up/down bounce (correct answer)
- `shake` - Horizontal movement (button feedback)
- `bounce` - Drop-in entrance (result message)

### lesenlernen/Dockerfile (13 lines)
**Purpose:** Docker containerization for deployment

**Base Image:** `nginx:alpine` (~160MB)

**Build Process:**
1. Copy static files to Nginx serve directory
2. Expose port 80
3. Start Nginx in foreground mode

**Multi-Architecture Support:** armhf, armv7, aarch64, amd64, i386

### lesenlernen/config.json (20 lines)
**Purpose:** Home Assistant add-on configuration

**Key Settings:**
- `name`: "Lesen Lernen - Reading Learning"
- `version`: "1.0.0"
- `slug`: "lesenlernen"
- `arch`: Multi-architecture support array
- `startup`: "application" (not addon)
- `ports`: Maps internal 80 to external 8099
- `boot`: "auto" (starts with Home Assistant)
- `panel_icon`: "mdi:book-open-page-variant"
- `options`: {} (no user configuration needed)
- `schema`: {} (no validation required)

### repository.json (5 lines)
**Purpose:** Home Assistant repository manifest

Links the GitHub repository to Home Assistant's add-on store.

---

## Common Tasks

### Adding a New Question

**File:** `lesenlernen/app.js`

**Location:** Inside the `ReadingApp` constructor's `this.questions` array

**Steps:**
1. Open `lesenlernen/app.js`
2. Find the `this.questions = [` array (around line 5-50)
3. Add a new object following this structure:
   ```javascript
   {
       image: '🎨',  // Choose an appropriate emoji
       correctAnswer: 'Oma ist im Museum',  // Use 'im' for inside/in
       wrongAnswer: 'Oma ist am Museum',    // Use 'am' for at/by
       explanation: 'im = in dem (inside the museum)'
   }
   ```
4. Save and test in browser

**Important:**
- Choose emojis that clearly represent the location
- Ensure the sentence makes logical sense with 'im' or 'am'
- Keep sentences simple (first-class reading level)
- Pattern: "Oma ist im/am [location]"

### Modifying Colors or Styling

**File:** `lesenlernen/style.css`

**Common Changes:**
- **Background gradient:** Lines 7-9 (body background)
- **Button colors:** Lines ~140-160 (.option-button)
- **Success/error colors:** Lines ~180-200 (.result-message)
- **Font family:** Line 9 (body font-family)

**Testing:** Simply refresh the browser after changes

### Changing Game Settings

**File:** `lesenlernen/app.js`

**Adjustable Parameters:**
- **Number of questions:** Modify array length in constructor
- **Points per question:** Change calculation in `updateScore()` method
- **Confetti count:** Change parameter in `confetti.js` `celebrate()` method
- **Animation duration:** Modify `setTimeout` delays in `checkAnswer()`

### Updating Home Assistant Configuration

**File:** `lesenlernen/config.json`

**Common Updates:**
- **Version:** Increment version number after changes
- **Port:** Change external port mapping (default: 8099)
- **Name/description:** Update user-facing strings

**After Changes:**
1. Update `CHANGELOG.md` with version notes
2. Rebuild Docker image if testing locally
3. Push changes to trigger Home Assistant repository update

### Building and Testing Docker Image

**Build:**
```bash
cd lesenlernen
docker build -t lesenlernen:test .
```

**Run:**
```bash
docker run -d -p 8099:80 --name lesenlernen-test lesenlernen:test
```

**Test:**
```bash
# Access at http://localhost:8099
curl http://localhost:8099
```

**Cleanup:**
```bash
docker stop lesenlernen-test
docker rm lesenlernen-test
docker rmi lesenlernen:test
```

---

## Testing Guidelines

### Manual Testing Checklist

**Basic Functionality:**
- [ ] Quiz loads with first question
- [ ] Emoji displays correctly
- [ ] Both answer buttons render and are clickable
- [ ] Clicking correct answer shows confetti
- [ ] Clicking wrong answer shows collapse animation
- [ ] Score increments correctly (10 points per correct answer)
- [ ] Progress bar advances (10% per question)
- [ ] All 10 questions display
- [ ] Final results screen shows correct score
- [ ] "Nochmal spielen!" (Play Again) button resets quiz
- [ ] Questions are randomized on each playthrough
- [ ] Option order is randomized per question

**Visual Testing:**
- [ ] Gradient background displays correctly
- [ ] Text is readable (sufficient contrast)
- [ ] Buttons are large enough for children to tap
- [ ] Animations are smooth (no jank)
- [ ] Progress bar fills smoothly
- [ ] Canvas confetti renders without artifacts

**Responsive Testing:**
- [ ] Test on mobile viewport (< 600px width)
- [ ] Test on tablet viewport (600-1024px)
- [ ] Test on desktop viewport (> 1024px)
- [ ] Touch targets remain large enough on mobile
- [ ] Text remains readable on small screens

**Browser Compatibility:**
- [ ] Chrome/Edge (primary target)
- [ ] Firefox
- [ ] Safari (desktop and mobile)
- [ ] Opera

**Edge Cases:**
- [ ] Rapid button clicking (should disable after selection)
- [ ] Window resize during gameplay
- [ ] All questions answered correctly (100% score)
- [ ] All questions answered incorrectly (0% score)
- [ ] Multiple restarts in same session

### Testing in Home Assistant

**Prerequisites:**
- Home Assistant instance running
- Repository added to add-on store

**Testing Steps:**
1. Install add-on from store
2. Start add-on
3. Check add-on logs for errors
4. Access Web UI
5. Test full quiz flow
6. Restart Home Assistant and verify auto-start
7. Check port accessibility from network

### Docker Testing

**Build Test:**
```bash
cd lesenlernen
docker build -t lesenlernen:test .
# Should complete without errors
```

**Run Test:**
```bash
docker run -d -p 8099:80 --name test-container lesenlernen:test
docker logs test-container  # Should show Nginx start
curl http://localhost:8099  # Should return HTML
docker stop test-container && docker rm test-container
```

**Multi-Architecture Test:**
```bash
docker buildx build --platform linux/amd64,linux/arm64,linux/arm/v7 -t lesenlernen:multiarch .
```

---

## Deployment Information

### Supported Deployment Platforms

This application supports **10+ deployment methods**. See `DEPLOYMENT.md` for complete guides.

**Quick Reference:**
1. **Local Direct** - Open HTML in browser (development)
2. **HTTP Servers** - Python, Node.js, PHP built-in servers
3. **Docker** - Standalone container (recommended for production)
4. **Home Assistant** - Native add-on (primary use case)
5. **Web Servers** - Nginx, Apache
6. **Cloud Platforms** - GitHub Pages, Netlify, Vercel, Heroku
7. **Kubernetes** - Container orchestration
8. **Reverse Proxy** - Traefik with SSL/TLS

### Docker Deployment (Recommended)

**Production Build:**
```bash
cd lesenlernen
docker build -t lesenlernen:1.0.0 .
docker run -d \
  -p 8099:80 \
  --name lesenlernen \
  --restart unless-stopped \
  lesenlernen:1.0.0
```

**Docker Compose:**
```yaml
version: '3.8'
services:
  lesenlernen:
    build: ./lesenlernen
    ports:
      - "8099:80"
    restart: unless-stopped
```

### Home Assistant Deployment

**User Installation:**
1. Settings → Add-ons → Add-on Store → ⋮ → Repositories
2. Add: `https://github.com/schmacka/lesenlernen`
3. Install "Lesen Lernen - Reading Learning"
4. Start add-on
5. Access Web UI on port 8099

**Developer Testing:**
1. Push changes to GitHub
2. Home Assistant auto-updates repository
3. Users can update add-on via UI

### Port Configuration

**Default Port:** 8099 (external) → 80 (internal)

**Changing Port:**
- **Docker:** `docker run -p [NEW_PORT]:80 ...`
- **Home Assistant:** Modify `config.json` ports section
- **Nginx/Apache:** Configure virtual host

---

## Important Constraints

### Language and Content

**Primary Language:** German
- All quiz content is in German
- UI text is bilingual (German with English context)
- Comments in code can be English

**Educational Level:**
- Content must be appropriate for ages 6-7
- First-class reading level (simple sentences)
- Focus on "im" vs "am" preposition distinction

**Content Guidelines:**
- Keep sentences short (4-6 words)
- Use familiar contexts (family, school, playground)
- Emojis must clearly represent the location
- Maintain positive, encouraging tone

### Technical Constraints

**No External Dependencies:**
- Do NOT add npm packages or libraries
- Do NOT use CDN links
- Keep application 100% self-contained
- Offline functionality is essential

**Browser Support:**
- Must support ES6+ JavaScript
- Requires Canvas API support
- Target modern browsers (last 2 years)
- Graceful degradation for older browsers

**Performance:**
- Keep total file size under 100KB
- Animations should run at 60fps
- No network requests required (except initial load)
- Instant startup (no loading screens)

**Accessibility:**
- Large touch targets (minimum 44px)
- High contrast colors
- Clear visual feedback
- Simple, linear user flow

### Home Assistant Constraints

**Add-on Requirements:**
- Must follow Home Assistant add-on structure
- `config.json` must be valid JSON
- Dockerfile must use supported base images
- Port mappings must avoid conflicts (use 8099)

**Multi-Architecture:**
- Docker images must support: armhf, armv7, aarch64, amd64, i386
- Use `nginx:alpine` for broad compatibility
- Avoid platform-specific dependencies

### Design Constraints

**Child-Friendly Design:**
- Large, colorful buttons
- Friendly font (Comic Sans MS)
- Immediate, clear feedback
- No complex navigation
- Forgiving UI (no harsh penalties)

**Visual Consistency:**
- Maintain purple gradient theme
- Use established color palette
- Consistent border-radius (15-30px)
- Smooth, playful animations

---

## File Modification Checklist

When modifying files, use this checklist to ensure consistency:

### Before Making Changes
- [ ] Read existing code to understand patterns
- [ ] Check if similar functionality exists elsewhere
- [ ] Identify which file(s) need modification
- [ ] Consider impact on other components

### During Changes
- [ ] Follow established coding conventions
- [ ] Match existing code style (indentation, naming)
- [ ] Keep changes minimal and focused
- [ ] Add comments for complex logic
- [ ] Maintain backwards compatibility

### After Changes
- [ ] Test in browser (refresh and verify)
- [ ] Check browser console for errors
- [ ] Verify animations and interactions
- [ ] Test responsive behavior (resize window)
- [ ] Update relevant documentation if needed
- [ ] Update version number if releasing
- [ ] Update CHANGELOG.md with changes

### Commit and Push
- [ ] Stage only relevant files
- [ ] Write clear commit message
- [ ] Push to correct branch (claude/*)
- [ ] Verify push succeeded
- [ ] Create PR if feature complete

---

## Troubleshooting Common Issues

### Confetti Not Showing
**Cause:** Canvas not initialized or z-index issue
**Solution:** Check canvas element exists, verify z-index in CSS

### Questions Not Randomizing
**Cause:** `shuffleQuestions()` not called or Fisher-Yates implementation issue
**Solution:** Verify method is called in constructor after questions array defined

### Buttons Not Clickable
**Cause:** Event listeners not attached or CSS pointer-events issue
**Solution:** Check `attachEventListeners()` is called, verify CSS doesn't block clicks

### Score Not Updating
**Cause:** `this.score` not incrementing or DOM update failing
**Solution:** Check `updateScore()` logic and element reference

### Docker Build Fails
**Cause:** File paths incorrect or missing files
**Solution:** Verify all files exist in `lesenlernen/` directory, check Dockerfile COPY paths

### Home Assistant Add-on Won't Start
**Cause:** `config.json` invalid or port conflict
**Solution:** Validate JSON syntax, check port 8099 is available

---

## Version History

See `lesenlernen/CHANGELOG.md` for detailed version history.

**Current Version:** 1.0.0 (2024-11-17)
- Initial release with 10 questions
- Home Assistant add-on support
- Docker containerization
- Confetti celebration animation
- Comprehensive documentation

---

## Resources

### Documentation
- **README.md** - Project overview and quick start
- **DEPLOYMENT.md** - Deployment guides for 10+ platforms
- **USAGE.md** - Parent/teacher usage instructions
- **CHANGELOG.md** - Version history
- **CLAUDE.md** - This file (AI assistant guide)

### External Resources
- [Home Assistant Add-on Documentation](https://developers.home-assistant.io/docs/add-ons)
- [Nginx Alpine Docker Image](https://hub.docker.com/_/nginx)
- [Canvas API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [German Prepositions Guide](https://deutsch.lingolia.com/en/grammar/prepositions)

### Repository
- **GitHub:** https://github.com/schmacka/lesenlernen
- **Maintainer:** schmacka
- **License:** Open source (educational use)

---

## Quick Reference Commands

### Development
```bash
# Start local dev server
cd lesenlernen && python3 -m http.server 8080

# Build Docker image
docker build -t lesenlernen ./lesenlernen

# Run Docker container
docker run -d -p 8099:80 lesenlernen

# Check Docker logs
docker logs [container-id]
```

### Git
```bash
# Create feature branch
git checkout -b claude/feature-name-session-id

# Commit changes
git add lesenlernen/
git commit -m "Clear description of changes"

# Push to remote
git push -u origin claude/feature-name-session-id
```

### Testing
```bash
# Test local access
curl http://localhost:8099

# Validate JSON config
cat lesenlernen/config.json | python3 -m json.tool

# Check file sizes
du -sh lesenlernen/*
```

---

## Final Notes for AI Assistants

### When Working on This Project:

1. **Always preserve the child-friendly nature** - This is an educational tool for young children. Keep it simple, colorful, and encouraging.

2. **Maintain zero dependencies** - Do not suggest adding libraries or frameworks. The self-contained nature is a key feature.

3. **Test thoroughly** - Every change should be tested in a browser before committing. Bugs affect children's learning experience.

4. **Follow German language conventions** - Use proper German grammar and spelling in quiz content.

5. **Consider performance** - Animations should be smooth. Avoid heavy computations or large file sizes.

6. **Document changes** - Update CHANGELOG.md and relevant documentation when making significant changes.

7. **Respect the educational methodology** - The "im" vs "am" distinction is the core learning objective. Don't stray from this focus.

8. **Be mindful of Home Assistant users** - Many users will deploy via Home Assistant add-on. Test Docker builds and config.json changes carefully.

9. **Keep it accessible** - Large buttons, clear feedback, and simple navigation are essential for young users.

10. **Have fun!** - This is a playful learning app. Maintain the joyful, encouraging spirit in all changes.

---

**Happy coding! 🚀📚**

This guide should help you understand the project structure and make effective contributions. If you need clarification on anything, refer to the detailed documentation files in the repository.
