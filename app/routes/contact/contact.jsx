import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Input } from '~/components/input';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { tokens } from '~/components/theme-provider/theme';
import { Transition } from '~/components/transition';
import { useLoaderData } from '@remix-run/react';
import { json } from '@remix-run/cloudflare';
import { useState } from 'react';
import { cssProps, msToNum, numToMs } from '~/utils/style';
import { baseMeta } from '~/utils/meta';
import config from '~/config.json';
import styles from './contact.module.css';

export async function loader({ context }) {
  const env = context?.cloudflare?.env || context?.env || {};

  return json({
    emailJs: {
      serviceId: env.VITE_EMAILJS_SERVICE_ID || '',
      templateId: env.VITE_EMAILJS_TEMPLATE_ID || '',
      publicKey: env.VITE_EMAILJS_PUBLIC_KEY || '',
    },
  });
}

export const meta = () => {
  return baseMeta({
    title: 'Contact',
    description: `Contact ${config.name} for MERN stack, React, Node.js, Next.js, GraphQL, and AWS development work.`,
  });
};

export const Contact = () => {
  const initDelay = tokens.base.durationS;
  const { emailJs } = useLoaderData();
  const [notice, setNotice] = useState('');
  const [status, setStatus] = useState('idle');
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    requirements: '',
  });

  const handleChange = event => {
    const { name, value } = event.currentTarget;
    setValues(currentValues => ({ ...currentValues, [name]: value }));
  };

  const handleSubmit = async event => {
    event.preventDefault();
    const serviceId = emailJs.serviceId || import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = emailJs.templateId || import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = emailJs.publicKey || import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      setNotice('The contact form is not configured yet. Please email me directly.');
      return;
    }

    setStatus('sending');
    setNotice('');

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            name: values.name,
            email: values.email,
            reply_to: values.email,
            phone: values.phone,
            // Support both the existing template and the notes field discussed earlier.
            message: values.requirements,
            notes: values.requirements,
          },
        }),
      });

      if (!response.ok) throw new Error('EmailJS request failed');

      setStatus('success');
      setNotice('Message sent. I’ll get back to you soon.');
      setValues({ name: '', email: '', phone: '', requirements: '' });
    } catch {
      setStatus('error');
      setNotice('Message could not be sent. Please try again or email me directly.');
    }
  };

  return (
    <Section className={styles.contact}>
      <Transition in timeout={1600}>
        {({ status, nodeRef }) => (
          <div className={styles.form} ref={nodeRef}>
            <Heading
              className={styles.title}
              data-status={status}
              level={3}
              as="h1"
              style={getDelay(tokens.base.durationXS, initDelay, 0.3)}
            >
              <DecoderText text="Contact me" start={status !== 'exited'} delay={300} />
            </Heading>
            <Divider
              className={styles.divider}
              data-status={status}
              style={getDelay(tokens.base.durationXS, initDelay, 0.4)}
            />
            <form className={styles.fields} onSubmit={handleSubmit}>
              <Input
                className={styles.input}
                data-status={status}
                style={getDelay(tokens.base.durationXS, initDelay)}
                label="Name"
                name="name"
                autoComplete="name"
                value={values.name}
                onChange={handleChange}
                required
              />
              <Input
                className={styles.input}
                data-status={status}
                style={getDelay(tokens.base.durationS, initDelay)}
                label="Mail"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={handleChange}
                required
              />
              <Input
                className={styles.input}
                data-status={status}
                style={getDelay(tokens.base.durationS, initDelay, 1.2)}
                label="Number"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={handleChange}
                required
              />
              <Input
                multiline
                className={styles.input}
                data-status={status}
                style={getDelay(tokens.base.durationM, initDelay)}
                label="Project requirements"
                name="requirements"
                value={values.requirements}
                onChange={handleChange}
                required
                maxLength={1200}
              />
              <Text className={styles.requirementsHint} size="s" as="p">
                Include the service you need, key features, preferred timeline, and any
                useful links or context.
              </Text>
              {!!notice && (
                <Text
                  className={status === 'error' ? styles.formError : styles.formSuccess}
                  role={status === 'error' ? 'alert' : 'status'}
                  size="s"
                  as="p"
                >
                  {notice}
                </Text>
              )}
              <Button
                className={styles.button}
                data-status={status}
                data-sending={status === 'sending'}
                style={getDelay(tokens.base.durationM, initDelay)}
                icon="send"
                loading={status === 'sending'}
                loadingText="Sending"
                disabled={status === 'sending'}
              >
                Submit
              </Button>
            </form>
            <Text
              className={styles.input}
              data-status={status}
              style={getDelay(tokens.base.durationM, initDelay)}
              size="s"
              as="p"
            >
              {config.location} · {config.phone} · {config.email}
            </Text>
          </div>
        )}
      </Transition>
      <Footer className={styles.footer} />
    </Section>
  );
};

function getDelay(delayMs, offset = numToMs(0), multiplier = 1) {
  const numDelay = msToNum(delayMs) * multiplier;
  return cssProps({ delay: numToMs((msToNum(offset) + numDelay).toFixed(0)) });
}
