'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

// 游戏常量
const GRID_SIZE = 20
const CELL_SIZE = 20
const INITIAL_SPEED = 150
const MIN_SPEED = 50
const SPEED_INCREMENT = 2  // 减小速度增量，让难度递增更缓慢

// 方向枚举
enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
}

// 坐标类型
type Position = {
  x: number
  y: number
}

export default function SnakeGame() {
  // 游戏状态
  const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 10 }])
  const [food, setFood] = useState<Position>({ x: 5, y: 5 })
  const [direction, setDirection] = useState<Direction>(Direction.RIGHT)
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const [speed, setSpeed] = useState(INITIAL_SPEED)
  const [isPaused, setIsPaused] = useState(false)
  const [gameStarted, setGameStarted] = useState(false) // 新增游戏开始状态
  const [touchStart, setTouchStart] = useState<Position | null>(null)
  
  // 使用useRef来跟踪最新的snake和食物位置
  const snakeRef = useRef(snake);
  const foodRef = useRef<Position>(food);
  
  useEffect(() => {
    snakeRef.current = snake;
  }, [snake]);
  
  useEffect(() => {
    foodRef.current = food;
  }, [food]);

  // 生成随机食物位置
  const generateFood = useCallback((): Position => {
    let newFood: Position;
    let attempts = 0; // 限制尝试次数以避免无限循环
    
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      attempts++;
      
      // 如果尝试次数过多，可能游戏区域已满，直接返回当前位置
      if (attempts > GRID_SIZE * GRID_SIZE * 2) {
        break;
      }
    } while (snakeRef.current.some(segment => segment.x === newFood.x && segment.y === newFood.y));

    return newFood;
  }, [])

  // 初始化游戏
  const initGame = useCallback(() => {
    setSnake([{ x: 10, y: 10 }])
    setFood(generateFood())
    setDirection(Direction.RIGHT)
    setGameOver(false)
    setScore(0)
    setSpeed(INITIAL_SPEED)
    setIsPaused(false)
  }, [generateFood])

  // 处理键盘输入
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // 如果游戏未开始，空格键开始游戏
    if (!gameStarted) {
      if (e.key === ' ' || e.key === 'Enter') {
        initGame();
        setGameStarted(true);
        setIsPaused(false);
      }
      return;
    }

    // 暂停/继续游戏
    if (e.key === ' ') {
      setIsPaused(prev => !prev)
      return
    }

    // 重新开始游戏
    if (e.key === 'r' || e.key === 'R') {
      initGame()
      setGameStarted(true);
      return
    }

    // 只有在游戏进行中才响应方向键
    if (gameOver || isPaused) return

    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (direction !== Direction.DOWN) setDirection(Direction.UP)
        break
      case 'ArrowDown':
      case 's':
      case 'S':
        if (direction !== Direction.UP) setDirection(Direction.DOWN)
        break
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (direction !== Direction.RIGHT) setDirection(Direction.LEFT)
        break
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (direction !== Direction.LEFT) setDirection(Direction.RIGHT)
        break
    }
  }, [direction, gameOver, isPaused, initGame, gameStarted])

  // 处理触摸开始
  const handleTouchStart = (e: React.TouchEvent) => {
    if (typeof window !== 'undefined') {
      const touch = e.touches[0]
      setTouchStart({ x: touch.clientX, y: touch.clientY })
    }
  }

  // 处理触摸结束
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart || gameOver || isPaused || typeof window === 'undefined') return

    const touch = e.changedTouches[0]
    const deltaX = touch.clientX - touchStart.x
    const deltaY = touch.clientY - touchStart.y

    // 判断滑动方向
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      // 水平滑动
      if (deltaX > 0 && direction !== Direction.LEFT) {
        setDirection(Direction.RIGHT)
      } else if (deltaX < 0 && direction !== Direction.RIGHT) {
        setDirection(Direction.LEFT)
      }
    } else {
      // 垂直滑动
      if (deltaY > 0 && direction !== Direction.UP) {
        setDirection(Direction.DOWN)
      } else if (deltaY < 0 && direction !== Direction.DOWN) {
        setDirection(Direction.UP)
      }
    }

    setTouchStart(null)
  }

  // 游戏主循环
  useEffect(() => {
    if (!gameStarted || gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = { ...prevSnake[0] }

        // 根据方向移动蛇头
        switch (direction) {
          case Direction.UP:
            head.y -= 1
            break
          case Direction.DOWN:
            head.y += 1
            break
          case Direction.LEFT:
            head.x -= 1
            break
          case Direction.RIGHT:
            head.x += 1
            break
        }

        // 检查是否撞墙
        if (
          head.x < 0 ||
          head.x >= GRID_SIZE ||
          head.y < 0 ||
          head.y >= GRID_SIZE
        ) {
          setGameOver(true)
          return prevSnake
        }

        // 检查是否撞到自己
        if (prevSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
          setGameOver(true)
          return prevSnake
        }

        const newSnake = [head, ...prevSnake]

        // 检查是否吃到食物
        if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
          // 增加分数
          setScore(prev => prev + 10)
          // 生成新食物
          setFood(generateFood())
          // 增加速度
          setSpeed(prev => Math.max(MIN_SPEED, prev - SPEED_INCREMENT))
        } else {
          // 移除蛇尾
          newSnake.pop()
        }

        return newSnake
      })
    }

    const gameInterval = setInterval(moveSnake, speed)
    return () => clearInterval(gameInterval)
  }, [direction, gameOver, isPaused, speed, generateFood, gameStarted]) // 移除了food依赖

  // 添加键盘事件监听器
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (typeof window !== 'undefined') {
        handleKeyDown(e)
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', handle)
      return () => {
        window.removeEventListener('keydown', handle)
      }
    }
  }, [handleKeyDown])

  // 初始化游戏
  const startGame = useCallback(() => {
    initGame();
    setGameStarted(true);
    setIsPaused(false);
  }, [initGame]);

  // 初始化游戏但不自动开始
  useEffect(() => {
    // 初始化食物位置
    setFood(generateFood());
  }, [generateFood]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white p-4">
      <h1 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
        贪吃蛇游戏
      </h1>
      
      <div className="mb-4 flex justify-between w-full max-w-md">
        <div className="text-xl font-semibold">得分: <span className="text-yellow-400">{score}</span></div>
        <div className="text-xl font-semibold">速度: <span className="text-red-400">{Math.round((INITIAL_SPEED - speed + MIN_SPEED) / SPEED_INCREMENT) + 1}</span></div>
      </div>
      
      <div 
        className="relative bg-black rounded-lg border-4 border-gray-700 shadow-2xl"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* 游戏网格 */}
        <div 
          className="grid gap-0"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, ${CELL_SIZE}px)`,
            width: GRID_SIZE * CELL_SIZE,
            height: GRID_SIZE * CELL_SIZE,
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
            const x = index % GRID_SIZE
            const y = Math.floor(index / GRID_SIZE)
            const isSnake = gameStarted ? snake.some(segment => segment.x === x && segment.y === y) : (x === 10 && y === 10) // 初始蛇头位置
            const isHead = gameStarted ? (snake[0]?.x === x && snake[0]?.y === y) : (x === 10 && y === 10) // 初始蛇头位置
            const isFood = food.x === x && food.y === y
            
            let cellClass = 'w-full h-full '
            
            if (isHead) {
              cellClass += 'bg-gradient-to-br from-green-400 to-green-600 rounded-sm'
            } else if (isSnake) {
              cellClass += 'bg-gradient-to-br from-green-500 to-green-700 rounded-sm'
            } else if (isFood) {
              cellClass += 'bg-gradient-to-br from-red-500 to-red-700 rounded-full animate-pulse'
            } else {
              // 创建棋盘格效果
              const isEvenCell = (x + y) % 2 === 0
              cellClass += isEvenCell ? 'bg-gray-900' : 'bg-gray-800'
            }
            
            return <div key={index} className={cellClass} />
          })}
        </div>
        
        {/* 游戏结束遮罩 */}
        {gameOver && (
          <div className="absolute inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center rounded-lg">
            <h2 className="text-3xl font-bold text-red-500 mb-4">游戏结束!</h2>
            <p className="text-xl mb-2">最终得分: <span className="text-yellow-400">{score}</span></p>
            <button
              onClick={initGame}
              className="mt-4 px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold rounded-full hover:from-green-600 hover:to-blue-600 transition-all transform hover:scale-105 shadow-lg"
            >
              重新开始 (R)
            </button>
          </div>
        )}
        
        {/* 暂停遮罩 */}
        {isPaused && !gameOver && gameStarted && (
          <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center rounded-lg">
            <div className="text-3xl font-bold text-yellow-400">已暂停</div>
          </div>
        )}
        
        {/* 游戏开始遮罩 */}
        {!gameStarted && !gameOver && (
          <div className="absolute inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center rounded-lg">
            <h2 className="text-3xl font-bold text-green-500 mb-4">贪吃蛇游戏</h2>
            <p className="text-xl text-white mb-6 text-center px-4">准备开始挑战高分!</p>
            <button
              onClick={startGame}
              className="px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold rounded-full hover:from-green-600 hover:to-blue-600 transition-all transform hover:scale-105 shadow-lg"
            >
              开始游戏
            </button>
            <p className="mt-6 text-gray-300 text-center">或按空格键开始</p>
          </div>
        )}
      </div>
      
      {/* 控制说明 */}
      <div className="mt-6 text-center">
        <div className="mb-2">
          <span className="font-semibold">PC 控制:</span> 方向键 或 WASD 移动, 空格 暂停, R 重新开始
        </div>
        <div>
          <span className="font-semibold">移动端:</span> 滑动屏幕控制方向
        </div>
      </div>
      
      {/* 游戏控制按钮 */}
      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        {!gameStarted ? (
          <button
            onClick={startGame}
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold rounded-full hover:from-green-600 hover:to-blue-600 transition-all transform hover:scale-105 shadow-lg"
          >
            开始游戏
          </button>
        ) : (
          <>
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-full hover:from-yellow-600 hover:to-orange-600 transition-all transform hover:scale-105 shadow-lg"
            >
              {isPaused ? '继续' : '暂停'} (空格)
            </button>
            <button
              onClick={initGame}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold rounded-full hover:from-purple-600 hover:to-indigo-600 transition-all transform hover:scale-105 shadow-lg"
            >
              重新开始 (R)
            </button>
          </>
        )}
      </div>
    </div>
  )
}