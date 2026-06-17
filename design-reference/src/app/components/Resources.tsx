import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/app/components/ui/accordion';
import { BookOpen, FlaskConical, Brain, LinkIcon } from 'lucide-react';

export function Resources() {
  const keyStudies = [
    {
      title: 'Mindfulness practice leads to increases in regional brain gray matter density',
      authors: 'Hölzel et al., 2011',
      journal: 'Psychiatry Research: Neuroimaging',
      findings: 'Eight weeks of MBSR increased gray matter in hippocampus and decreased it in amygdala.',
      link: 'DOI: 10.1016/j.pscychresns.2010.08.006',
    },
    {
      title: 'Meditation experience is associated with increased cortical thickness',
      authors: 'Lazar et al., 2005',
      journal: 'NeuroReport',
      findings: 'Meditation practitioners showed increased cortical thickness in prefrontal cortex and insula.',
      link: 'DOI: 10.1097/00001756-200511280-00017',
    },
    {
      title: 'Short-term meditation training improves attention and self-regulation',
      authors: 'Tang et al., 2007',
      journal: 'Proceedings of the National Academy of Sciences',
      findings: '5 days of 20-minute practice improved attention, reduced stress, and increased immunoreactivity.',
      link: 'DOI: 10.1073/pnas.0707678104',
    },
    {
      title: 'Mindfulness meditation reduces pain through multiple brain mechanisms',
      authors: 'Zeidan et al., 2011',
      journal: 'Journal of Neuroscience',
      findings: 'Meditation reduced pain intensity by 40% and unpleasantness by 57% via orbitofrontal cortex.',
      link: 'DOI: 10.1523/JNEUROSCI.5791-10.2011',
    },
  ];

  const neuroscience101 = [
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
      a: 'The breath is an anchor for attention training because: (1) It\'s always present and portable, (2) It has a physical component (interoception) that\'s easy to detect, (3) Respiratory-cardiac coupling creates biofeedback, (4) Slow breathing activates parasympathetic nervous system via vagal tone, (5) It provides a concrete object for meta-awareness practice.',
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

  const practicalGuidance = [
    {
      topic: 'starting_from_zero()',
      content: 'Begin with 5-10 minutes daily. Research shows consistency matters more than duration. Use a specific time and location to leverage habit formation mechanisms (context-dependent learning). Expect mind-wandering—that\'s normal and actually provides the training stimulus when you notice and return.',
    },
    {
      topic: 'common_failure_modes()',
      content: '(1) Expecting immediate dramatic results—realistic timeline is 4-8 weeks. (2) "Doing it wrong" anxiety—if you\'re noticing distractions, you\'re doing it right. (3) Irregular practice—missing days breaks habit formation. (4) Comparing to others—individual variation is high. (5) Goal obsession—ironically, trying too hard to relax creates tension.',
    },
    {
      topic: 'optimize_practice()',
      content: 'Based on research: (1) Morning practice may be easier (fewer competing demands, lower cognitive load). (2) Guided sessions help beginners maintain focus. (3) Track metrics (this app) to leverage motivation. (4) Start with focused attention before open monitoring (progressive skill building). (5) Gradual duration increase (prevent burnout). (6) Mix techniques to target different mechanisms.',
    },
    {
      topic: 'expected_benefits_timeline()',
      content: 'Realistic timeline: Week 1-2: Possible acute effects (temporary calm after sessions, slight sleep improvement). Week 3-4: Starting to notice patterns in thoughts/emotions. Week 5-8: Measurable improvements in attention, emotion regulation, stress response. Month 3+: Trait-level changes becoming apparent. Month 6+: Structural brain changes on neuroimaging.',
    },
  ];

  const books = [
    {
      title: 'The Mind Illuminated',
      author: 'John Yates (Culadasa)',
      description: 'Neuroscientist and meditation teacher combines cognitive science with practice instructions. Highly systematic.',
    },
    {
      title: 'Why Buddhism is True',
      author: 'Robert Wright',
      description: 'Evolutionary psychologist examines meditation through lens of evolutionary psychology and cognitive science.',
    },
    {
      title: 'Altered Traits',
      author: 'Daniel Goleman & Richard Davidson',
      description: 'Comprehensive review of meditation research by leading neuroscientists. Separates hype from evidence.',
    },
    {
      title: 'The Relaxation Response',
      author: 'Herbert Benson',
      description: 'Harvard cardiologist\'s research on meditation\'s physiological effects. Clinical perspective.',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="border-l-2 border-[#e0af68] pl-3">
        <h2 className="text-lg font-semibold text-[#e0af68] mb-1">
          &gt; knowledge_base.query()
        </h2>
        <p className="text-xs text-[#a9b1d6]">
          <span className="text-[#565f89]">/*</span> Evidence-based information. Peer-reviewed sources. No woo-woo. <span className="text-[#565f89]">*/</span>
        </p>
      </div>

      <Card className="border-[#414868]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm font-mono text-[#7aa2f7]">
            <FlaskConical className="size-4" />
            key_research_studies[]
          </CardTitle>
          <CardDescription className="text-xs font-mono text-[#565f89]">Foundational papers in contemplative neuroscience</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {keyStudies.map((study, idx) => (
            <div key={idx} className="border-l-2 border-[#7aa2f7] pl-3 py-2">
              <h4 className="text-xs font-mono text-[#c0caf5] mb-1">{study.title}</h4>
              <p className="text-xs text-[#565f89] mb-2 font-mono">
                {study.authors} • <em>{study.journal}</em>
              </p>
              <p className="text-xs text-[#a9b1d6] mb-2 font-mono leading-relaxed">{study.findings}</p>
              <div className="flex items-center gap-2 text-xs text-[#7dcfff] font-mono">
                <LinkIcon className="size-3" />
                <span>{study.link}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-[#414868]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm font-mono text-[#bb9af7]">
            <Brain className="size-4" />
            neuroscience_faq()
          </CardTitle>
          <CardDescription className="text-xs font-mono text-[#565f89]">Understanding the mechanisms</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {neuroscience101.map((item, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`}>
                <AccordionTrigger className="text-left text-xs font-mono text-[#7dcfff] hover:text-[#7aa2f7]">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-xs text-[#a9b1d6] font-mono leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      <Card className="border-[#414868]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm font-mono text-[#9ece6a]">
            <BookOpen className="size-4" />
            practical_guidance[]
          </CardTitle>
          <CardDescription className="text-xs font-mono text-[#565f89]">Applying the research</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {practicalGuidance.map((item, idx) => (
              <AccordionItem key={idx} value={`practical-${idx}`}>
                <AccordionTrigger className="text-left text-xs font-mono text-[#9ece6a] hover:text-[#7dcfff]">
                  {item.topic}
                </AccordionTrigger>
                <AccordionContent className="text-xs text-[#a9b1d6] font-mono leading-relaxed">
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      <Card className="border-[#414868]">
        <CardHeader>
          <CardTitle className="text-sm font-mono text-[#e0af68]">recommended_reading[]</CardTitle>
          <CardDescription className="text-xs font-mono text-[#565f89]">Books for the scientifically-minded</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {books.map((book, idx) => (
            <div key={idx} className="border border-[#414868] p-3 space-y-2">
              <h4 className="text-xs font-mono text-[#c0caf5]">{book.title}</h4>
              <p className="text-xs text-[#7dcfff] font-mono">{book.author}</p>
              <p className="text-xs text-[#a9b1d6] font-mono leading-relaxed">{book.description}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-[#e0af68] border-l-4 bg-[#16161e]">
        <CardHeader>
          <CardTitle className="text-xs font-mono text-[#e0af68]">// critical_thinking_note</CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-[#a9b1d6] font-mono leading-relaxed space-y-2">
          <p>
            Meditation research has methodological limitations: small sample sizes, publication bias, 
            lack of active controls, heterogeneous practices lumped together. The field is improving, 
            but maintain healthy skepticism.
          </p>
          <p>
            Effect sizes are typically small-to-moderate (d = 0.3-0.6), not miracle cures. 
            Think of meditation as one tool in a broader mental health toolkit, not a panacea.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
