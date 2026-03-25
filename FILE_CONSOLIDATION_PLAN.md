# File Type Consolidation Plan - JSX to TSX Migration

**Status**: Ready for Phase 3 Implementation
**Effort**: ~1-2 hours
**Risk Level**: LOW (No runtime functionality affected)

---

## Quick Overview

| Category | Count | Status | Action |
|----------|-------|--------|--------|
| **Root Files** | 2 | .jsx | Rename to .tsx |
| **Pages** | 15 | 9 .jsx, 6 .tsx | Convert 9 .jsx → .tsx |
| **Components** | 22 | 13 .jsx, 9 .tsx | Convert 13 .jsx → .tsx |
| **Contexts** | 1 | .tsx | ✅ No change |
| **Utils** | 3 | .ts/.tsx | ✅ No change |
| **Services** | 2 | .js | Convert to .ts |
| **Total** | - | 22 .jsx files | + 2 .js files = **24 conversions** |

---

## File Consolidation Checklist

### **Root Level (2 files)**
- [ ] `src/App.jsx` → `src/App.tsx`
- [ ] `src/main.jsx` → `src/main.tsx`

### **Pages (9 files to convert)**
- [ ] `src/pages/Home.jsx` → `src/pages/Home.tsx`
- [ ] `src/pages/VendorMarketplace.jsx` → `src/pages/VendorMarketplace.tsx`
- [ ] `src/pages/VendorOnboarding.jsx` → `src/pages/VendorOnboarding.tsx`
- [ ] `src/pages/Pricing.jsx` → `src/pages/Pricing.tsx`
- [ ] `src/pages/LegalGuide.jsx` → `src/pages/LegalGuide.tsx`
- [ ] `src/pages/Contact.jsx` → `src/pages/Contact.tsx`
- [ ] `src/pages/TermsOfService.jsx` → `src/pages/TermsOfService.tsx`
- [ ] `src/pages/PrivacyPolicy.jsx` → `src/pages/PrivacyPolicy.tsx`
- [ ] `src/pages/EStampingComparison.jsx` → `src/pages/EStampingComparison.tsx`

### **Common Components (5 files to convert)**
- [ ] `src/components/common/Header.jsx` → `src/components/common/Header.tsx`
- [ ] `src/components/common/Footer.jsx` → `src/components/common/Footer.tsx`
- [ ] `src/components/common/ScrollToTop.jsx` → `src/components/common/ScrollToTop.tsx`
- [ ] `src/components/common/SEO.jsx` → `src/components/common/SEO.tsx`
- [ ] (Other common components as needed)

### **Home Components (7 files to convert)**
- [ ] `src/components/home/Hero.jsx` → `src/components/home/Hero.tsx`
- [ ] `src/components/home/SearchForm.jsx` → `src/components/home/SearchForm.tsx`
- [ ] `src/components/home/Features.jsx` → `src/components/home/Features.tsx`
- [ ] `src/components/home/HowItWorks.jsx` → `src/components/home/HowItWorks.tsx`
- [ ] `src/components/home/StampPaperTypes.jsx` → `src/components/home/StampPaperTypes.tsx`
- [ ] `src/components/home/WhyChooseUs.jsx` → `src/components/home/WhyChooseUs.tsx`
- [ ] `src/components/home/Testimonials.jsx` → `src/components/home/Testimonials.tsx`

### **Vendor Components (2 files to convert)**
- [ ] `src/components/vendor/VendorCard.jsx` → `src/components/vendor/VendorCard.tsx`
- [ ] `src/components/vendor/VendorFilters.jsx` → `src/components/vendor/VendorFilters.tsx`

### **Services (2 files to convert)**
- [ ] `src/services/api.js` → `src/services/api.ts`
- [ ] `src/services/mockData.js` → `src/services/mockData.ts`

---

## How to Migrate (Method 1: Manual Rename)

### **Step 1: Rename File**
```bash
# In terminal or file explorer
rename src/App.jsx src/App.tsx
```

**Or in VS Code**:
1. Right-click on `App.jsx`
2. Select "Rename" (F2)
3. Change `App.jsx` → `App.tsx`
4. Press Enter

### **Step 2: Update All Imports**
Find all places that import this file and update the import path:
- Old: `import App from './App.jsx'`
- New: `import App from './App'` (extension optional) or `import App from './App.tsx'`

VS Code will usually handle this automatically with Intellisense.

### **Step 3: Add TypeScript Interfaces (Optional but Recommended)**

Before:
```javascript
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // ...
};
```

After (with types):
```typescript
const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  // ...
};
```

---

## How to Migrate (Method 2: Bulk Script)

### **PowerShell Script** (Windows)

```powershell
# Rename all .jsx pages to .tsx
Get-ChildItem -Path "src/pages" -Filter "*.jsx" | ForEach-Object {
    Rename-Item -Path $_.FullName -NewName $_.Name.Replace(".jsx", ".tsx")
}

# Rename all .jsx components to .tsx
Get-ChildItem -Path "src/components" -Recurse -Filter "*.jsx" | ForEach-Object {
    Rename-Item -Path $_.FullName -NewName $_.Name.Replace(".jsx", ".tsx")
}

# Rename .js services to .ts
Get-ChildItem -Path "src/services" -Filter "*.js" | ForEach-Object {
    Rename-Item -Path $_.FullName -NewName $_.Name.Replace(".js", ".ts")
}

# Rename root files
Rename-Item -Path "src/App.jsx" -NewName "App.tsx"
Rename-Item -Path "src/main.jsx" -NewName "main.tsx"
```

### **Bash Script** (macOS/Linux)

```bash
# Rename all .jsx pages to .tsx
for file in src/pages/*.jsx; do
    mv "$file" "${file%.jsx}.tsx"
done

# Rename all .jsx components to .tsx
find src/components -name "*.jsx" -exec bash -c 'mv "$1" "${1%.jsx}.tsx"' _ {} \;

# Rename .js services to .ts
for file in src/services/*.js; do
    mv "$file" "${file%.js}.ts"
done

# Rename root files
mv src/App.jsx src/App.tsx
mv src/main.jsx src/main.tsx
```

---

## After Migration: Update Import Paths

### **Files to Update Imports In**:
1. **App.tsx** (formerly App.jsx)
   - All page imports will still work without `.jsx` extension
   - Can optionally add `.tsx` extension

2. **main.tsx** (formerly main.jsx)
   - Import App from './App' (no change needed)

3. **Any other files** importing the renamed files
   - Should auto-resolve in VS Code

### **Example**:
In `App.tsx`:
```typescript
// These all work:
import Home from './pages/Home'        // Auto-resolves to Home.tsx
import Home from './pages/Home.tsx'    // Explicit
import Home from './pages/Home.jsx'    // Was old way, won't work after migration
```

---

## Type Definitions for JS → TS Files

### **For Services (api.ts, mockData.ts)**

```typescript
// api.ts
interface AuthResponse {
  token: string;
  user: User;
}

interface SearchParams {
  state: string;
  documentType: string;
}

export const apiService = {
  // ... existing methods with return types
};
```

### **For Components**

```typescript
// Header.tsx
interface NavLink {
  name: string;
  path: string;
}

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const navLinks: NavLink[] = [
    // ...
  ];
  // ...
};
```

---

## Testing After Migration

### **1. TypeScript Compilation**
```bash
npm run build  # Should have ZERO errors
```

### **2. Development Server**
```bash
npm run dev    # Should start without errors
```

### **3. Browser Testing**
- All pages should render correctly
- No console errors
- All functionality should work as before

### **4. Specific Tests**
- [ ] Login/Signup flow works
- [ ] Customer Dashboard loads
- [ ] Vendor Dashboard loads
- [ ] Admin Analytics loads
- [ ] All navigation works
- [ ] No console errors

---

## Common Issues & Solutions

### **Issue: "Module not found" after rename**

**Cause**: Import statements still reference old file extensions

**Solution**: Update imports or delete the extension (both work)
```typescript
// Both work:
import Component from './Component'      // Recommended
import Component from './Component.tsx'  // Also works
```

### **Issue: ESLint errors after migration**

**Cause**: .tsx files have stricter linting rules

**Solution**: Add proper TypeScript types
```typescript
// Add these interfaces
interface Props {
  name: string;
  age: number;
}

const MyComponent: React.FC<Props> = ({ name, age }) => {
  // ...
};
```

### **Issue: TypeScript complaints about props**

**Cause**: Missing type definitions

**Solution**: Add proper typing
```typescript
// Before
const Header = () => { ... }

// After
interface HeaderProps {
  // Add props if needed
}

const Header: React.FC<HeaderProps> = () => { ... }
```

---

## Rollback Plan (If Needed)

If something breaks after migration:

```bash
# Rename everything back to .jsx
Get-ChildItem -Path "src" -Recurse -Filter "*.tsx" | ForEach-Object {
    Rename-Item -Path $_.FullName -NewName $_.Name.Replace(".tsx", ".jsx")
}
```

But this shouldn't be necessary - the migration is safe!

---

## Migration Timeline

- **Phase 1**: Root files (App.jsx, main.jsx) - 5 min
- **Phase 2**: Pages - 30 min
- **Phase 3**: Components - 45 min
- **Phase 4**: Services - 10 min
- **Phase 5**: Testing & validation - 20 min

**Total**: ~2 hours

---

## Recommended Approach

1. **Do NOT rename all files at once**
2. **Instead**:
   - Rename in batches (pages first, then components)
   - Test after each batch
   - Fix any import issues before proceeding
3. **Benefits**:
   - Easier to identify which rename caused issues
   - Can test functionality incrementally
   - More confidence in the process

---

## Benefits After Migration

✅ **Single file type** (.tsx) across the project  
✅ **Better IDE support** - Intellisense for imports  
✅ **Proper TypeScript** - Full type safety  
✅ **Easier maintenance** - Consistent development experience  
✅ **Better team collaboration** - Clear standards  
✅ **Future-proof** - TypeScript adoption complete  

---

## References

- [TypeScript React Docs](https://www.typescriptlang.org/docs/handbook/jsx.html)
- [Vite TypeScript Support](https://vitejs.dev/guide/features.html#typescript)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)

---

**Next**: After you've tested the workflows with the TESTING_GUIDE.md, you can proceed with this consolidation plan!
