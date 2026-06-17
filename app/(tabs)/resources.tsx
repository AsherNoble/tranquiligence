import { View, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Mono } from '@/components/Text';
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from '@/components/Card';
import { Accordion } from '@/components/Accordion';
import { ScreenHeading } from '@/components/ScreenHeading';
import { colors } from '@/theme/colors';
import {
  keyStudies,
  neuroscienceFaq,
  practicalGuidance,
  books,
} from '@/data/resources';

export default function Resources() {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 16, gap: 16 }}
    >
      <ScreenHeading
        accentColor={colors.yellow}
        title="> knowledge_base.query()"
        subtitle="Evidence-based information. Peer-reviewed sources. No woo-woo."
      />

      <Card>
        <CardHeader>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Feather name="cpu" size={16} color={colors.blue} />
            <CardTitle color={colors.blue}>key_research_studies[]</CardTitle>
          </View>
          <CardDescription>
            Foundational papers in contemplative neuroscience
          </CardDescription>
        </CardHeader>
        <CardContent>
          {keyStudies.map((study, idx) => (
            <View
              key={idx}
              style={{
                borderLeftWidth: 2,
                borderLeftColor: colors.blue,
                paddingLeft: 12,
                paddingVertical: 8,
                gap: 4,
              }}
            >
              <Mono size="xs" color={colors.cardForeground}>
                {study.title}
              </Mono>
              <Mono size="xs" color={colors.muted}>
                {study.authors} • <Mono size="xs" color={colors.muted} italic>
                  {study.journal}
                </Mono>
              </Mono>
              <Mono size="xs" color={colors.foreground}>
                {study.findings}
              </Mono>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Feather name="link" size={12} color={colors.cyan} />
                <Mono size="xs" color={colors.cyan}>
                  {study.link}
                </Mono>
              </View>
            </View>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Feather name="cpu" size={16} color={colors.purple} />
            <CardTitle color={colors.purple}>neuroscience_faq()</CardTitle>
          </View>
          <CardDescription>Understanding the mechanisms</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion
            items={neuroscienceFaq.map((x) => ({
              title: x.q,
              content: x.a,
              titleColor: colors.cyan,
            }))}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Feather name="book-open" size={16} color={colors.green} />
            <CardTitle color={colors.green}>practical_guidance[]</CardTitle>
          </View>
          <CardDescription>Applying the research</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion
            items={practicalGuidance.map((x) => ({
              title: x.topic,
              content: x.content,
              titleColor: colors.green,
            }))}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle color={colors.yellow}>recommended_reading[]</CardTitle>
          <CardDescription>Books for the scientifically-minded</CardDescription>
        </CardHeader>
        <CardContent style={{ gap: 12 }}>
          {books.map((book, idx) => (
            <View
              key={idx}
              style={{
                borderWidth: 1,
                borderColor: colors.border,
                padding: 12,
                gap: 8,
              }}
            >
              <Mono size="xs" color={colors.cardForeground}>
                {book.title}
              </Mono>
              <Mono size="xs" color={colors.cyan}>
                {book.author}
              </Mono>
              <Mono size="xs" color={colors.foreground}>
                {book.description}
              </Mono>
            </View>
          ))}
        </CardContent>
      </Card>

      <Card accentColor={colors.yellow}>
        <CardHeader>
          <CardTitle color={colors.yellow}>// critical_thinking_note</CardTitle>
        </CardHeader>
        <CardContent>
          <Mono size="xs" color={colors.foreground}>
            Meditation research has methodological limitations: small sample
            sizes, publication bias, lack of active controls, heterogeneous
            practices lumped together. The field is improving, but maintain
            healthy skepticism.
          </Mono>
          <Mono size="xs" color={colors.foreground}>
            Effect sizes are typically small-to-moderate (d = 0.3-0.6), not
            miracle cures. Think of meditation as one tool in a broader mental
            health toolkit, not a panacea.
          </Mono>
        </CardContent>
      </Card>
    </ScrollView>
  );
}
