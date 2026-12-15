import { Router } from 'express'
import {
  claimEnquiry,
  getEnquiryById,
  getMyEnquiries,
  getPublicEnquiries,
  submitEnquiry,
} from '../controllers/enquiry.controller.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

// Public lead form endpoint (no authentication required)
router.post('/', submitEnquiry)

// Protected counselor endpoints
router.get('/public', requireAuth, getPublicEnquiries)
router.get('/unclaimed', requireAuth, getPublicEnquiries)
router.get('/mine', requireAuth, getMyEnquiries)
router.get('/:id', requireAuth, getEnquiryById)
router.patch('/:id/claim', requireAuth, claimEnquiry)
router.post('/:id/claim', requireAuth, claimEnquiry)

export default router
