/**
 * The 8 evidence-based practices — ported verbatim from
 * design-reference/src/app/components/SessionBrowser.tsx.
 */
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type SessionCategory =
  | 'attention'
  | 'awareness'
  | 'physiological'
  | 'social';

export interface Session {
  id: string;
  name: string;
  duration: number; // minutes
  category: SessionCategory;
  description: string;
  mechanism: string;
  evidence: string;
  difficulty: Difficulty;
}

export const sessions: Session[] = [
  {
    id: 'focused-attention',
    name: 'Focused Attention',
    duration: 10,
    category: 'attention',
    description:
      'Sustained focus on a single object (e.g., breath). When mind wanders, return attention.',
    mechanism:
      'Enhances dorsolateral prefrontal cortex activity; improves executive function and attention control.',
    evidence:
      'Tang et al., 2015 - 5 days of 20min practice improved attention and reduced stress hormones.',
    difficulty: 'beginner',
  },
  {
    id: 'body-scan',
    name: 'Body Scan',
    duration: 15,
    category: 'awareness',
    description:
      'Systematic attention to physical sensations throughout the body, from toes to head.',
    mechanism:
      'Increases interoceptive awareness via insula activation; reduces chronic pain perception.',
    evidence:
      'Kabat-Zinn, 1982 - 90% of chronic pain patients reported improved pain management.',
    difficulty: 'beginner',
  },
  {
    id: 'open-monitoring',
    name: 'Open Monitoring',
    duration: 15,
    category: 'awareness',
    description:
      'Non-reactive observation of whatever arises in awareness without focusing on specific objects.',
    mechanism:
      'Develops meta-cognitive awareness; modulates default mode network activity.',
    evidence:
      'Lutz et al., 2008 - Increased gamma-wave synchrony in long-term practitioners.',
    difficulty: 'intermediate',
  },
  {
    id: 'box-breathing',
    name: 'Box Breathing',
    duration: 5,
    category: 'physiological',
    description: '4-count pattern: Inhale 4, Hold 4, Exhale 4, Hold 4. Repeat.',
    mechanism:
      'Activates parasympathetic nervous system via vagal nerve stimulation; reduces cortisol.',
    evidence:
      'Russo et al., 2017 - Slow breathing (6 breaths/min) increases HRV and reduces anxiety.',
    difficulty: 'beginner',
  },
  {
    id: 'loving-kindness',
    name: 'Compassion Practice',
    duration: 12,
    category: 'social',
    description:
      'Directed well-wishing toward self and others. Not spiritual—prosocial emotion training.',
    mechanism:
      'Activates reward circuits and social cognition networks; increases positive affect.',
    evidence:
      'Klimecki et al., 2013 - Compassion training increased positive emotions in response to suffering.',
    difficulty: 'intermediate',
  },
  {
    id: 'noting',
    name: 'Mental Noting',
    duration: 10,
    category: 'attention',
    description:
      'Label mental events as they arise ("thinking," "feeling," "hearing") without elaboration.',
    mechanism:
      'Develops cognitive defusion; reduces rumination via reduced PCC/mPFC coupling.',
    evidence:
      'Brewer et al., 2011 - Decreased posterior cingulate cortex activity in experienced meditators.',
    difficulty: 'intermediate',
  },
  {
    id: 'coherent-breathing',
    name: 'Coherent Breathing',
    duration: 8,
    category: 'physiological',
    description:
      'Breathe at ~5.5 breaths per minute to maximize heart rate variability.',
    mechanism:
      'Optimizes autonomic balance; enhances baroreflex sensitivity and HRV.',
    evidence:
      'Lehrer et al., 2000 - HRV biofeedback reduces anxiety and improves respiratory function.',
    difficulty: 'beginner',
  },
  {
    id: 'choiceless-awareness',
    name: 'Choiceless Awareness',
    duration: 20,
    category: 'awareness',
    description:
      'Pure observation without categorization, judgment, or manipulation of experience.',
    mechanism:
      'Reduces conceptual processing; promotes present-moment awareness.',
    evidence:
      'Vago & Silbersweig, 2012 - Modulates self-referential processing networks.',
    difficulty: 'advanced',
  },
];

export const defaultSession: Session = sessions[0];

export function getSessionById(id: string | undefined): Session | undefined {
  if (!id) return undefined;
  return sessions.find((s) => s.id === id);
}
