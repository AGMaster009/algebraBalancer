const express = require('express');
const cors = require('cors');
const math = require('mathjs');
const path = require('path');
const mongoose = require('mongoose');
const UserProgress = require('./models/UserProgress');
const Problem = require('./models/Problem');

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/algebra-solver';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// Middleware
app.use(cors());
app.use(express.json());

// Generate algebra problems based on difficulty
function generateProblem(difficulty) {
  const problems = {
    easy: [
      // Addition
      () => {
        const a = Math.floor(Math.random() * 10) + 1;
        const b = Math.floor(Math.random() * 10) + 1;
        const x = b;
        const result = a + x;
        return {
          equation: `${a} + x = ${result}`,
          answer: x,
          type: 'addition'
        };
      },
      () => {
        const a = Math.floor(Math.random() * 10) + 1;
        const x = Math.floor(Math.random() * 10) + 1;
        const result = a + x;
        return {
          equation: `x + ${a} = ${result}`,
          answer: x,
          type: 'addition'
        };
      },
      // Subtraction
      () => {
        const a = Math.floor(Math.random() * 15) + 5;
        const b = Math.floor(Math.random() * 10) + 1;
        const x = b;
        const result = a - x;
        return {
          equation: `${a} - x = ${result}`,
          answer: x,
          type: 'subtraction'
        };
      },
      () => {
        const a = Math.floor(Math.random() * 10) + 1;
        const x = Math.floor(Math.random() * 10) + 1;
        const result = x - a;
        return {
          equation: `x - ${a} = ${result}`,
          answer: x,
          type: 'subtraction'
        };
      },
      // Multiplication
      () => {
        const a = Math.floor(Math.random() * 5) + 2;
        const x = Math.floor(Math.random() * 10) + 1;
        const result = a * x;
        return {
          equation: `${a}x = ${result}`,
          answer: x,
          type: 'multiplication'
        };
      },
      // Division
      () => {
        const a = Math.floor(Math.random() * 5) + 2;
        const x = Math.floor(Math.random() * 10) + 1;
        const result = a * x;
        return {
          equation: `${result} / x = ${a}`,
          answer: x,
          type: 'division'
        };
      }
    ],
    medium: [
      // Addition with coefficients
      () => {
        const a = Math.floor(Math.random() * 5) + 2;
        const b = Math.floor(Math.random() * 10) + 1;
        const x = Math.floor(Math.random() * 10) + 1;
        const result = a * x + b;
        return {
          equation: `${a}x + ${b} = ${result}`,
          answer: x,
          type: 'addition'
        };
      },
      // Subtraction with coefficients
      () => {
        const a = Math.floor(Math.random() * 5) + 2;
        const b = Math.floor(Math.random() * 10) + 1;
        const x = Math.floor(Math.random() * 10) + 1;
        const result = a * x - b;
        return {
          equation: `${a}x - ${b} = ${result}`,
          answer: x,
          type: 'subtraction'
        };
      },
      // Multiplication with coefficients
      () => {
        const a = Math.floor(Math.random() * 5) + 2;
        const b = Math.floor(Math.random() * 5) + 2;
        const x = Math.floor(Math.random() * 10) + 1;
        const result = a * x * b;
        return {
          equation: `${a}x * ${b} = ${result}`,
          answer: x,
          type: 'multiplication'
        };
      },
      // Division with coefficients
      () => {
        const a = Math.floor(Math.random() * 5) + 2;
        const b = Math.floor(Math.random() * 5) + 2;
        const x = Math.floor(Math.random() * 10) + 1;
        const result = (a * x) / b;
        return {
          equation: `(${a}x) / ${b} = ${result}`,
          answer: x,
          type: 'division'
        };
      },
      // Mixed operations
      () => {
        const a = Math.floor(Math.random() * 5) + 2;
        const b = Math.floor(Math.random() * 10) + 1;
        const c = Math.floor(Math.random() * 5) + 2;
        const x = Math.floor(Math.random() * 10) + 1;
        const result = a * x + b - c;
        return {
          equation: `${a}x + ${b} - ${c} = ${result}`,
          answer: x,
          type: 'mixed'
        };
      }
    ],
    hard: [
      // Complex addition
      () => {
        const a = Math.floor(Math.random() * 5) + 2;
        const b = Math.floor(Math.random() * 10) + 1;
        const c = Math.floor(Math.random() * 5) + 2;
        const d = Math.floor(Math.random() * 10) + 1;
        const x = Math.floor(Math.random() * 10) + 1;
        const result = a * x + b + c * x + d;
        return {
          equation: `${a}x + ${b} + ${c}x + ${d} = ${result}`,
          answer: x,
          type: 'addition'
        };
      },
      // Complex subtraction
      () => {
        const a = Math.floor(Math.random() * 5) + 2;
        const b = Math.floor(Math.random() * 10) + 1;
        const c = Math.floor(Math.random() * 5) + 2;
        const d = Math.floor(Math.random() * 10) + 1;
        const x = Math.floor(Math.random() * 10) + 1;
        const result = a * x - b - c * x - d;
        return {
          equation: `${a}x - ${b} - ${c}x - ${d} = ${result}`,
          answer: x,
          type: 'subtraction'
        };
      },
      // Complex multiplication
      () => {
        const a = Math.floor(Math.random() * 5) + 2;
        const b = Math.floor(Math.random() * 5) + 2;
        const c = Math.floor(Math.random() * 5) + 2;
        const x = Math.floor(Math.random() * 10) + 1;
        const result = a * x * b * c;
        return {
          equation: `${a}x * ${b} * ${c} = ${result}`,
          answer: x,
          type: 'multiplication'
        };
      },
      // Complex division
      () => {
        const a = Math.floor(Math.random() * 5) + 2;
        const b = Math.floor(Math.random() * 5) + 2;
        const c = Math.floor(Math.random() * 5) + 2;
        const x = Math.floor(Math.random() * 10) + 1;
        const result = (a * x) / (b * c);
        return {
          equation: `(${a}x) / (${b} * ${c}) = ${result}`,
          answer: x,
          type: 'division'
        };
      },
      // Quadratic equations
      () => {
        const a = Math.floor(Math.random() * 3) + 2;
        const b = Math.floor(Math.random() * 10) + 1;
        const x = Math.floor(Math.random() * 5) + 1;
        const result = a * x * x + b;
        return {
          equation: `${a}x² + ${b} = ${result}`,
          answer: x,
          type: 'quadratic'
        };
      },
      // Mixed complex operations
      () => {
        const a = Math.floor(Math.random() * 5) + 2;
        const b = Math.floor(Math.random() * 10) + 1;
        const c = Math.floor(Math.random() * 5) + 2;
        const d = Math.floor(Math.random() * 10) + 1;
        const e = Math.floor(Math.random() * 5) + 2;
        const x = Math.floor(Math.random() * 10) + 1;
        const result = a * x + b - c * x + d - e;
        return {
          equation: `${a}x + ${b} - ${c}x + ${d} - ${e} = ${result}`,
          answer: x,
          type: 'complex'
        };
      }
    ]
  };

  const difficultyProblems = problems[difficulty] || problems.easy;
  const randomProblem = difficultyProblems[Math.floor(Math.random() * difficultyProblems.length)];
  return randomProblem();
}

// Solve equation using mathjs
function solveEquation(equation, userAnswer) {
  try {
    // Parse the equation and solve for x
    const parts = equation.split('=');
    if (parts.length !== 2) {
      return { correct: false, message: 'Invalid equation format' };
    }

    const leftSide = parts[0].trim();
    const rightSide = parts[1].trim();

    // Fix the issue: Replace '7x' with '7*x' before substituting x
    let leftWithAnswer = leftSide.replace(/(\d+)x/g, '$1*x');
    let rightWithAnswer = rightSide.replace(/(\d+)x/g, '$1*x');
    
    console.log('After converting 7x to 7*x:', leftWithAnswer, rightWithAnswer);
    
    // Now replace remaining x with the user's answer
    leftWithAnswer = leftWithAnswer.replace(/x/g, userAnswer);
    rightWithAnswer = rightWithAnswer.replace(/x/g, userAnswer);
    
    console.log('After replacing x with answer:', leftWithAnswer, rightWithAnswer);

    // Evaluate both sides
    const leftResult = math.evaluate(leftWithAnswer);
    const rightResult = math.evaluate(rightWithAnswer);
    
    console.log('Evaluation results:', leftResult, rightResult);

    const correct = Math.abs(leftResult - rightResult) < 0.001;
    
    return {
      correct,
      leftResult,
      rightResult,
      message: correct ? 'Correct!' : `Incorrect. Left side: ${leftResult}, Right side: ${rightResult}`
    };
  } catch (error) {
    return { correct: false, message: 'Error solving equation: ' + error.message };
  }
}

// Routes
app.get('/api/problem/:difficulty', (req, res) => {
  const { difficulty } = req.params;
  const problem = generateProblem(difficulty);
  res.json(problem);
});

app.post('/api/solve', async (req, res) => {
  const { equation, answer, userId } = req.body;
  
  if (!equation || answer === undefined) {
    return res.status(400).json({ error: 'Equation and answer are required' });
  }

  const result = solveEquation(equation, parseFloat(answer));
  
  // Update user progress in MongoDB
  if (userId) {
    try {
      let userProgress = await UserProgress.findOne({ userId });
      
      if (!userProgress) {
        userProgress = new UserProgress({ userId });
      }
      
      userProgress.totalAttempts++;
      if (result.correct) {
        userProgress.correctAttempts++;
        userProgress.streak++;
        
        if (userProgress.streak > userProgress.longestStreak) {
          userProgress.longestStreak = userProgress.streak;
        }
        
        // Level up logic
        if (userProgress.streak >= 3 && userProgress.currentLevel === 'easy') {
          userProgress.currentLevel = 'medium';
          userProgress.streak = 0;
        } else if (userProgress.streak >= 5 && userProgress.currentLevel === 'medium') {
          userProgress.currentLevel = 'hard';
          userProgress.streak = 0;
        }
      } else {
        userProgress.streak = 0;
      }
      
      await userProgress.save();
      
      res.json({
        ...result,
        progress: userProgress
      });
    } catch (error) {
      console.error('Error updating user progress:', error);
      res.status(500).json({ error: 'Failed to update progress' });
    }
  } else {
    res.json(result);
  }
});

app.get('/api/progress/:userId', async (req, res) => {
  const { userId } = req.params;
  
  try {
    let progress = await UserProgress.findOne({ userId });
    
    if (!progress) {
      progress = new UserProgress({ userId });
      await progress.save();
    }
    
    res.json(progress);
  } catch (error) {
    console.error('Error fetching user progress:', error);
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
