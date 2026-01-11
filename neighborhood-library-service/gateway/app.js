const express = require('express');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const app = express();
const PORT = process.env.PORT || 3000;

const PROTO_PATH = '/Users/shakti/Documents/Numini-assignment-shakti/neighborhood-library-service/backend/grpc/library.proto';

// Load proto file
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
});

const libraryProto = grpc.loadPackageDefinition(packageDefinition);
const libraryPackage = libraryProto.library;

// Middleware to parse JSON requests
app.use(express.json());

// Create a gRPC client using proto-loader
const client = new libraryPackage.LibraryService('localhost:50051', grpc.credentials.createInsecure());

// Routes for books
app.use('/api/books', require('./routes/books')(client));

// Routes for members
app.use('/api/members', require('./routes/members')(client));

// Routes for borrowing
app.use('/api/borrow', require('./routes/borrow')(client));

// Start the server
app.listen(PORT, () => {
    console.log(`API Gateway is running on http://localhost:${PORT}`);
});