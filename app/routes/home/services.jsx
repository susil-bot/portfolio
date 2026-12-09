import { Button } from '~/components/button';
import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { useState } from 'react';
import styles from './services.module.css';

const services = [
  {
    number: '01',
    title: 'Landing pages & SaaS',
    description:
      'Fast, responsive product pages and SaaS interfaces designed to explain your offer clearly and turn visits into sign-ups.',
    tags: ['React', 'Next.js', 'UI / UX'],
  },
  {
    number: '02',
    title: 'Workflow automation',
    description:
      'Connect the tools you already use and automate repetitive work, from lead routing and notifications to reporting.',
    tags: ['n8n', 'APIs', 'Integrations'],
  },
  {
    number: '03',
    title: 'Web apps & APIs',
    description:
      'Build or extend full-stack products with reliable backends, thoughtful data models, and production-ready deployment.',
    tags: ['MERN', 'Node.js', 'AWS'],
  },
  {
    number: '04',
    title: 'AI features',
    description:
      'Add practical AI to your product, including document Q&A, search, and LLM-powered workflows connected to your data.',
    tags: ['LLMs', 'RAG', 'OpenAI'],
  },
];

export function Services({ id, visible: sectionVisible, sectionRef }) {
  const [focused, setFocused] = useState(false);
  const titleId = `${id}-title`;

  return (
    <Section
      className={styles.services}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={sectionVisible || focused} timeout={0}>
        {({ visible }) => (
          <div className={styles.content}>
            <div className={styles.tag} aria-hidden>
              <Divider
                notchWidth="64px"
                notchHeight="8px"
                collapsed={!visible}
                collapseDelay={1000}
              />
              <div className={styles.tagText} data-visible={visible}>
                Services
              </div>
            </div>
            <div className={styles.headingRow}>
              <div>
                <Heading className={styles.title} data-visible={visible} level={3} id={titleId}>
                  What I can build for you
                </Heading>
                <Text className={styles.intro} data-visible={visible} size="l" as="p">
                  From a first launch to smoother day-to-day operations, I can help turn
                  your idea into a working product.
                </Text>
              </div>
              <Button
                className={styles.contactButton}
                data-visible={visible}
                href="/contact"
                iconEnd="arrow-right"
              >
                Discuss a project
              </Button>
            </div>
            <ul className={styles.grid}>
              {services.map(service => (
                <li className={styles.card} data-visible={visible} key={service.number}>
                  <span className={styles.number}>{service.number}</span>
                  <Heading className={styles.cardTitle} level={5} as="h3">
                    {service.title}
                  </Heading>
                  <Text className={styles.description} as="p">
                    {service.description}
                  </Text>
                  <ul className={styles.tags} aria-label={`${service.title} technologies`}>
                    {service.tags.map(tag => (
                      <li className={styles.tagChip} key={tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Transition>
    </Section>
  );
}
