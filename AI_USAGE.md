# AI Usage Documentation – Scoreline

## 1. Introduction

AI tools were used as development assistance during the implementation of the Scoreline mobile application for IN3210 – Mobile Applications Development, Assignment 2.

AI assistance was mainly used to understand React Native concepts, troubleshoot development errors, improve code structure, and support testing and documentation.

All generated suggestions were reviewed and tested during implementation.

## 2. Areas Where AI Assistance Was Used

### 2.1 Project Setup and Configuration
AI assistance was used to troubleshoot React Native CLI setup, Android emulator configuration, Gradle build errors, and development environment issues.

### 2.2 Application Development
AI assistance supported the implementation and refinement of:
- Redux Toolkit state management.
- Authentication and secure token storage.
- React Navigation.
- Sports event API integration.
- Favourite match management.
- Infinite scrolling and pull-to-refresh.

### 2.3 Debugging and Testing
AI assistance was used to investigate TypeScript errors, ESLint warnings, Jest configuration issues, and native module mocking.

### 2.4 Documentation
AI assistance was used to organize the README and prepare project documentation.

## 3. Example of Reviewing and Correcting AI Output

### Initial AI-generated suggestion

An initial Jest test attempted to render the entire application component directly using React Test Renderer.

### Problem identified

The application imports native modules such as React Native Keychain and React Navigation. These native dependencies are not fully available in the Jest test environment, resulting in test execution errors.

### Correction made

The initial full-application rendering test was replaced with focused Redux unit tests. A Jest mock was also added for the React Native Keychain module.

The final tests verify:

1. Adding an event to favourites.
2. Removing an event from favourites.
3. Clearing the authentication session during logout.

### Result

All three automated tests passed successfully.

This correction demonstrates that AI-generated suggestions were reviewed and adapted to the actual project environment rather than being accepted without verification.

## 4. Responsible Use of AI

- AI-generated code was reviewed before being included in the project.
- Commands and configuration changes were tested in the local development environment.
- Errors were investigated and corrected through repeated testing.
- Application functionality was manually checked using the Android emulator.
- AI assistance was used as a development support tool rather than a replacement for understanding and testing the implementation.

## 5. Conclusion

AI tools helped support the development, debugging, testing, and documentation of Scoreline. Reviewing generated suggestions and validating changes through actual application execution and automated tests were important parts of the development process.