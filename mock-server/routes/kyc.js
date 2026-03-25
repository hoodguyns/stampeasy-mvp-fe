
import express from 'express';
import { readData, writeData } from '../utils/dataStore.js';

const router = express.Router();

// POST /api/kyc/verify - Submit KYC verification
router.post('/verify', async (req, res) => {
  try {
    const { userId, documents, panNumber, aadhaarNumber } = req.body;
    const kycRecords = await readData('kyc');

    // Mock validation: Check PAN format
    const isPANValid = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panNumber);

    const newKYC = {
      id: `kyc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      documents,
      panNumber,
      aadhaarNumber,
      status: isPANValid ? 'verified' : 'rejected',
      verifiedAt: new Date().toISOString(),
      validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString()
    };

    kycRecords.push(newKYC);
    await writeData('kyc', kycRecords);

    res.json({
      status: newKYC.status,
      kycId: newKYC.id,
      verifiedAt: newKYC.verifiedAt,
      validUntil: newKYC.validUntil
    });
  } catch (error) {
    console.error('Error verifying KYC:', error);
    res.status(500).json({ error: 'Failed to verify KYC' });
  }
});

// GET /api/kyc/:userId - Get KYC status
router.get('/:userId', async (req, res) => {
  try {
    const kycRecords = await readData('kyc');
    const userKYC = kycRecords.filter(k => k.userId === req.params.userId);

    res.json({ records: userKYC });
  } catch (error) {
    console.error('Error fetching KYC:', error);
    res.status(500).json({ error: 'Failed to fetch KYC' });
  }
});

export default router;