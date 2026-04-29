import { ActionError, defineAction } from 'astro:actions';
import { z } from 'astro/zod'
import { RESEND_API_KEY, RESEND_FROM, RESEND_TO } from 'astro:env/server';
import { Resend } from 'resend';

export const server = {
  contact: defineAction({
    accept: 'form',
    input: z.object({
      name: z.string().trim().min(1, 'Required'),
      email: z.string().trim().pipe(z.email('Invalid email')),
      phone: z.string().trim().min(1, 'Required'),
      message: z.string().trim().min(1, 'Required'),
      website: z.string().optional(),
    }),
    handler: async ({ name, email, phone, message, website }) => {
      if (website && website.trim().length > 0) {
        return { firstName: name.split(/\s+/)[0] };
      }

      if (!RESEND_API_KEY) {
        throw new ActionError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Email service is not configured (missing RESEND_API_KEY).',
        });
      }

      const from = RESEND_FROM ?? 'Spatial Edge Technologies <mail@mohankumar.dev>';
      const to = RESEND_TO ?? 'mohansky@gmail.com';

      const resend = new Resend(RESEND_API_KEY);
      const { error } = await resend.emails.send({
        from,
        to,
        replyTo: email,
        subject: `New enquiry from ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          '',
          'Message:',
          message,
        ].join('\n'),
      });

      if (error) {
        throw new ActionError({
          code: 'INTERNAL_SERVER_ERROR',
          message: error.message ?? 'Failed to send email.',
        });
      }

      return { firstName: name.split(/\s+/)[0] };
    },
  }),
};
