
// import { describe, it, expect, beforeEach } from 'vitest';
// import axios from 'axios';

// const API_BASE_URL = 'http://localhost:3000/api';

// describe('Authentication Flow', () => {
//   let testUser = {
//     name: 'Test User',
//     email: `test${Date.now()}@example.com`,
//     phone: '+919876543210',
//     password: 'Test123!',
//     role: 'customer'
//   };
//   let authToken: string;

//   it('should signup new user', async () => {
//     const response = await axios.post(`${API_BASE_URL}/auth/signup`, testUser);
    
//     expect(response.status).toBe(201);
//     expect(response.data.token).toBeDefined();
//     expect(response.data.user.email).toBe(testUser.email);
//     expect(response.data.user.role).toBe('customer');
    
//     authToken = response.data.token;
//   });

//   it('should login existing user', async () => {
//     const response = await axios.post(`${API_BASE_URL}/auth/login`, {
//       email: testUser.email,
//       password: testUser.password
//     });
    
//     expect(response.status).toBe(200);
//     expect(response.data.token).toBeDefined();
//     expect(response.data.user.email).toBe(testUser.email);
//   });

//   it('should get current user with valid token', async () => {
//     const response = await axios.get(`${API_BASE_URL}/auth/me`, {
//       headers: { Authorization: `Bearer ${authToken}` }
//     });
    
//     expect(response.status).toBe(200);
//     expect(response.data.user.email).toBe(testUser.email);
//   });

//   it('should fail with invalid credentials', async () => {
//     try {
//       await axios.post(`${API_BASE_URL}/auth/login`, {
//         email: testUser.email,
//         password: 'wrongpassword'
//       });
//       expect(true).toBe(false); // Should not reach here
//     } catch (error: any) {
//       expect(error.response.status).toBe(401);
//     }
//   });
// });
