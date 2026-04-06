import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Volume2, VolumeX, CheckCircle2, XCircle } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import lessonData from '../../data/lessons.json';

const useElevenLabs = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioObj, setAudioObj] = useState(null);

  const playAudio = async (text, language = 'en') => {
    // If we're already playing, just stop it
    if (isPlaying && audioObj) {
      audioObj.pause();
      setIsPlaying(false);
      return;
    }

    const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY;
    if (!apiKey) {
      // eslint-disable-next-line no-console
      console.warn("ElevenLabs API Key missing! Check your .env file.");
      // Fallback to browser TTS
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'en' ? 'en-US' : 'es-ES';
      speechSynthesis.speak(utterance);
      return;
    }

    // Default Rachel voice for ElevenLabs
    const voiceId = "21m00Tcm4TlvDq8ikWAM"; 

    setIsPlaying(true);
    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': apiKey,
        },
        body: JSON.stringify({
          text: text,
          model_id: "eleven_multilingual_v2",
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75
          }
        }),
      });

      if (!response.ok) {throw new Error("ElevenLabs API Error");}

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      
      setAudioObj(audio);
      audio.play();

      audio.onended = () => {
        setIsPlaying(false);
        URL.revokeObjectURL(audioUrl);
      };
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(err);
      setIsPlaying(false);
    }
  };

  return { playAudio, isPlaying };
};

export default function Lesson() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { playAudio, isPlaying } = useElevenLabs();
  const { addXP } = useUser();
  const { t, i18n } = useTranslation();
  const [step, setStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [status, setStatus] = useState('idle'); // idle, correct, wrong

  const lessonId = searchParams.get('id') || 'auto-basics';
  const lesson = lessonData[lessonId] || lessonData['auto-basics'];
  const steps = lesson.steps;

  const currentStep = steps[step];

  // Extract correct language string based on i18n context
  const lang = i18n.language === 'es' ? 'es' : 'en';
  const stepText = currentStep.text[lang] || currentStep.text['en'];

  // Auto-play narration on new step
  useEffect(() => {
    playAudio(stepText);
  }, [step]); // eslint-disable-line

  const handleCheck = () => {
    if (currentStep.type === 'info') {
      goNext();
      return;
    }
    
    if (selectedOption !== null) {
      const isCorrect = currentStep.options.find(o => o.id === selectedOption)?.isCorrect;
      if (isCorrect) {
        setStatus('correct');
        // Play correct feedback sound
      } else {
        setStatus('wrong');
        // Play wrong feedback buzz
      }
    }
  };

  const goNext = () => {
    setStatus('idle');
    setSelectedOption(null);
    if (step < steps.length - 1) {
      setStep(s => s + 1);
    } else {
      // Lesson Complete
      addXP(150); // Give user XP in backend!
      navigate('/dashboard');
    }
  };

  return (
    <div className="max-w-2xl mx-auto min-h-[70vh] flex flex-col pt-8">
      {/* Progress Bar Header */}
      <div className="flex items-center space-x-4 mb-8">
        <Button variant="ghost" onClick={() => navigate('/dashboard')}>X</Button>
        <Progress value={((step) / steps.length) * 100} className="h-3" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="flex-1 flex flex-col justify-center space-y-8"
        >
          {/* Question / Text Prompts */}
          <div>
            <h2 className="text-3xl font-bold leading-tight flex items-start">
              <Button 
                variant="ghost" 
                size="icon" 
                className={`mr-3 hover:bg-transparent ${isPlaying ? 'text-primary' : 'text-muted-foreground'}`}
                onClick={() => playAudio(stepText)}
              >
                {isPlaying ? <Volume2 className="h-8 w-8 animate-pulse" /> : <VolumeX className="h-8 w-8" />}
              </Button>
              {stepText}
            </h2>
          </div>

          {/* Options */}
          {currentStep.type === 'quiz' && (
            <div className="grid grid-cols-1 gap-4 mt-8">
              {currentStep.options.map(opt => (
                <Card 
                  key={opt.id} 
                  className={`cursor-pointer transition-colors border-2 hover:border-primary/50 ${selectedOption === opt.id ? 'border-primary bg-primary/5' : 'border-border'}`}
                  onClick={() => status === 'idle' && setSelectedOption(opt.id)}
                >
                  <CardContent className="p-4 flex items-center justify-between text-lg font-medium">
                    {opt.text[lang] || opt.text['en']}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Footer Feedback Area */}
      <div className="mt-auto pt-8 border-t border-border sticky bottom-0 bg-background/95 backdrop-blur z-10 pb-8 flex justify-between items-center">
        {status === 'idle' ? (
          <>
            <div className="hidden sm:block text-muted-foreground font-medium">Take your time.</div>
            <Button 
              className="w-full sm:w-auto px-12 py-6 text-lg" 
              disabled={currentStep.type === 'quiz' && !selectedOption}
              onClick={handleCheck}
            >
              {currentStep.type === 'info' ? 'Continue' : 'Check Answer'}
            </Button>
          </>
        ) : (
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center space-x-3">
              {status === 'correct' ? (
                <>
                  <CheckCircle2 className="text-emerald-500 w-10 h-10" />
                  <span className="text-xl font-bold text-emerald-500">Correct!</span>
                </>
              ) : (
                <>
                  <XCircle className="text-rose-500 w-10 h-10" />
                  <span className="text-xl font-bold text-rose-500">Not quite...</span>
                </>
              )}
            </div>
            <Button className={`px-12 py-6 text-lg ${status === 'correct' ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-rose-500 hover:bg-rose-600'}`} onClick={goNext}>
              Continue
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
