module.exports = {
  clearMocks: true,
  moduleFileExtensions: ["js", "ts"],
  testMatch: ["**/*.test.ts"],
  transform: {
    "^.+\\.[tj]s$": [
      "ts-jest",
      {tsconfig: {allowJs: true, esModuleInterop: true, module: "commonjs", target: "es2022", lib: ["es2022"]}},
    ],
  },
  transformIgnorePatterns: [
    "/node_modules/(?!(@actions/github|@octokit|universal-user-agent|before-after-hook|content-type|fast-content-type-parse|json-with-bigint)/)",
  ],
  verbose: true,
};
