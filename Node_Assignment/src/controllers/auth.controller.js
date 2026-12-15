import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import Counselor from '../models/Counselor.js'
import { config } from '../config/env.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { cleanText, isValidEmail } from '../utils/validate.js'

function signToken(counselor) {
  return jwt.sign(
    { sub: counselor._id.toString(), email: counselor.email },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  )
}

function serializeCounselor(counselor) {
  return {
    id: counselor._id.toString(),
    name: counselor.name,
    email: counselor.email,
  }
}

export const register = asyncHandler(async (req, res) => {
  const name = cleanText(req.body?.name)
  const email = cleanText(req.body?.email).toLowerCase()
  const password = typeof req.body?.password === 'string' ? req.body.password : ''

  if (!name) {
    return res.status(400).json({ message: 'Name is required' })
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ message: 'Valid email is required' })
  }
  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' })
  }

  const existing = await Counselor.findOne({ email })
  if (existing) {
    return res.status(409).json({ message: 'Email is already registered' })
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const counselor = await Counselor.create({ name, email, password: passwordHash })
  const token = signToken(counselor)

  res.status(201).json({
    token,
    counselor: serializeCounselor(counselor),
  })
})

export const login = asyncHandler(async (req, res) => {
  const email = cleanText(req.body?.email).toLowerCase()
  const password = typeof req.body?.password === 'string' ? req.body.password : ''

  if (!isValidEmail(email) || !password) {
    return res.status(400).json({ message: 'Email and password are required' })
  }

  const counselor = await Counselor.findOne({ email }).select('+password')
  if (!counselor) {
    return res.status(401).json({ message: 'Invalid email or password' })
  }

  const matches = await bcrypt.compare(password, counselor.password)
  if (!matches) {
    return res.status(401).json({ message: 'Invalid email or password' })
  }

  const token = signToken(counselor)
  res.json({
    token,
    counselor: serializeCounselor(counselor),
  })
})

export const getProfile = asyncHandler(async (req, res) => {
  const counselor = await Counselor.findById(req.counselor.id)
  if (!counselor) {
    return res.status(404).json({ message: 'Counselor not found' })
  }
  res.json({ counselor: serializeCounselor(counselor) })
})
