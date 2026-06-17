import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Brain, Heart, Focus, Waves } from 'lucide-react';

interface Session {
  id: string;
  name: string;
  duration: number;
  category: string;
  description: string;
  mechanism: string;
  evidence: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

interface SessionBrowserProps {
  onSelectSession: (session: Session) => void;
}

const sessions: Session[] = [
  {
    id: 'focused-attention',
    name: 'Focused Attention',
    duration: 10,
    category: 'attention',
    description: 'Sustained focus on a single object (e.g., breath). When mind wanders, return attention.',
    mechanism: 'Enhances dorsolateral prefrontal cortex activity; improves executive function and attention control.',
    evidence: 'Tang et al., 2015 - 5 days of 20min practice improved attention and reduced stress hormones.',
    difficulty: 'beginner',
  },
  {
    id: 'body-scan',
    name: 'Body Scan',
    duration: 15,
    category: 'awareness',
    description: 'Systematic attention to physical sensations throughout the body, from toes to head.',
    mechanism: 'Increases interoceptive awareness via insula activation; reduces chronic pain perception.',
    evidence: 'Kabat-Zinn, 1982 - 90% of chronic pain patients reported improved pain management.',
    difficulty: 'beginner',
  },
  {
    id: 'open-monitoring',
    name: 'Open Monitoring',
    duration: 15,
    category: 'awareness',
    description: 'Non-reactive observation of whatever arises in awareness without focusing on specific objects.',
    mechanism: 'Develops meta-cognitive awareness; modulates default mode network activity.',
    evidence: 'Lutz et al., 2008 - Increased gamma-wave synchrony in long-term practitioners.',
    difficulty: 'intermediate',
  },
  {
    id: 'box-breathing',
    name: 'Box Breathing',
    duration: 5,
    category: 'physiological',
    description: '4-count pattern: Inhale 4, Hold 4, Exhale 4, Hold 4. Repeat.',
    mechanism: 'Activates parasympathetic nervous system via vagal nerve stimulation; reduces cortisol.',
    evidence: 'Russo et al., 2017 - Slow breathing (6 breaths/min) increases HRV and reduces anxiety.',
    difficulty: 'beginner',
  },
  {
    id: 'loving-kindness',
    name: 'Compassion Practice',
    duration: 12,
    category: 'social',
    description: 'Directed well-wishing toward self and others. Not spiritual—prosocial emotion training.',
    mechanism: 'Activates reward circuits and social cognition networks; increases positive affect.',
    evidence: 'Klimecki et al., 2013 - Compassion training increased positive emotions in response to suffering.',
    difficulty: 'intermediate',
  },
  {
    id: 'noting',
    name: 'Mental Noting',
    duration: 10,
    category: 'attention',
    description: 'Label mental events as they arise ("thinking," "feeling," "hearing") without elaboration.',
    mechanism: 'Develops cognitive defusion; reduces rumination via reduced PCC/mPFC coupling.',
    evidence: 'Brewer et al., 2011 - Decreased posterior cingulate cortex activity in experienced meditators.',
    difficulty: 'intermediate',
  },
  {
    id: 'coherent-breathing',
    name: 'Coherent Breathing',
    duration: 8,
    category: 'physiological',
    description: 'Breathe at ~5.5 breaths per minute to maximize heart rate variability.',
    mechanism: 'Optimizes autonomic balance; enhances baroreflex sensitivity and HRV.',
    evidence: 'Lehrer et al., 2000 - HRV biofeedback reduces anxiety and improves respiratory function.',
    difficulty: 'beginner',
  },
  {
    id: 'choiceless-awareness',
    name: 'Choiceless Awareness',
    duration: 20,
    category: 'awareness',
    description: 'Pure observation without categorization, judgment, or manipulation of experience.',
    mechanism: 'Reduces conceptual processing; promotes present-moment awareness.',
    evidence: 'Vago & Silbersweig, 2012 - Modulates self-referential processing networks.',
    difficulty: 'advanced',
  },
];

const categoryIcons: Record<string, typeof Brain> = {
  attention: Focus,
  awareness: Brain,
  physiological: Heart,
  social: Waves,
};

const difficultyColors: Record<string, string> = {
  beginner: 'bg-[#9ece6a] text-[#1a1b26] border-[#9ece6a]',
  intermediate: 'bg-[#e0af68] text-[#1a1b26] border-[#e0af68]',
  advanced: 'bg-[#f7768e] text-[#1a1b26] border-[#f7768e]',
};

export function SessionBrowser({ onSelectSession }: SessionBrowserProps) {
  return (
    <div className="space-y-4">
      <div className="border-l-2 border-[#bb9af7] pl-3">
        <h2 className="text-lg font-semibold text-[#bb9af7] mb-1">
          &gt; practice.list()
        </h2>
        <p className="text-xs text-[#a9b1d6]">
          <span className="text-[#565f89]">/*</span> Evidence-based techniques. Peer-reviewed research. No mysticism. <span className="text-[#565f89]">*/</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {sessions.map((session) => {
          const Icon = categoryIcons[session.category];
          return (
            <Card key={session.id} className="border-[#414868] hover:border-[#7aa2f7] transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className="size-4 text-[#7aa2f7]" />
                    <CardTitle className="text-sm font-mono text-[#c0caf5]">{session.name}</CardTitle>
                  </div>
                  <Badge className={`${difficultyColors[session.difficulty]} text-xs font-mono`}>
                    {session.difficulty}
                  </Badge>
                </div>
                <CardDescription className="flex items-center gap-2 text-xs font-mono text-[#565f89]">
                  <span>{session.duration}min</span>
                  <span>•</span>
                  <span>{session.category}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2.5">
                <div>
                  <p className="text-xs text-[#a9b1d6] font-mono leading-relaxed">{session.description}</p>
                </div>
                
                <div className="space-y-2 text-xs font-mono">
                  <div className="border-l-2 border-[#7dcfff] pl-2">
                    <span className="text-[#7dcfff]">mechanism:</span>
                    <p className="text-[#a9b1d6] text-xs leading-relaxed">{session.mechanism}</p>
                  </div>
                  <div className="border-l-2 border-[#9ece6a] pl-2">
                    <span className="text-[#9ece6a]">evidence:</span>
                    <p className="text-[#565f89] text-xs italic leading-relaxed">{session.evidence}</p>
                  </div>
                </div>

                <Button 
                  onClick={() => onSelectSession(session)} 
                  className="w-full mt-2 font-mono text-xs"
                  variant="outline"
                  size="sm"
                >
                  → execute({session.duration}min)
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}