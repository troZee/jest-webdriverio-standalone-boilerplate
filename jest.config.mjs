export default {
  preset: 'ts-jest/presets/default-esm',
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.(js|ts)$': '$1',
  },
  testEnvironment: 'node',
  globalSetup: './jest.global.setup.ts',
  globalTeardown: './jest.global.teardown.ts',
  setupFilesAfterEnv: ['./jest.setup.after-env.ts'],
  testPathIgnorePatterns: ['.history', 'node_modules'],
  extensionsToTreatAsEsm: ['.ts'],
  transformIgnorePatterns: [
    'node_modules/(?!(webdriverio|@wdio|expect-webdriverio)/)'
  ],
  transform: {
    '^.+\\.ts$': ['ts-jest', {
      useESM: true
    }]
  }
};
