const mongoose = require('mongoose');

const paymentSettingsSchema = new mongoose.Schema({
  codEnabled: {
    type: Boolean,
<<<<<<< HEAD
    default: true
=======
    default: false
>>>>>>> cf442786e14ebe0cbea6c77075923f11b0b2a679
  },
  razorpayKeyId: {
    type: String,
    default: ''
  },
  razorpayKeySecret: {
    type: String,
    default: ''
  },
  razorpayWebhookSecret: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('PaymentSettings', paymentSettingsSchema);
