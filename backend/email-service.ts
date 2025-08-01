import nodemailer from 'nodemailer';
import { Request, Response } from 'express';

// Email service configuration  
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

// Email templates
const createContactEmailHtml = (formData: any) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Contact Form Submission - InnovInfo</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #06b6d4, #3b82f6); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
        .content { background: #f8fafc; padding: 30px; border-radius: 0 0 8px 8px; }
        .field { margin-bottom: 20px; }
        .label { font-weight: bold; color: #374151; margin-bottom: 5px; display: block; }
        .value { background: white; padding: 10px; border-radius: 4px; border-left: 3px solid #06b6d4; }
        .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1 style="margin: 0;">🚀 New Contact Form Submission</h1>
          <p style="margin: 10px 0 0 0;">InnovInfo Website Contact Form</p>
        </div>
        <div class="content">
          <div class="field">
            <span class="label">👤 Name:</span>
            <div class="value">${formData.name}</div>
          </div>
          
          <div class="field">
            <span class="label">📧 Email:</span>
            <div class="value">${formData.email}</div>
          </div>
          
          ${formData.company ? `
          <div class="field">
            <span class="label">🏢 Company:</span>
            <div class="value">${formData.company}</div>
          </div>
          ` : ''}
          
          ${formData.phone ? `
          <div class="field">
            <span class="label">📱 Phone:</span>
            <div class="value">${formData.phone}</div>
          </div>
          ` : ''}
          
          ${formData.service ? `
          <div class="field">
            <span class="label">🎯 Service Interest:</span>
            <div class="value">${formData.service}</div>
          </div>
          ` : ''}
          
          <div class="field">
            <span class="label">💬 Message:</span>
            <div class="value">${formData.message.replace(/\n/g, '<br>')}</div>
          </div>
          
          <div class="footer">
            <p>📅 Submitted on: ${new Date().toLocaleString()}</p>
            <p>This message was sent via the InnovInfo website contact form.</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Auto-reply email template
const createAutoReplyHtml = (name: string) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Thank you for contacting InnovInfo</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #06b6d4, #3b82f6); color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
        .content { background: #f8fafc; padding: 30px; border-radius: 0 0 8px 8px; }
        .cta { background: linear-gradient(135deg, #06b6d4, #3b82f6); color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 20px 0; }
        .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1 style="margin: 0;">✨ Thank You, ${name}!</h1>
          <p style="margin: 10px 0 0 0;">Your message has been received</p>
        </div>
        <div class="content">
          <p>Hello ${name},</p>
          
          <p>Thank you for reaching out to <strong>InnovInfo (NexByte Solutions)</strong>! 🚀</p>
          
          <p>I've received your inquiry and will respond within <strong>24 hours</strong>. In the meantime, here's what you can expect:</p>
          
          <ul style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #06b6d4;">
            <li>📞 <strong>Personalized Response:</strong> I'll review your specific needs and provide tailored insights</li>
            <li>🎯 <strong>Strategic Guidance:</strong> Initial recommendations based on your business challenges</li>
            <li>📅 <strong>Next Steps:</strong> If suitable, we'll schedule your complimentary 60-minute strategy session</li>
          </ul>
          
          <p><strong>🔥 Ready to dive deeper?</strong></p>
          <p>While you wait, feel free to explore our success stories and learn more about how we've helped 200+ professionals and achieved up to 40% cost savings for our clients.</p>
          
          <div style="text-align: center;">
            <a href="https://www.linkedin.com/company/innovinfotech/" class="cta">Connect on LinkedIn</a>
          </div>
          
          <p>Looking forward to accelerating your business growth together!</p>
          
          <div style="background: white; padding: 15px; border-radius: 8px; margin-top: 20px;">
            <p style="margin: 0;"><strong>Best regards,</strong><br>
            Priya Balasubramanian<br>
            <em>Strategic Delivery Coach & Founder</em><br>
            InnovInfo (NexByte Solutions)</p>
          </div>
          
          <div class="footer">
            <p>📧 priyab@innovinfo.com | 📱 +91 98-4040-8480</p>
            <p>🏢 Coimbatore, Tamil Nadu, India</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Send email function
export const sendContactEmail = async (formData: any): Promise<boolean> => {
  try {
    const transporter = createTransporter();
    
    // Send notification email to InnovInfo
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
      subject: `🚀 New Contact Form Submission from ${formData.name}`,
      html: createContactEmailHtml(formData),
      replyTo: formData.email,
    };
    
    await transporter.sendMail(mailOptions);
    
    // Send auto-reply to the user
    const autoReplyOptions = {
      from: process.env.EMAIL_FROM,
      to: formData.email,
      subject: '✨ Thank you for contacting InnovInfo - We\'ll respond within 24 hours!',
      html: createAutoReplyHtml(formData.name),
    };
    
    await transporter.sendMail(autoReplyOptions);
    
    return true;
  } catch (error) {
    console.error('Email sending failed:', error);
    return false;
  }
};

// Test email configuration
export const testEmailConfig = async (): Promise<boolean> => {
  try {
    const transporter = createTransporter();
    await transporter.verify();
    return true;
  } catch (error) {
    console.error('Email configuration test failed:', error);
    return false;
  }
};