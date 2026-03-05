import noConsoleRule from "./eslint_rule/no_console.js";

export default [
  {
    files: ["**/*.js"],

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },

    plugins: {
      custom: {
        rules: {
          "no-console-log": noConsoleRule,
        },
      },
    },

    rules: {
      "custom/no-console-log": "error",
    },
  },
];