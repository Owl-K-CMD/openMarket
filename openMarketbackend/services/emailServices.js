const { Resend } = require("resend");
const config = require("../utils/config");

const resend = new Resend(config.RESEND_API_KEY);

const sendVerificationEmail = async (email, verificationLink) => {
  try {
    for (let attempt = 1; attempt <= 3; attempt++) {
      const result = await resend.emails.send({
        from: "onboarding@resend.dev",
        to: email,
        subject: "Verify Your Email Address",
        html: `
          <p>Thank you for signing up! Please verify your email by clicking the link below:</p>
          <a href="${verificationLink}">Verify Email</a>
        `,
      });

      console.log(`Attempt ${attempt}:`, result);

      if (!result.error) {
        console.log(`Verification email sent to ${email} on attempt ${attempt}`);
        return result;
      }

      console.error(`Attempt ${attempt} failed:`, result.error);

      if (attempt < 3) {
        await new Promise((resolve) => setTimeout(resolve, 2000));
      }
    }

    throw new Error(`Failed to send verification email to ${email} after 3 attempts`);
  } catch (error) {
    console.error(`Failed to send verification email to ${email}:`,
      error
    );

    throw error;
  }
};

module.exports = {sendVerificationEmail,};