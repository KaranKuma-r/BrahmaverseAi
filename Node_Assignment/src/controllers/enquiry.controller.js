import mongoose from 'mongoose'
import Enquiry from '../models/Enquiry.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { cleanText, isValidEmail } from '../utils/validate.js'

function parsePagination(query) {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1)
  const limit = Math.min(100, Math.max(1, Number.parseInt(query.limit, 10) || 20))
  return { page, limit, skip: (page - 1) * limit }
}

export const submitEnquiry = asyncHandler(async (req, res) => {
  const name = cleanText(req.body?.name)
  const email = cleanText(req.body?.email).toLowerCase()
  const phone = cleanText(req.body?.phone)
  const courseInterest = cleanText(req.body?.courseInterest || req.body?.course)
  const message = cleanText(req.body?.message || req.body?.notes)
  const sharedBy = cleanText(req.body?.sharedBy)

  if (!name) {
    return res.status(400).json({ message: 'Client name is required' })
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ message: 'Valid client email is required' })
  }
  if (!courseInterest) {
    return res.status(400).json({ message: 'Course interest is required' })
  }

  const enquiry = await Enquiry.create({
    name,
    email,
    phone,
    courseInterest,
    message,
    sharedBy,
  })

  res.status(201).json({
    message: 'Enquiry submitted successfully',
    enquiry,
  })
})

export const getPublicEnquiries = asyncHandler(async (req, res) => {
  const { page, limit, skip } = parsePagination(req.query)
  const filter = { claimedBy: null }

  const [enquiries, total] = await Promise.all([
    Enquiry.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Enquiry.countDocuments(filter),
  ])

  res.json({ count: enquiries.length, total, page, enquiries })
})

export const getMyEnquiries = asyncHandler(async (req, res) => {
  const { page, limit, skip } = parsePagination(req.query)
  const filter = { claimedBy: req.counselor.id }

  const [enquiries, total] = await Promise.all([
    Enquiry.find(filter).sort({ claimedAt: -1 }).skip(skip).limit(limit),
    Enquiry.countDocuments(filter),
  ])

  res.json({ count: enquiries.length, total, page, enquiries })
})

export const claimEnquiry = asyncHandler(async (req, res) => {
  const { id } = req.params

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid enquiry id' })
  }

  // Conditional update ensures two counselors cannot claim the same public lead concurrently.
  const claimed = await Enquiry.findOneAndUpdate(
    { _id: id, claimedBy: null },
    { $set: { claimedBy: req.counselor.id, claimedAt: new Date() } },
    { new: true }
  )

  if (!claimed) {
    const existing = await Enquiry.findById(id)
    if (!existing) {
      return res.status(404).json({ message: 'Enquiry not found' })
    }
    const ownClaim = String(existing.claimedBy) === req.counselor.id
    return res.status(409).json({
      message: ownClaim
        ? 'Enquiry is already claimed by you'
        : 'Enquiry has already been claimed by another counselor',
    })
  }

  res.json({
    message: 'Enquiry claimed successfully',
    enquiry: claimed,
  })
})

export const getEnquiryById = asyncHandler(async (req, res) => {
  const { id } = req.params

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid enquiry id' })
  }

  const enquiry = await Enquiry.findById(id)
  if (!enquiry) {
    return res.status(404).json({ message: 'Enquiry not found' })
  }

  if (enquiry.claimedBy && String(enquiry.claimedBy) !== req.counselor.id) {
    return res.status(403).json({ message: 'This enquiry is private to another counselor' })
  }

  res.json({ enquiry })
})
