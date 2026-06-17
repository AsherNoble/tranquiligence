import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Progress } from '@/app/components/ui/progress';
import { Play, Pause, X, RotateCcw } from 'lucide-react';

interface Session {
  id: string;
  name: string;
  duration: number;
  category: string;
  description: string;
  mechanism: string;
  evidence: string;
  difficulty: string;
}

interface MeditationTimerProps {
  session: Session;
  onComplete: (duration: number) => void;
  onCancel: () => void;
}

export function MeditationTimer({ session, onComplete, onCancel }: MeditationTimerProps) {
  const [timeLeft, setTimeLeft] = useState(session.duration * 60); // Convert to seconds
  const [isRunning, setIsRunning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const totalSeconds = session.duration * 60;
  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0 && hasStarted) {
      const actualDuration = Math.round((totalSeconds - timeLeft) / 60);
      onComplete(actualDuration);
    }
  }, [timeLeft, hasStarted, onComplete, totalSeconds]);

  const handlePlayPause = () => {
    if (!hasStarted) {
      setHasStarted(true);
    }
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(totalSeconds);
    setHasStarted(false);
  };

  const handleFinishNow = () => {
    const actualDuration = Math.round((totalSeconds - timeLeft) / 60);
    if (actualDuration > 0) {
      onComplete(actualDuration);
    } else {
      onCancel();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between border-b border-[#414868] pb-3">
        <div>
          <h2 className="text-base font-semibold text-[#7dcfff] font-mono">
            &gt; session.run("{session.name}")
          </h2>
          <p className="text-xs text-[#565f89] font-mono mt-1">
            [{session.duration}min] • {session.category}
          </p>
        </div>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="size-4 text-[#f7768e]" />
        </Button>
      </div>

      <Card className="border-[#414868]">
        <CardHeader>
          <CardTitle className="text-sm font-mono text-[#9ece6a]">// instructions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-xs text-[#a9b1d6] font-mono leading-relaxed">{session.description}</p>
          
          <div className="bg-[#1a1b26] p-3 border border-[#7aa2f7] space-y-2">
            <div>
              <span className="text-xs font-mono text-[#7aa2f7]">neural_mechanism:</span>
              <p className="text-xs text-[#a9b1d6] font-mono leading-relaxed mt-1">{session.mechanism}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-[#7aa2f7] border-2">
        <CardContent className="pt-6">
          <div className="text-center space-y-6">
            <div className="text-7xl font-mono font-light tabular-nums tracking-wide text-[#7dcfff]">
              {formatTime(timeLeft)}
            </div>

            <div className="space-y-2">
              <Progress value={progress} className="h-2" />
              <div className="flex justify-between text-xs font-mono text-[#565f89]">
                <span>[{Math.floor((totalSeconds - timeLeft) / 60)}min elapsed]</span>
                <span>[{Math.floor(timeLeft / 60)}min remaining]</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2">
              <Button
                onClick={handlePlayPause}
                size="sm"
                className="gap-2 font-mono text-xs"
              >
                {isRunning ? (
                  <>
                    <Pause className="size-4" />
                    pause()
                  </>
                ) : (
                  <>
                    <Play className="size-4" />
                    {hasStarted ? 'resume()' : 'start()'}
                  </>
                )}
              </Button>

              <Button
                onClick={handleReset}
                size="sm"
                variant="outline"
                className="gap-2 font-mono text-xs"
              >
                <RotateCcw className="size-4" />
                reset()
              </Button>

              {hasStarted && (
                <Button
                  onClick={handleFinishNow}
                  size="sm"
                  variant="secondary"
                  className="font-mono text-xs"
                >
                  finish()
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {isRunning && (
        <Card className="border-[#e0af68] border-l-4 bg-[#16161e]">
          <CardContent className="pt-4">
            <p className="text-xs text-[#a9b1d6] font-mono leading-relaxed">
              <span className="text-[#e0af68]">NOTE:</span> Mind wandering is normal brain function. 
              When you notice it (and you will), simply return to the practice. 
              This <span className="text-[#7dcfff]">noticing + returning</span> is the actual training mechanism.
            </p>
          </CardContent>
        </Card>
      )}

      <Card className="border-[#414868]">
        <CardHeader>
          <CardTitle className="text-xs font-mono text-[#9ece6a]">// research_context</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-[#565f89] font-mono italic leading-relaxed">{session.evidence}</p>
        </CardContent>
      </Card>
    </div>
  );
}