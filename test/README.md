# Testing Documentation

This document provides an overview of the testing approach for the Inhibitory Control Backend project.

## Testing Structure

The tests are organized into two main categories:

1. **Unit Tests**: Located in `test/unit`, these tests focus on testing individual components in isolation.
   - `models`: Tests for database models
   - `repositories`: Tests for data access layer
   - `services`: Tests for business logic
   - `controllers`: Tests for HTTP request handling

2. **Integration Tests**: Located in `test/integration`, these tests focus on testing the interaction between components.
   - `performance-tables`: Tests for the performance tables API
   - `health`: Tests for the health check endpoint
   - `error-handling`: Tests for error handling middleware
   - `level`: Tests for the level API (to be implemented)
   - `training-sessions`: Tests for the training sessions API (to be implemented)

## Test Setup

- **Jest**: Used as the test runner and assertion library
- **Supertest**: Used for testing HTTP endpoints
- **Mock Objects**: Used to isolate components during unit testing

The test environment is configured in the following files:
- `test/setup.js`: Common setup code for all tests
- `jest.config.js`: Jest configuration
- `.env.test`: Environment variables for testing

## Running Tests

To run all tests:
```bash
npm test
```

To run a specific test file:
```bash
npx jest path/to/test/file.test.js
```

To run tests with coverage report:
```bash
npm test
```

## Test Coverage

The test coverage report is generated automatically when running tests. It shows the percentage of code that is covered by tests, broken down by statements, branches, functions, and lines.

## Mocking Strategy

- **Unit Tests**: External dependencies are mocked to isolate the component being tested.
- **Integration Tests**: Some components may be mocked to avoid external dependencies like databases.

## Best Practices

1. **Test Isolation**: Each test should be independent and not rely on the state from other tests.
2. **Descriptive Test Names**: Use descriptive names that explain what the test is checking.
3. **Arrange-Act-Assert**: Structure tests with clear setup, action, and assertion phases.
4. **Mock External Dependencies**: Use mocks for external services, databases, etc.
5. **Test Edge Cases**: Include tests for error conditions and edge cases.

## Future Improvements

1. Add more integration tests for all API endpoints
2. Improve test coverage for all components
3. Add end-to-end tests for critical user flows
4. Set up a CI/CD pipeline to run tests automatically