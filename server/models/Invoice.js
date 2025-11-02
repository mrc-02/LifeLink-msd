const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  appointment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Appointment'
  },
  items: [{
    description: String,
    amount: Number,
    quantity: {
      type: Number,
      default: 1
    }
  }],
  subtotal: Number,
  tax: Number,
  discount: {
    type: Number,
    default: 0
  },
  total: Number,
  status: {
    type: String,
    enum: ['pending', 'paid', 'partially_paid', 'cancelled'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'card', 'insurance', 'bank_transfer']
  },
  paidAmount: {
    type: Number,
    default: 0
  },
  dueDate: Date,
  notes: String,
  issuedDate: {
    type: Date,
    default: Date.now
  },
  paidDate: Date,
  invoiceNumber: {
    type: String,
    unique: true
  }
});

// Generate unique invoice number before saving
invoiceSchema.pre('save', async function(next) {
  if (!this.invoiceNumber) {
    const date = new Date();
    const year = date.getFullYear().toString().substr(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const count = await mongoose.model('Invoice').countDocuments();
    this.invoiceNumber = `INV-${year}${month}-${(count + 1).toString().padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Invoice', invoiceSchema);