# StamPaper MVP - Complete Setup Guide

## 🚀 Project Overview

StamPaper is a modern web platform connecting users with verified stamp paper vendors across India. This is a production-ready MVP built with React, Vite, and Tailwind CSS.

### Key Features
- 🏠 Complete homepage with hero, features, and how-it-works sections
- 🏪 Vendor marketplace with filtering and search
- 📝 Vendor onboarding multi-step form
- 💰 State-wise pricing tables
- 📚 Legal guide and knowledge base
- 📞 Contact form with validation
- 📱 Fully responsive mobile-first design
- ♿ WCAG 2.1 accessibility compliant
- 🔍 SEO optimized with schema markup

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (v9 or higher) - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)

---

## 🛠️ Installation & Setup

### Step 1: Create Project Structure

```bash
# Create project directory
mkdir stampaper-mvp
cd stampaper-mvp

# Initialize as git repository (optional)
git init
```

### Step 2: Copy All Project Files

Copy all the provided files into the project directory following this structure:

```
stampaper-mvp/
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── SEO.jsx
│   │   │   └── ScrollToTop.jsx
│   │   ├── home/
│   │   │   ├── Hero.jsx
│   │   │   ├── SearchForm.jsx
│   │   │   ├── Features.jsx
│   │   │   ├── HowItWorks.jsx
│   │   │   ├── StampPaperTypes.jsx
│   │   │   ├── WhyChooseUs.jsx
│   │   │   └── Testimonials.jsx
│   │   └── vendor/
│   │       ├── VendorCard.jsx
│   │       ├── VendorFilters.jsx
│   │       └── OnboardingForm.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── VendorMarketplace.jsx
│   │   ├── VendorOnboarding.jsx
│   │   ├── LegalGuide.jsx
│   │   ├── Pricing.jsx
│   │   ├── EStampingComparison.jsx
│   │   ├── Contact.jsx
│   │   ├── PrivacyPolicy.jsx
│   │   └── TermsOfService.jsx
│   ├── services/
│   │   ├── api.js
│   │   └── mockData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── README.md
```

### Step 3: Install Dependencies

```bash
npm install
```

This will install all required dependencies:
- React & React DOM
- React Router
- Axios
- Tailwind CSS
- Lucide React (icons)
- Vite
- And all dev dependencies

### Step 4: Start Development Server

```bash
npm run dev
```

The application will open automatically in your browser at `http://localhost:5173`

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub:**
```bash
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/stampaper-mvp.git
git push -u origin main
```

2. **Connect to Vercel:**
- Go to [vercel.com](https://vercel.com)
- Click "Import Project"
- Select your GitHub repository
- Vercel will auto-detect Vite configuration
- Click "Deploy"

3. **Get Your Live URL:**
- Your site will be live at `https://stampaper-mvp.vercel.app` (or custom domain)
- Share this URL with co-founders

### Environment Variables

Create `.env` file for environment-specific configuration:

```env
# API Configuration (when backend is ready)
VITE_API_URL=http://localhost:3000/api

# Analytics (optional)
VITE_GA_ID=your-google-analytics-id
```

---

## 🏗️ Project Architecture

### Tech Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| React | UI Library | 18.3.x |
| Vite | Build Tool | 5.4.x |
| Tailwind CSS | Styling | 3.4.x |
| React Router | Routing | 6.26.x |
| Axios | HTTP Client | 1.7.x |
| Lucide React | Icons | 0.460.x |

### Design System

**Colors:**
- Primary: Brown/Earth tones (#3a2a18 to #cca352)
- Accent: Blue tones for trust (#0ea5e9)

**Typography:**
- Headings: Merriweather (Serif)
- Body: Roboto (Sans-serif)

**Spacing:**
- Base unit: 4px
- Grid: 8px increments

### Component Structure

```
Components are organized by feature:
├── common/      → Shared components (Header, Footer, SEO)
├── home/        → Homepage-specific components
└── vendor/      → Vendor-related components

Pages are route-level components that compose multiple components.
```

---

## 🔌 Backend Integration Guide

The current implementation uses mock data. To integrate with a real backend:

### 1. Update API Service

In `src/services/api.js`, replace mock functions with real API calls:

```javascript
// Current (Mock):
export const getVendors = async () => {
  await delay();
  return { data: vendors };
};

// Replace with (Real API):
export const getVendors = async () => {
  const response = await api.get('/vendors');
  return response;
};
```

### 2. Update Environment Variables

```env
VITE_API_URL=https://api.stampaper.in/v1
```

### 3. Add Authentication

Uncomment auth token logic in `api.js` interceptors:

```javascript
api.interceptors.request.use(config => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### 4. Implement Payment Integration

When adding Razorpay/Stripe:

```bash
npm install razorpay
# or
npm install @stripe/stripe-js
```

Create `src/services/payment.js` for payment logic.

---

## 📱 Features to Implement Next

### Phase 2 (Post-MVP)
- [ ] User authentication (Login/Signup)
- [ ] User dashboard
- [ ] Order tracking
- [ ] Payment gateway integration
- [ ] KYC verification flow
- [ ] Vendor dashboard
- [ ] Admin panel
- [ ] Real-time chat support
- [ ] Push notifications
- [ ] Email notifications

### Backend API Endpoints Needed

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/vendors
GET    /api/vendors/:id
POST   /api/orders
GET    /api/orders/:id
GET    /api/pricing/:state
POST   /api/contact
POST   /api/vendor/apply
GET    /api/legal-articles
POST   /api/payments/create
POST   /api/payments/verify
```

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] All pages load without errors
- [ ] Navigation works correctly
- [ ] Forms submit successfully
- [ ] Responsive on mobile, tablet, desktop
- [ ] Links are not broken
- [ ] Images load properly
- [ ] Search functionality works
- [ ] Filters work on vendor page
- [ ] SEO meta tags are present

### Automated Testing (Future)

```bash
# Install testing libraries
npm install -D vitest @testing-library/react @testing-library/jest-dom

# Run tests
npm run test
```

---

## 🎨 Customization

### Change Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Your custom color palette
    900: '#your-color',
    // ...
  }
}
```

### Add New Pages

1. Create page component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation link in `Header.jsx`

### Modify Content

All content can be updated in:
- Components (for UI text)
- `src/services/mockData.js` (for data)

---

## 📊 Performance Optimization

Current optimizations included:
- ✅ Code splitting with React Router
- ✅ Lazy loading images
- ✅ Minified production build
- ✅ CSS purging via Tailwind

Future optimizations:
- [ ] Image optimization (WebP format)
- [ ] Service worker for offline support
- [ ] CDN for static assets
- [ ] Caching strategies

---

## 🔒 Security Considerations

Current implementation:
- ✅ Input sanitization on forms
- ✅ HTTPS ready
- ✅ No sensitive data in localStorage

Before production:
- [ ] Implement CSRF protection
- [ ] Add rate limiting
- [ ] Secure API keys in backend
- [ ] Add CAPTCHA to forms
- [ ] Implement XSS protection
- [ ] Add CSP headers

---

## 📄 License & Legal

Ensure you have:
- [ ] Privacy Policy (page created, needs legal review)
- [ ] Terms of Service (page created, needs legal review)
- [ ] Cookie consent (add when analytics added)
- [ ] GDPR compliance (if targeting EU users)

---

## 🆘 Troubleshooting

### Issue: npm install fails
**Solution:** Update Node.js to v18+ and clear npm cache
```bash
npm cache clean --force
npm install
```

### Issue: Port 5173 already in use
**Solution:** Kill the process or use different port
```bash
npm run dev -- --port 3000
```

### Issue: Tailwind styles not loading
**Solution:** Rebuild and restart
```bash
npm run build
npm run dev
```

### Issue: React Router shows blank page
**Solution:** Check browser console for errors, ensure all imports are correct

---

## 📞 Support & Contact

For technical questions:
- Email: tech@stampaper.in
- Documentation: docs.stampaper.in (coming soon)

---

## ✅ Pre-Launch Checklist

Before going live:
- [ ] All forms are tested and working
- [ ] SEO meta tags are accurate
- [ ] Analytics are configured
- [ ] Error pages (404, 500) are styled
- [ ] robots.txt and sitemap.xml are configured
- [ ] Social media images are added
- [ ] Mobile responsiveness is verified
- [ ] Performance tested (Lighthouse score > 90)
- [ ] Legal pages reviewed by lawyer
- [ ] Payment gateway tested in sandbox
- [ ] SSL certificate is active

---

## 🎯 Success Metrics to Track

Post-launch metrics:
- Page load time < 2 seconds
- Bounce rate < 50%
- Conversion rate (visitors → orders)
- Vendor sign-ups
- User satisfaction (NPS score)

---

**Built with ❤️ for Indian Legal Tech**

Version: 1.0.0  
Last Updated: January 2025