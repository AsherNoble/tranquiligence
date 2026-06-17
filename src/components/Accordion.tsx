import { useState } from 'react';
import { View, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Mono } from '@/components/Text';
import { colors } from '@/theme/colors';

export interface AccordionItem {
  title: string;
  content: string;
  titleColor?: string;
}

export interface AccordionProps {
  items: AccordionItem[];
}

/**
 * Single-collapsible accordion (only one row open at a time), matching the web
 * <Accordion type="single" collapsible> behavior. Tapping the open row closes it.
 */
export function Accordion({ items }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <View>
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <View
            key={index}
            style={{
              borderBottomWidth: 1,
              borderColor: colors.border,
              borderRadius: 0,
            }}
          >
            <Pressable
              onPress={() => setOpen(isOpen ? null : index)}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingVertical: 12,
                borderRadius: 0,
              }}
            >
              <Mono size="xs" weight="medium" color={item.titleColor ?? colors.cyan}>
                {item.title}
              </Mono>
              <Feather
                name={isOpen ? 'chevron-up' : 'chevron-down'}
                size={16}
                color={colors.muted}
              />
            </Pressable>
            {isOpen ? (
              <Mono
                size="xs"
                color={colors.foreground}
                style={{ paddingBottom: 12, lineHeight: 18 }}
              >
                {item.content}
              </Mono>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}
