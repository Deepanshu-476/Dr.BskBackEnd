const nodemailer = require('nodemailer');
const EmailSettings = require('../models/EmailSettings');

const DEFAULT_SENDER_EMAIL = 'drbskhealthcare@gmail.com';
const DEFAULT_SENDER_PASSWORD = '***REMOVED***';
const DEFAULT_OWNER_EMAIL = 'himanshujangra0633@gmail.com';

const clean = (value) => String(value || '').trim();
const cleanPassword = (value) => clean(value).replace(/\s+/g, '');

const parseBoolean = (value, fallback = false) => {
  if (value === undefined || value === null || value === '') return fallback;
  return ['true', '1', 'yes'].includes(String(value).toLowerCase());
};

const getEmailSettings = async () => {
  let settings = await EmailSettings.findOne();
  if (!settings) {
    settings = await EmailSettings.create({});
  }

  const senderEmail = clean(settings.senderEmail || process.env.SMTP_USER || DEFAULT_SENDER_EMAIL);
  const senderPassword = cleanPassword(settings.senderPassword || process.env.SMTP_PASS || DEFAULT_SENDER_PASSWORD);
  const ownerEmail = clean(settings.ownerEmail || process.env.OWNER_EMAIL || DEFAULT_OWNER_EMAIL);

  if (!senderEmail || !senderPassword) {
    throw new Error('Sender email settings are incomplete');
  }

  return {
    settings,
    senderEmail,
    senderPassword,
    ownerEmail
  };
};

const createMailTransporter = async () => {
  const emailConfig = await getEmailSettings();
  const port = Number(process.env.SMTP_PORT || 587);

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: parseBoolean(process.env.SMTP_SECURE, port === 465),
    auth: {
      user: emailConfig.senderEmail,
      pass: emailConfig.senderPassword
    },
    tls: {
      rejectUnauthorized: false
    }
  });

  return { transporter, ...emailConfig };
};

module.exports = {
  createMailTransporter,
  getEmailSettings
};
