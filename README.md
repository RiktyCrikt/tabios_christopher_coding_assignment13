# Coding Assignment 13 - UI Garden Build Checks

## Author

Christopher Tabios

## Description

This project extends Coding Assignment 12 by implementing
automated build checks using Prettier, ESLint, Husky,
Vitest, and GitHub Actions.

The React component library is packaged and consumed by a
Create React App application. The production application
is hosted using Docker and Nginx.

## Prerequisites

- Node.js 24
- npm
- Git
- Docker Desktop

## Installation

Install the project dependencies:

```bash
npm ci
```

Install the Playwright Chromium browser:

```bash
npx playwright install chromium
```

## Running the Application with Docker

Make sure Docker Desktop is running.

Build the Docker image:

```bash
docker build -t tabios_christopher_coding_assignment13 .
```

Run the Docker container:

```bash
docker run -d --name tabios_christopher_coding_assignment13 -p 8018:8018 tabios_christopher_coding_assignment13
```

Open the application in your browser:

http://127.0.0.1:8018

Container name:

`tabios_christopher_coding_assignment13`

Container working directory:

`/tabios_christopher_ui_garden_build_checks`

## Automated Build Checks

### Prettier

Checks that the source code follows consistent formatting.

```bash
npm run format:check
```

Automatically formats the source code:

```bash
npm run format
```

### ESLint

Checks the source code for errors and coding issues.

```bash
npm run lint
```

### Vitest

Runs automated component tests.

```bash
npm test
```

### Combined Checks

Runs Prettier, ESLint, and Vitest together.

```bash
npm run check
```

## Husky Pre-Commit Hooks

Husky automatically runs the combined checks before
each Git commit.

If formatting, linting, or testing fails, the commit
is rejected until the issues are resolved.

## GitHub Actions

GitHub Actions runs automated checks when code is pushed
to the repository or a pull request is submitted.

The workflow performs the following checks:

1. Installs project dependencies.
2. Installs Playwright Chromium.
3. Checks formatting using Prettier.
4. Checks code quality using ESLint.
5. Runs automated tests using Vitest.
6. Builds the React component library.

Failed checks are reported in the GitHub Actions tab,
even if local pre-commit hooks are bypassed.

## Running Storybook

```bash
npm run storybook
```

Open http://localhost:6006 to view the component library.

## Stopping the Docker Container

```bash
docker stop tabios_christopher_coding_assignment13
```

## Removing the Docker Container

```bash
docker rm tabios_christopher_coding_assignment13
```
