
// import { describe, it, expect } from 'vitest';
// import vendorOnboardSchema from '../src/config/vendorOnboardSchema.json';

// describe('Vendor Onboarding Schema', () => {
//   it('should load vendor onboard schema', () => {
//     expect(vendorOnboardSchema).toBeDefined();
//     expect(Array.isArray(vendorOnboardSchema)).toBe(true);
//     expect(vendorOnboardSchema.length).toBeGreaterThan(0);
//   });

//   it('should have required fields with correct structure', () => {
//     const requiredFields = ['businessName', 'ownerName', 'email', 'pan'];
    
//     requiredFields.forEach(fieldKey => {
//       const field = vendorOnboardSchema.find(f => f.key === fieldKey);
//       expect(field).toBeDefined();
//       expect(field?.required).toBe(true);
//     });
//   });

//   it('should have proper validation patterns', () => {
//     const panField = vendorOnboardSchema.find(f => f.key === 'pan');
//     expect(panField?.validation?.pattern).toBeDefined();
    
//     const emailField = vendorOnboardSchema.find(f => f.key === 'email');
//     expect(emailField?.type).toBe('email');
//   });

//   it('should have file upload fields', () => {
//     const fileFields = vendorOnboardSchema.filter(f => f.type === 'file');
//     expect(fileFields.length).toBeGreaterThan(0);
    
//     fileFields.forEach(field => {
//       expect(field.accept).toBeDefined();
//       expect(field.maxSize).toBeDefined();
//     });
//   });
// });