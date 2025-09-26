
import mongoose from 'mongoose';

const querySchema = new mongoose.Schema({
	name: { type: String, required: true },
	contactNumber: { type: String }, // For Accounting
	mobileNumber: { type: String },  // For Design
	companyName: { type: String },   // For Accounting
	city: { type: String },          // For Design
	email: { type: String, required: true }, // Accepts both Email-ID and Official Email-ID
	servicesInterested: { type: [String], required: true }, // Array for multiple selections
	message: { type: String, maxlength: 50 },
	sourceWebsite: { type: String, required: true } // 'glocal-accounting' or 'glocal-design'
}, { timestamps: true });

export default mongoose.model('Query', querySchema);
