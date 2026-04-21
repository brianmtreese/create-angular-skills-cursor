# Build Better Angular Workflows with Cursor Skills

A small Angular project that demonstrates how to use **custom Cursor Skills** to improve an Angular workflow.

This repo includes examples for:

- generating an Angular component with a custom Cursor Skill
- generating component unit tests with a second custom Cursor Skill
- keeping those skills in the project so the workflow can be shared with a team

## Included Skills

- `.cursor/skills/angular-component-generator/`
  Creates a component and wires it into the app based on the details you provide.

- `.cursor/skills/add-component-unit-tests/`
  Generates unit tests for an Angular component based on its implementation.

## Demo Output

This repo includes a sample `hello-world` component created with the component generator skill, along with its generated spec file.

## Run the Project

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
ng serve
```

Then open http://localhost:4200/.

## Run Tests

```bash
ng test
```

## Notes

This project is meant to support a tutorial on building project-level Cursor Skills for Angular. The skills here are a starting point and can be refined to better match your team’s patterns, conventions, and architecture.