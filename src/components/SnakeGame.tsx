import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);

  const moveSnake = () => {
    if (gameOver || isPaused) return;

    const newSnake = [...snake];
    const head = { x: newSnake[0].x + direction.x, y: newSnake[0].y + direction.y };

    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      setGameOver(true);
      return;
    }

    if (newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
      setGameOver(true);
      return;
    }

    newSnake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
      setScore(s => s + 100);
      setFood({
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      });
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
        case "w": if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case "ArrowDown":
        case "s": if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case "ArrowLeft":
        case "a": if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case "ArrowRight":
        case "d": if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, 150 - Math.min(100, score / 10));
    return () => clearInterval(interval);
  }, [snake, direction, gameOver, isPaused, score]);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, 400, 400);

    // Draw grid
    ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 20, 0); ctx.lineTo(i * 20, 400); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * 20); ctx.lineTo(400, i * 20); ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? "#22d3ee" : "rgba(34, 211, 238, 0.6)";
      ctx.shadowBlur = index === 0 ? 15 : 0;
      ctx.shadowColor = "#22d3ee";
      
      const r = 4;
      const x = segment.x * 20 + 2;
      const y = segment.y * 20 + 2;
      const w = 16;
      const h = 16;
      
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    // Draw food
    ctx.fillStyle = "#ec4899";
    ctx.shadowBlur = 20;
    ctx.shadowColor = "#ec4899";
    ctx.beginPath();
    ctx.arc(food.x * 20 + 10, food.y * 20 + 10, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }, [snake, food]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-[450px]">
      <div className="relative glass-panel rounded-3xl p-1 overflow-hidden shadow-[0_0_100px_rgba(34,211,238,0.1)]">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="block bg-slate-900/60 rounded-[22px] backdrop-blur-2xl"
        />
        
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center rounded-[22px]">
            {gameOver ? (
              <>
                <h2 className="text-2xl font-bold text-white mb-2 uppercase tracking-tighter">Connection Lost</h2>
                <p className="text-[10px] text-slate-400 mb-8 uppercase tracking-widest font-mono">Feedback Loop Terminated</p>
                <button
                  onClick={resetGame}
                  className="px-8 py-3 bg-white text-slate-950 rounded-full font-bold text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-xl shadow-white/10"
                >
                  Restart Matrix
                </button>
              </>
            ) : (
              <>
                <div className="w-16 h-16 bg-cyan-400/20 rounded-2xl flex items-center justify-center mb-6 border border-cyan-400/30">
                  <div className="w-4 h-4 bg-cyan-400 rounded-sm animate-pulse" />
                </div>
                <h2 className="text-xl font-bold text-white mb-6 uppercase tracking-tighter">Neural Link Wait</h2>
                <button
                  onClick={() => setIsPaused(false)}
                  className="px-10 py-4 bg-gradient-to-r from-cyan-400 to-purple-500 text-white rounded-full font-bold text-xs uppercase tracking-widest hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all cursor-pointer"
                >
                  Initialize Link
                </button>
                <p className="mt-8 text-[9px] text-slate-500 uppercase tracking-widest font-mono">WASD / ARROW KEYS TO NAVIGATE</p>
              </>
            )}
          </div>
        )}
      </div>

      <div className="flex gap-4">
        <div className="px-6 py-3 bg-slate-950/80 rounded-full border border-white/10 backdrop-blur-md flex items-center gap-4">
           <span className="text-[9px] uppercase font-bold text-slate-500 tracking-widest">Score</span>
           <span className="text-xl font-mono text-cyan-400 tracking-widest">{score.toString().padStart(5, '0')}</span>
        </div>
        <div className="px-6 py-3 bg-slate-950/80 rounded-full border border-white/10 backdrop-blur-md flex items-center gap-4">
           <span className="text-[9px] uppercase font-bold text-slate-500 tracking-widest">Best</span>
           <span className="text-xl font-mono text-purple-400 tracking-widest">01050</span>
        </div>
      </div>
    </div>
  );
};

