# Neighborhood Library Service

## Overview
This project implements a neighborhood library service using a gRPC-based backend in Python, a PostgreSQL database for data storage, and a React frontend for user interaction. The service manages books, members, and borrowing operations.

## Project Structure
```
neighborhood-library-service
├── backend
│   ├── grpc
│   ├── server
│   └── requirements.txt
├── frontend
│   └── src
├── gateway
├── docker-compose.yml
├── setup
└── README.md
```

## Backend Setup

### Database Setup
1. Navigate to the `setup` directory.
2. Run the SQL script to initialize the database:
   ```bash
   psql -U <username> -d <database_name> -f init.sql
   ```
3. Ensure PostgreSQL is running and accessible.

### Python Environment
1. Navigate to the `backend` directory.
2. Install the required packages:
   ```bash
   pip install -r requirements.txt
   ```

### Running the gRPC Server
1. Navigate to the `backend/server` directory.
2. Start the server:
   ```bash
   python main.py
   ```

## Frontend Setup
1. Navigate to the `frontend` directory.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the React application:
   ```bash
   npm start
   ```

## API Gateway
1. Navigate to the `gateway` directory.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the API Gateway:
   ```bash
   node app.js
   ```

## Docker Setup
To run the entire application using Docker, use the following command in the root directory:
```bash
docker-compose up
```

## Additional Information
- The gRPC service is defined in `backend/grpc/library.proto`.
- The generated Python files for gRPC are located in `backend/grpc/generated/`.
- The frontend React application is located in the `frontend/src` directory.

## Testing
You can test the service by using the frontend application or by directly calling the gRPC endpoints using a gRPC client.

## License
This project is licensed under the MIT License.