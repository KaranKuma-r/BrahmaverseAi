import mongoose from 'mongoose'

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true, default: '' },
    courseInterest: { type: String, required: true, trim: true },
    message: { type: String, trim: true, default: '' },
    sharedBy: { type: String, trim: true, default: '' },
    claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Counselor', default: null, index: true },
    claimedAt: { type: Date, default: null },
  },
  { timestamps: true }
)

enquirySchema.index({ claimedBy: 1, createdAt: -1 })
enquirySchema.index({ claimedBy: 1, claimedAt: -1 })

export default mongoose.model('Enquiry', enquirySchema)
