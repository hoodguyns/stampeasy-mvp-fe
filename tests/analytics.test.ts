
// import { describe, it, expect } from 'vitest';
// import axios from 'axios';

// const API_BASE_URL = 'http://localhost:3000/api';

// describe('Analytics Tracking', () => {
//   it('should track analytics events', async () => {
//     const event = {
//       event: 'search',
//       payload: {
//         state: 'maharashtra',
//         documentType: 'rent-agreement'
//       },
//       timestamp: new Date().toISOString(),
//       url: 'http://localhost:5173/vendors'
//     };

//     const response = await axios.post(`${API_BASE_URL}/analytics`, event);
    
//     expect(response.status).toBe(201);
//     expect(response.data.success).toBe(true);
//     expect(response.data.eventId).toBeDefined();
//   });

//   it('should retrieve analytics events', async () => {
//     const response = await axios.get(`${API_BASE_URL}/analytics`);
    
//     expect(response.status).toBe(200);
//     expect(response.data.events).toBeDefined();
//     expect(Array.isArray(response.data.events)).toBe(true);
//     expect(response.data.summary).toBeDefined();
//   });

//   it('should filter events by type', async () => {
//     const response = await axios.get(`${API_BASE_URL}/analytics?event=search`);
    
//     expect(response.status).toBe(200);
//     const searchEvents = response.data.events.filter((e: any) => e.event === 'search');
//     expect(searchEvents.length).toBe(response.data.events.length);
//   });
// });