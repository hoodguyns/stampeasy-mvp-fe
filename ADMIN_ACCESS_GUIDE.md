# Admin Analytics Access Guide

**⚠️ Important Note**: The admin analytics page currently does NOT require a specific admin authentication. It checks for `role === 'admin'`, but the current mock auth system doesn't have a proper admin role flow.

---

## How to Access Admin Analytics (Current Implementation)

### **Method 1: Direct URL Access** ❌ (Will Fail)
```
http://localhost:5173/admin/analytics
```
**Result**: Redirects you to `/login` because PrivateRoute sees `user === null`

### **Method 2: Proper Flow (Needs Implementation)** ⚠️

Currently, there's no way to test admin properly without modifying the code. Here's what needs to happen:

#### **Current PrivateRoute behavior:**

```typescript
// In src/components/auth/PrivateRoute.tsx
if (role === 'admin') {
  // In production, check proper admin role from database
  return <>{children}</>;
}
```

**Translation**: The code says "if admin role, allow access" but:
- No user can currently login with admin role
- Mock auth system only supports 'customer' and 'vendor' roles

#### **Temporary Solution: Modify Mock Auth** (For Testing)

**Option A: Add admin role to signup**

1. Edit `src/pages/Signup.tsx`, add admin option:

```typescript
// Around line 15-20
const [formData, setFormData] = useState({
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  role: 'customer' as 'customer' | 'vendor' | 'admin'  // Add admin
});
```

2. Update the role selector in JSX to include admin option:

```typescript
// Around line 80-95
<select
  value={formData.role}
  onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
  className="input-field"
>
  <option value="customer">Customer</option>
  <option value="vendor">Vendor</option>
  <option value="admin">Admin (for testing)</option>  {/* ADD THIS */}
</select>
```

3. Restart dev server and signup with role='admin'

**Option B: Use Browser DevTools** (Quick Testing)

```javascript
// In browser Console (F12 → Console)
// Set a fake admin user in localStorage

const adminUser = {
  id: 'admin_test_12345',
  name: 'Admin User',
  email: 'admin@test.com',
  phone: '+91 9999999999',
  role: 'admin',
  status: 'active',
  createdAt: new Date().toISOString()
};

localStorage.setItem('stampaper_token', 'fake_admin_token_' + Date.now());
localStorage.setItem('stampaper_user', JSON.stringify(adminUser));

// Refresh page and navigate to /admin/analytics
location.href = 'http://localhost:5173/admin/analytics';
```

---

## What You'll See in Admin Analytics Page

If you successfully access `/admin/analytics`, you'll see:

### **Header Section**
- Title: "Analytics Dashboard"
- "Download CSV" button

### **Summary Cards** (4 cards showing stats)
- Total Events
- Unique Users  
- Conversion Rate
- Average Order Value

### **Event Filter Section**
- Dropdown to filter by event type
- Options: search, vendor_click, order_initiated, checkout_success, signup, etc.

### **Event Logs Table**
- Columns: Event, Timestamp, URL, Payload
- Shows all tracked user actions
- Mock data will be empty initially

### **CSV Export Feature**
- Click "Download CSV" to export events as CSV file
- File downloads: `analytics_[timestamp].csv`

---

## Mock Server Analytics Endpoint

The analytics are tracked in the mock server:

**File**: `mock-server/routes/analytics.js`

**Endpoints**:
```
GET /api/analytics          # Get all events
GET /api/analytics?event=search  # Filter by event type
POST /api/analytics         # Track new event
```

**Sample Response**:
```json
{
  "events": [
    {
      "id": "event_123",
      "event": "search",
      "userId": "user_456",
      "timestamp": "2026-03-26T10:30:00.000Z",
      "url": "/vendors",
      "payload": {
        "state": "maharashtra",
        "documentType": "rent-agreement"
      }
    }
  ],
  "summary": {
    "totalEvents": 150,
    "uniqueUsers": 45,
    "conversionRate": 0.24,
    "avgOrderValue": 5500
  }
}
```

---

## Recommended Fix for Production

**Update PrivateRoute to handle regular user analytics access OR**

**Create separate admin access method**:

```typescript
// In PrivateRoute.tsx
if (role === 'admin') {
  // Check if user has admin role
  if (user?.role !== 'admin') {
    return <Navigate to="/" replace />;  // Deny access
  }
}
```

**And update Signup to properly support admin role** (if needed for testing)

---

## Quick Reference: All Access Levels

| Page | Route | Required Role | Accessible |
|------|-------|---------------|-----------|
| Home | `/` | None | ✅ Public |
| Login | `/login` | None | ✅ Public |
| Signup | `/signup` | None | ✅ Public |
| Vendors | `/vendors` | None | ✅ Public |
| Legal Guide | `/legal-guide` | None | ✅ Public |
| Pricing | `/pricing` | None | ✅ Public |
| **Checkout** | `/checkout` | `customer` | 🔒 Protected |
| **Customer Dashboard** | `/customer/dashboard` | `customer` | 🔒 Protected |
| **Vendor Dashboard** | `/vendor/dashboard` | `vendor` | 🔒 Protected |
| **Vendor Onboarding** | `/vendor/onboard` | `vendor` | 🔒 Protected |
| **Analytics** | `/admin/analytics` | `admin` | 🔒 Protected |

---

## Testing Admin Features Without Modifying Code

**Workaround using API directly**:

```bash
# Terminal 1: Check mock server is running
curl http://localhost:3000/api/health

# Terminal 2: Get analytics data (no auth needed in mock)
curl http://localhost:3000/api/analytics

# Filter by event
curl "http://localhost:3000/api/analytics?event=search"
```

This shows you the underlying data without needing to access the UI.

---

## Next Steps

**Choose one approach**:

1. **Option 1: Quick Test** → Use Browser DevTools method (Option B above)
2. **Option 2: Proper Test** → Modify signup to include admin role (Option A)
3. **Option 3: Skip For Now** → Test customer and vendor flows first, come back to admin later

**Recommendation**: Do Option 1 (devtools workaround) for quick testing, then do Option 2 for proper implementation.

---

## Files to Modify (If Adding Admin Role)

1. **src/pages/Signup.tsx**
   - Add admin to role options
   - Update enum to support admin

2. **src/contexts/AuthContext.tsx** (optional)
   - Add isAdmin property

3. **src/utils/auth.ts** (optional)
   - Ensure User type supports admin role

4. **mock-server/routes/ auth.js** (optional)
   - Support admin role in signup response

---

**After you complete customer and vendor testing, let me know if you want me to implement proper admin access!**
