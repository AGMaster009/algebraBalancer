# 🧮 Interactive Algebra Solver

A full-stack web application that helps students learn algebra through interactive problem-solving with visual balancing scales. Built with React frontend and Node.js backend.

## ✨ Features

- **Interactive Equation Builder**: Visual representation of algebraic equations
- **Balancing Scales Animation**: Watch equations balance as you solve them
- **Progressive Difficulty**: Three levels (Easy, Medium, Hard) with automatic unlocking
- **Progress Tracking**: Monitor attempts, accuracy, and streaks
- **Real-time Feedback**: Immediate validation with detailed explanations
- **Responsive Design**: Works on desktop and mobile devices

## 🎯 Learning Objectives

- Solve basic algebraic equations (5 + x = 9)
- Understand equation balancing concepts
- Progress through increasing difficulty levels
- Build confidence through visual feedback

## 🏗️ Project Structure

```
algebra-solver/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── EquationBuilder.js
│   │   │   ├── BalancingScales.js
│   │   │   ├── ProgressTracker.js
│   │   │   └── DifficultySelector.js
│   │   ├── App.js          # Main application
│   │   └── App.css         # Styling
│   └── package.json
├── server/                 # Node.js backend
│   ├── index.js           # Express server
│   └── package.json
├── package.json           # Root package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd Lab_2
   ```

2. **Install all dependencies:**
   ```bash
   npm run install-all
   ```

3. **Start the development servers:**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on `http://localhost:5000`
   - Frontend React app on `http://localhost:3000`

### Alternative: Manual Setup

If you prefer to run servers separately:

1. **Install root dependencies:**
   ```bash
   npm install
   ```

2. **Start the backend:**
   ```bash
   cd server
   npm install
   npm run dev
   ```

3. **Start the frontend (in a new terminal):**
   ```bash
   cd client
   npm install
   npm start
   ```

## 🎮 How to Use

1. **Choose Difficulty**: Select Easy, Medium, or Hard
2. **Solve Equations**: Enter your answer for the variable 'x'
3. **Watch the Scales**: See if your answer balances the equation
4. **Track Progress**: Monitor your accuracy and unlock new levels
5. **Level Up**: Complete streaks to unlock harder difficulties

## 📚 Difficulty Levels

### Easy (🌱)
- Basic addition: `5 + x = 9`
- Simple subtraction: `x - 3 = 7`
- Perfect for beginners

### Medium (🌿)
- Linear equations: `3x + 2 = 11`
- Variables with coefficients
- Requires understanding of operations

### Hard (🌳)
- Complex equations: `2x + 5 - 3 = 12`
- Quadratic equations: `x² + 4 = 20`
- Advanced problem-solving

## 🔧 API Endpoints

### Backend API (Port 5000)

- `GET /api/problem/:difficulty` - Get a new problem
- `POST /api/solve` - Submit and verify an answer
- `GET /api/progress/:userId` - Get user progress
- `GET /api/health` - Health check

### Example API Usage

```javascript
// Get a new problem
const response = await fetch('http://localhost:5000/api/problem/easy');
const problem = await response.json();
// Returns: { equation: "5 + x = 9", answer: 4, type: "addition" }

// Submit an answer
const result = await fetch('http://localhost:5000/api/solve', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    equation: "5 + x = 9",
    answer: 4,
    userId: "user123"
  })
});
```

## 🎨 Features Explained

### Visual Balancing Scales
- Animated scales that tilt based on equation balance
- Real-time feedback showing left vs right side values
- Visual confirmation when equations are solved correctly

### Progress Tracking
- **Total Attempts**: Number of problems attempted
- **Correct Answers**: Successful solutions
- **Accuracy**: Percentage of correct answers
- **Current Streak**: Consecutive correct answers
- **Level Progression**: Automatic unlocking of harder difficulties

### Difficulty Progression
- Start with Easy problems
- Unlock Medium after 3 consecutive correct answers
- Unlock Hard after 5 consecutive correct answers at Medium level

## 🛠️ Technologies Used

### Frontend
- **React 18**: Modern React with hooks
- **CSS3**: Custom styling with gradients and animations
- **Axios**: HTTP client for API calls
- **Responsive Design**: Mobile-first approach

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **Math.js**: Mathematical expression evaluation
- **CORS**: Cross-origin resource sharing

## 🎯 Educational Benefits

1. **Visual Learning**: Scales provide concrete representation of abstract concepts
2. **Immediate Feedback**: Students learn from mistakes instantly
3. **Progressive Difficulty**: Builds confidence through gradual challenges
4. **Gamification**: Streaks and levels motivate continued learning
5. **Self-Paced**: Students can work at their own speed

## 🔮 Future Enhancements

- [ ] Multiple variable equations
- [ ] Graphing capabilities
- [ ] Step-by-step solution explanations
- [ ] Teacher dashboard for classroom use
- [ ] Offline mode with local storage
- [ ] Sound effects and animations
- [ ] Multiplayer competitive mode

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**: Change ports in package.json scripts
2. **CORS errors**: Ensure backend is running on port 5000
3. **Module not found**: Run `npm install` in both client and server directories
4. **API connection failed**: Check that both servers are running

### Development Tips

- Use browser developer tools to debug API calls
- Check console for error messages
- Verify server endpoints with Postman or curl
- Clear browser cache if styles don't update

## 📝 License

This project is created for educational purposes. Feel free to use and modify for learning algebra concepts.

## 🤝 Contributing

This is an educational project. Suggestions for improvements are welcome!

---

**Happy Learning! 🎓✨**
