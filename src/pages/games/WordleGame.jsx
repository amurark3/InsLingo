import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { useTranslation } from 'react-i18next';

const WORD_LENGTH = 5;
const MAX_GUESSES = 6;
const TARGET_WORD = 'CLAIM'; // Static for demo context

export default function WordleGame() {
  const { addXP } = useUser();
  const { t } = useTranslation();
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameOver) {return;}

      if (e.key === 'Enter') {
        if (currentGuess.length === WORD_LENGTH) {
          const newGuesses = [...guesses, currentGuess.toUpperCase()];
          setGuesses(newGuesses);
          setCurrentGuess('');
          
          if (currentGuess.toUpperCase() === TARGET_WORD) {
            setWon(true);
            setGameOver(true);
            addXP(200); // Reward for correct Wordle!
          } else if (newGuesses.length >= MAX_GUESSES) {
            setGameOver(true);
          }
        }
      } else if (e.key === 'Backspace') {
        setCurrentGuess(prev => prev.slice(0, -1));
      } else if (/^[A-Za-z]$/.test(e.key) && currentGuess.length < WORD_LENGTH) {
        setCurrentGuess(prev => prev + e.key.toUpperCase());
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentGuess, guesses, gameOver]);

  const getLetterStatus = (letter, i, _guess) => {
    if (TARGET_WORD[i] === letter) {return 'bg-emerald-500 text-white border-emerald-600';}
    if (TARGET_WORD.includes(letter)) {return 'bg-amber-500 text-white border-amber-600';}
    return 'bg-slate-300 dark:bg-slate-800 border-slate-400 dark:border-slate-700';
  };

  return (
    <div className="max-w-xl mx-auto space-y-6 pt-4 animate-in fade-in flex flex-col min-h-[85vh]">
      <div className="flex items-center justify-between pb-4 border-b">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">🟩 InsWordle</h2>
          <p className="text-muted-foreground mt-1">{t('games.wordle')}</p>
        </div>
        <Button variant="outline" asChild><Link to="/dashboard"><ArrowLeft className="h-4 w-4 mr-2" /> Back</Link></Button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Game Grid */}
        <div className="grid grid-rows-6 gap-2 mb-8">
          {Array.from({ length: MAX_GUESSES }).map((_row, rowIndex) => {
            const isCurrentRow = rowIndex === guesses.length;
            const guess = isCurrentRow ? currentGuess : guesses[rowIndex];
            const isCompleted = rowIndex < guesses.length;

            return (
              <div key={rowIndex} className="grid grid-cols-5 gap-2">
                {Array.from({ length: WORD_LENGTH }).map((_col, colIndex) => {
                  const letter = guess?.[colIndex] || '';
                  const statusClass = isCompleted 
                    ? getLetterStatus(letter, colIndex, guess) 
                    : letter ? 'border-primary' : 'border-border';
                    
                  return (
                    <motion.div
                      key={colIndex}
                      initial={false}
                      animate={isCompleted ? { rotateX: 360 } : {}}
                      transition={{ delay: colIndex * 0.1, duration: 0.5 }}
                      className={`w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center text-2xl font-bold border-2 rounded-lg uppercase ${statusClass}`}
                    >
                      {letter}
                    </motion.div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {gameOver && (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full">
            <Card className={won ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200' : 'bg-rose-50 dark:bg-rose-950/20 border-rose-200'}>
              <CardContent className="p-6 text-center">
                <h3 className={`text-2xl font-bold mb-2 ${won ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
                  {won ? 'Splendid!' : 'Next time!'}
                </h3>
                <p className="text-lg">The word was: <strong className="tracking-widest">{TARGET_WORD}</strong></p>
                <div className="mt-4 p-4 rounded bg-white dark:bg-background border text-left">
                  <p className="font-bold text-primary">A formal request to your insurance company for payment based on the terms of your insurance policy.</p>
                </div>
                <Button className="mt-6 w-full text-lg py-6" asChild>
                  <Link to={`/lesson?focus=${TARGET_WORD}`}>Take Related Lesson</Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Keyboard Modal (Static visual for now, handling physical keys) */}
      {!gameOver && (
        <div className="w-full flex flex-col gap-2 opacity-80 pointer-events-none select-none">
           <p className="text-center text-sm font-medium text-muted-foreground">Type letters to guess...</p>
        </div>
      )}

    </div>
  );
}
