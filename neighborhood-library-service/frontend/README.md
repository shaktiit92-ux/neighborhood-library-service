# Frontend Documentation for Neighborhood Library Service

## Overview
This is the frontend part of the Neighborhood Library Service project, built using React. It interacts with the backend gRPC services to manage library operations such as creating books, borrowing books, and listing available books.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation
1. Navigate to the `frontend` directory:
   ```
   cd neighborhood-library-service/frontend
   ```

2. Install the required dependencies:
   ```
   npm install
   ```

### Running the Application
To start the React application, run:
```
npm start
```
This will start the development server and open the application in your default web browser.

### Available Components
- **BookList**: Displays a list of all available books in the library.
- **CreateBook**: Allows users to create a new book record.
- **BorrowBook**: Enables users to borrow a book from the library.

### API Integration
The frontend communicates with the backend through the Node.js API Gateway. Ensure that the backend services are running to interact with the API.

## Folder Structure
- `public/`: Contains the static files for the application.
- `src/`: Contains the React components and application logic.
  - `components/`: Contains individual React components.
  - `App.js`: Main application component.
  - `index.js`: Entry point for the React application.

## Contributing
Feel free to contribute to the project by submitting issues or pull requests. 

## License
This project is licensed under the MIT License.