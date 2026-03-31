## Test Dependencies

To run the toast component tests, you'll need to install the following dev dependencies:

### Installation

```bash
npm install --save-dev \
  jest \
  ts-jest \
  @types/jest \
  @testing-library/react \
  @testing-library/jest-dom \
  @testing-library/user-event \
  jest-environment-jsdom \
  identity-obj-proxy
```

Or if using yarn:

```bash
yarn add --dev \
  jest \
  ts-jest \
  @types/jest \
  @testing-library/react \
  @testing-library/jest-dom \
  @testing-library/user-event \
  jest-environment-jsdom \
  identity-obj-proxy
```

### Dependencies Breakdown

| Package | Version | Purpose |
|---------|---------|---------|
| `jest` | `^29.0.0` | Test runner and assertion library |
| `ts-jest` | `^29.0.0` | TypeScript support for Jest |
| `@types/jest` | `^29.0.0` | TypeScript types for Jest |
| `@testing-library/react` | `^14.0.0` | React testing utilities |
| `@testing-library/jest-dom` | `^6.0.0` | Custom Jest matchers for DOM |
| `@testing-library/user-event` | `^14.0.0` | User interaction simulation |
| `jest-environment-jsdom` | `^29.0.0` | DOM environment for Jest |
| `identity-obj-proxy` | `^3.0.0` | CSS module mocking |

### Package.json Configuration

Add these scripts to your `package.json`:

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:debug": "node --inspect-brk node_modules/.bin/jest --runInBand"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.1.0",
    "@testing-library/react": "^14.1.0",
    "@testing-library/user-event": "^14.5.0",
    "@types/jest": "^29.5.0",
    "identity-obj-proxy": "^3.0.0",
    "jest": "^29.7.0",
    "jest-environment-jsdom": "^29.7.0",
    "ts-jest": "^29.1.0"
  }
}
```

### Minimal Setup for Quick Start

If you only want to run the tests without full coverage setup:

```bash
npm install --save-dev jest ts-jest @types/jest @testing-library/react @testing-library/jest-dom jest-environment-jsdom identity-obj-proxy
```

## Configuration Files Needed

### 1. jest.config.js
Located at project root. Configure Jest behavior, test matching, and coverage.

See `jest.config.js` in this project for a complete example.

### 2. src/setupTests.ts
Runs before each test file to set up the testing environment.

Features:
- Loads @testing-library/jest-dom matchers
- Mocks window.matchMedia
- Mocks requestAnimationFrame
- Suppresses certain console warnings

### 3. tsconfig.json
Ensure your TypeScript config includes:

```json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "lib": ["ES2020", "DOM"],
    "types": ["jest", "@testing-library/jest-dom"]
  },
  "include": ["src"]
}
```

## Verifying Installation

Run this command to verify everything is set up correctly:

```bash
npm test -- --version
```

You should see Jest version information.

To run a quick test:

```bash
npm test
```

All test files in `src/__tests__` directories will be discovered and run.

## Common Issues

### Issue: "Cannot find module 'typescript'"
**Solution:** Make sure TypeScript is installed as a dev dependency

```bash
npm install --save-dev typescript
```

### Issue: "identity-obj-proxy" module not found
**Solution:** This mocks CSS files. Install with:

```bash
npm install --save-dev identity-obj-proxy
```

### Issue: Tests hang or timeout
**Solution:** Make sure you're using `jest.useFakeTimers()` and `jest.useRealTimers()` correctly:

```typescript
beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});
```

### Issue: "React is not defined"
**Solution:** Use `react-jsx` import source in tsconfig.json or add imports to test files

```typescript
import React from 'react';
```

## Optional: Add Pre-commit Hook

Use `husky` and `lint-staged` to run tests before commits:

```bash
npm install --save-dev husky lint-staged
npx husky install
```

Add to `package.json`:

```json
{
  "lint-staged": {
    "src/**/*.{ts,tsx}": ["jest --bail --findRelatedTests"]
  }
}
```

## Next Steps

1. Install dependencies (see Installation section above)
2. Copy `jest.config.js` to project root if needed
3. Copy `src/setupTests.ts` to your project
4. Run `npm test` to execute tests
5. Check coverage with `npm run test:coverage`
