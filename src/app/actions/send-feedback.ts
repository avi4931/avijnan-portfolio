
'use server';

import nodemailer from 'nodemailer';

/**
 * Sends a feedback email to the portfolio owner.
 * Note: For this to work in production, you must configure EMAIL_USER and EMAIL_PASS environment variables.
 */
export async function sendFeedbackEmail(rating: number, comment: string) {
  const targetEmail = 'ricavjason3@gmail.com';
  
  // Create a transporter using environment variables for security
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER || 'portfolio@example.com',
    to: targetEmail,
    subject: `New Portfolio Rating: ${rating} Stars`,
    text: `You have received new feedback from your portfolio:

Rating: ${rating} / 5 stars
Feedback: ${comment || 'No comment provided.'}

Sent from your Profolio E-Portfolio.`,
    html: `
      <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #3f51b5;">New Portfolio Feedback Received</h2>
        <p><strong>Rating:</strong> ${rating} / 5 Stars</p>
        <p><strong>Comment:</strong></p>
        <blockquote style="background: #f9f9f9; padding: 15px; border-left: 5px solid #00bcd4;">
          ${comment || 'No comment provided.'}
        </blockquote>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
        <p style="font-size: 12px; color: #888;">This message was automatically generated from your Profolio website.</p>
      </div>
    `,
  };

  try {
    // Log the action for development/debugging purposes
    console.log(`Processing feedback for ${targetEmail}: ${rating} stars`);

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      await transporter.sendMail(mailOptions);
      console.log('Email sent successfully via Nodemailer.');
    } else {
      console.warn('EMAIL_USER or EMAIL_PASS environment variables are missing. Email simulated (check server logs).');
    }

    return { success: true };
  } catch (error) {
    console.error('Error in sendFeedbackEmail action:', error);
    return { success: false, error: 'Failed to send feedback notification.' };
  }
}
