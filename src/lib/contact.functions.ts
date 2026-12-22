
import { createServerFn } from '@tanstack/react-start';
import { Resend } from 'resend';
import { contactSchema } from './contact-schema';

export const sendContact = createServerFn({ method: 'POST' })
  .validator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.trap) {
      return { ok: true };
    }

    const apiKey = process.env['RESEND_API_KEY'];

    if (!apiKey) {
      console.error('RESEND_API_KEY is missing');
      return { ok: false };
    }

    try {
      const resend = new Resend(apiKey);

      const { error } = await resend.emails.send({
        from: 'Komal Portfolio <onboarding@resend.dev>',
        to: ['jkomaldalvi317@gmail.com'],
        replyTo: data.email,
        subject: `New Portfolio Enquiry: ${data.category}`,
        text: `Name: ${data.name}
Email: ${data.email}
About: ${data.category}

Message:
${data.message}`,
      });

      if (error) {
        console.error('Resend error:', error);
        return { ok: false };
      }

      return { ok: true };
    } catch (error) {
      console.error('Contact form error:', error);
      return { ok: false };
    }
  });
