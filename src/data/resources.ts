/**
 * Research library content — ported verbatim from
 * design-reference/src/app/components/Resources.tsx.
 */

export interface Study {
  title: string;
  authors: string;
  journal: string;
  findings: string;
  link: string;
}

export interface QA {
  q: string;
  a: string;
}

export interface Guidance {
  topic: string;
  content: string;
}

export interface Book {
  title: string;
  author: string;
  description: string;
}

export const keyStudies: Study[] = [
  {
    title:
      'Mindfulness practice leads to increases in regional brain gray matter density',
    authors: 'Hölzel et al., 2011',
    journal: 'Psychiatry Research: Neuroimaging',
    findings:
      'Eight weeks of MBSR increased gray matter in hippocampus and decreased it in amygdala.',
    link: 'DOI: 10.1016/j.pscychresns.2010.08.006',
  },
  {
    title:
      'Meditation experience is associated with increased cortical thickness',
    authors: 'Lazar et al., 2005',
    journal: 'NeuroReport',
    findings:
      'Meditation practitioners showed increased cortical thickness in prefrontal cortex and insula.',
    link: 'DOI: 10.1097/00001756-200511280-00017',
  },
  {
    title:
      'Short-term meditation training improves attention and self-regulation',
    authors: 'Tang et al., 2007',
    journal: 'Proceedings of the National Academy of Sciences',
    findings:
      '5 days of 20-minute practice improved attention, reduced stress, and increased immunoreactivity.',
    link: 'DOI: 10.1073/pnas.0707678104',
  },
  {
    title:
      'Mindfulness meditation reduces pain through multiple brain mechanisms',
    authors: 'Zeidan et al., 2011',
    journal: 'Journal of Neuroscience',
    findings:
      'Meditation reduced pain intensity by 40% and unpleasantness by 57% via orbitofrontal cortex.',
    link: 'DOI: 10.1523/JNEUROSCI.5791-10.2011',
  },
];

export const neuroscienceFaq: QA[] = [
  {
    q: 'what_changes_in_brain()',
    a: 'Neuroplastic changes in several regions: (1) Increased gray matter density in hippocampus (memory/learning) and prefrontal cortex (executive function), (2) Decreased amygdala volume and reactivity (threat response), (3) Enhanced connectivity between prefrontal cortex and limbic regions (emotion regulation), (4) Altered default mode network (DMN) activity, reducing self-referential thinking and rumination.',
  },
  {
    q: 'time_until_measurable_effects()',
    a: 'Timeline varies by measure: (1) Acute effects (single session): HRV increase, cortisol decrease, attention improvement, (2) Short-term (2-4 weeks): Improved emotion regulation, reduced anxiety symptoms, (3) Medium-term (8 weeks): Structural brain changes visible on MRI, (4) Long-term (years): Sustained changes in trait characteristics, not just states.',
  },
  {
    q: 'why_focus_on_breath()',
    a: "The breath is an anchor for attention training because: (1) It's always present and portable, (2) It has a physical component (interoception) that's easy to detect, (3) Respiratory-cardiac coupling creates biofeedback, (4) Slow breathing activates parasympathetic nervous system via vagal tone, (5) It provides a concrete object for meta-awareness practice.",
  },
  {
    q: 'mechanism_for_stress_reduction()',
    a: 'Multiple pathways: (1) HPA axis regulation: Reduced cortisol response to stressors, (2) Autonomic balance: Increased parasympathetic (rest-digest) relative to sympathetic (fight-flight), (3) Amygdala downregulation: Reduced threat sensitivity and reactivity, (4) Improved emotion regulation: Enhanced prefrontal inhibition of limbic responses, (5) Reduced rumination: Decreased DMN activity and cognitive fusion.',
  },
  {
    q: 'different_from_just_relaxing()',
    a: 'Yes, crucially different: Relaxation induces temporary state changes (e.g., muscle tension reduction). Meditation is skill training that produces: (1) Enhanced meta-cognitive awareness (noticing thoughts as thoughts), (2) Improved attention control and executive function, (3) Structural brain changes that persist beyond practice sessions, (4) Trait-level changes in emotional reactivity and well-being. Think of it as "attention weightlifting" rather than passive relaxation.',
  },
  {
    q: 'what_about_placebo_effect()',
    a: 'Valid concern. Evidence for real effects: (1) Active control studies show meditation outperforms comparable time in other activities, (2) Neuroimaging shows specific brain changes that match predicted mechanisms, (3) Dose-response relationships (more practice = larger effects), (4) Meditation-naive participants show benefits, ruling out expectation alone, (5) Physiological measures (HRV, cortisol) change independently of subjective beliefs. That said, expectancy likely enhances effects—which is fine.',
  },
];

export const practicalGuidance: Guidance[] = [
  {
    topic: 'starting_from_zero()',
    content:
      "Begin with 5-10 minutes daily. Research shows consistency matters more than duration. Use a specific time and location to leverage habit formation mechanisms (context-dependent learning). Expect mind-wandering—that's normal and actually provides the training stimulus when you notice and return.",
  },
  {
    topic: 'common_failure_modes()',
    content:
      '(1) Expecting immediate dramatic results—realistic timeline is 4-8 weeks. (2) "Doing it wrong" anxiety—if you\'re noticing distractions, you\'re doing it right. (3) Irregular practice—missing days breaks habit formation. (4) Comparing to others—individual variation is high. (5) Goal obsession—ironically, trying too hard to relax creates tension.',
  },
  {
    topic: 'optimize_practice()',
    content:
      'Based on research: (1) Morning practice may be easier (fewer competing demands, lower cognitive load). (2) Guided sessions help beginners maintain focus. (3) Track metrics (this app) to leverage motivation. (4) Start with focused attention before open monitoring (progressive skill building). (5) Gradual duration increase (prevent burnout). (6) Mix techniques to target different mechanisms.',
  },
  {
    topic: 'expected_benefits_timeline()',
    content:
      'Realistic timeline: Week 1-2: Possible acute effects (temporary calm after sessions, slight sleep improvement). Week 3-4: Starting to notice patterns in thoughts/emotions. Week 5-8: Measurable improvements in attention, emotion regulation, stress response. Month 3+: Trait-level changes becoming apparent. Month 6+: Structural brain changes on neuroimaging.',
  },
];

export const books: Book[] = [
  {
    title: 'The Mind Illuminated',
    author: 'John Yates (Culadasa)',
    description:
      'Neuroscientist and meditation teacher combines cognitive science with practice instructions. Highly systematic.',
  },
  {
    title: 'Why Buddhism is True',
    author: 'Robert Wright',
    description:
      'Evolutionary psychologist examines meditation through lens of evolutionary psychology and cognitive science.',
  },
  {
    title: 'Altered Traits',
    author: 'Daniel Goleman & Richard Davidson',
    description:
      'Comprehensive review of meditation research by leading neuroscientists. Separates hype from evidence.',
  },
  {
    title: 'The Relaxation Response',
    author: 'Herbert Benson',
    description:
      "Harvard cardiologist's research on meditation's physiological effects. Clinical perspective.",
  },
];
