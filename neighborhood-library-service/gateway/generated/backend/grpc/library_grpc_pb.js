// GENERATED CODE -- DO NOT EDIT!

'use strict';
var grpc = require('@grpc/grpc-js');
var backend_grpc_library_pb = require('../../backend/grpc/library_pb.js');

function serialize_library_BookRequest(arg) {
  if (!(arg instanceof backend_grpc_library_pb.BookRequest)) {
    throw new Error('Expected argument of type library.BookRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_library_BookRequest(buffer_arg) {
  return backend_grpc_library_pb.BookRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_library_BookResponse(arg) {
  if (!(arg instanceof backend_grpc_library_pb.BookResponse)) {
    throw new Error('Expected argument of type library.BookResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_library_BookResponse(buffer_arg) {
  return backend_grpc_library_pb.BookResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_library_BorrowBookRequest(arg) {
  if (!(arg instanceof backend_grpc_library_pb.BorrowBookRequest)) {
    throw new Error('Expected argument of type library.BorrowBookRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_library_BorrowBookRequest(buffer_arg) {
  return backend_grpc_library_pb.BorrowBookRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_library_BorrowBookResponse(arg) {
  if (!(arg instanceof backend_grpc_library_pb.BorrowBookResponse)) {
    throw new Error('Expected argument of type library.BorrowBookResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_library_BorrowBookResponse(buffer_arg) {
  return backend_grpc_library_pb.BorrowBookResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_library_ListBooksRequest(arg) {
  if (!(arg instanceof backend_grpc_library_pb.ListBooksRequest)) {
    throw new Error('Expected argument of type library.ListBooksRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_library_ListBooksRequest(buffer_arg) {
  return backend_grpc_library_pb.ListBooksRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_library_ListBooksResponse(arg) {
  if (!(arg instanceof backend_grpc_library_pb.ListBooksResponse)) {
    throw new Error('Expected argument of type library.ListBooksResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_library_ListBooksResponse(buffer_arg) {
  return backend_grpc_library_pb.ListBooksResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_library_ListBorrowedBooksRequest(arg) {
  if (!(arg instanceof backend_grpc_library_pb.ListBorrowedBooksRequest)) {
    throw new Error('Expected argument of type library.ListBorrowedBooksRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_library_ListBorrowedBooksRequest(buffer_arg) {
  return backend_grpc_library_pb.ListBorrowedBooksRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_library_ListBorrowedBooksResponse(arg) {
  if (!(arg instanceof backend_grpc_library_pb.ListBorrowedBooksResponse)) {
    throw new Error('Expected argument of type library.ListBorrowedBooksResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_library_ListBorrowedBooksResponse(buffer_arg) {
  return backend_grpc_library_pb.ListBorrowedBooksResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_library_MemberRequest(arg) {
  if (!(arg instanceof backend_grpc_library_pb.MemberRequest)) {
    throw new Error('Expected argument of type library.MemberRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_library_MemberRequest(buffer_arg) {
  return backend_grpc_library_pb.MemberRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_library_MemberResponse(arg) {
  if (!(arg instanceof backend_grpc_library_pb.MemberResponse)) {
    throw new Error('Expected argument of type library.MemberResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_library_MemberResponse(buffer_arg) {
  return backend_grpc_library_pb.MemberResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_library_QueryBorrowedBooksRequest(arg) {
  if (!(arg instanceof backend_grpc_library_pb.QueryBorrowedBooksRequest)) {
    throw new Error('Expected argument of type library.QueryBorrowedBooksRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_library_QueryBorrowedBooksRequest(buffer_arg) {
  return backend_grpc_library_pb.QueryBorrowedBooksRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_library_QueryBorrowedBooksResponse(arg) {
  if (!(arg instanceof backend_grpc_library_pb.QueryBorrowedBooksResponse)) {
    throw new Error('Expected argument of type library.QueryBorrowedBooksResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_library_QueryBorrowedBooksResponse(buffer_arg) {
  return backend_grpc_library_pb.QueryBorrowedBooksResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_library_ReturnBookRequest(arg) {
  if (!(arg instanceof backend_grpc_library_pb.ReturnBookRequest)) {
    throw new Error('Expected argument of type library.ReturnBookRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_library_ReturnBookRequest(buffer_arg) {
  return backend_grpc_library_pb.ReturnBookRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_library_ReturnBookResponse(arg) {
  if (!(arg instanceof backend_grpc_library_pb.ReturnBookResponse)) {
    throw new Error('Expected argument of type library.ReturnBookResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_library_ReturnBookResponse(buffer_arg) {
  return backend_grpc_library_pb.ReturnBookResponse.deserializeBinary(new Uint8Array(buffer_arg));
}


// The library service definition
var LibraryServiceService = exports.LibraryServiceService = {
  createBook: {
    path: '/library.LibraryService/CreateBook',
    requestStream: false,
    responseStream: false,
    requestType: backend_grpc_library_pb.BookRequest,
    responseType: backend_grpc_library_pb.BookResponse,
    requestSerialize: serialize_library_BookRequest,
    requestDeserialize: deserialize_library_BookRequest,
    responseSerialize: serialize_library_BookResponse,
    responseDeserialize: deserialize_library_BookResponse,
  },
  updateBook: {
    path: '/library.LibraryService/UpdateBook',
    requestStream: false,
    responseStream: false,
    requestType: backend_grpc_library_pb.BookRequest,
    responseType: backend_grpc_library_pb.BookResponse,
    requestSerialize: serialize_library_BookRequest,
    requestDeserialize: deserialize_library_BookRequest,
    responseSerialize: serialize_library_BookResponse,
    responseDeserialize: deserialize_library_BookResponse,
  },
  createMember: {
    path: '/library.LibraryService/CreateMember',
    requestStream: false,
    responseStream: false,
    requestType: backend_grpc_library_pb.MemberRequest,
    responseType: backend_grpc_library_pb.MemberResponse,
    requestSerialize: serialize_library_MemberRequest,
    requestDeserialize: deserialize_library_MemberRequest,
    responseSerialize: serialize_library_MemberResponse,
    responseDeserialize: deserialize_library_MemberResponse,
  },
  updateMember: {
    path: '/library.LibraryService/UpdateMember',
    requestStream: false,
    responseStream: false,
    requestType: backend_grpc_library_pb.MemberRequest,
    responseType: backend_grpc_library_pb.MemberResponse,
    requestSerialize: serialize_library_MemberRequest,
    requestDeserialize: deserialize_library_MemberRequest,
    responseSerialize: serialize_library_MemberResponse,
    responseDeserialize: deserialize_library_MemberResponse,
  },
  borrowBook: {
    path: '/library.LibraryService/BorrowBook',
    requestStream: false,
    responseStream: false,
    requestType: backend_grpc_library_pb.BorrowBookRequest,
    responseType: backend_grpc_library_pb.BorrowBookResponse,
    requestSerialize: serialize_library_BorrowBookRequest,
    requestDeserialize: deserialize_library_BorrowBookRequest,
    responseSerialize: serialize_library_BorrowBookResponse,
    responseDeserialize: deserialize_library_BorrowBookResponse,
  },
  returnBook: {
    path: '/library.LibraryService/ReturnBook',
    requestStream: false,
    responseStream: false,
    requestType: backend_grpc_library_pb.ReturnBookRequest,
    responseType: backend_grpc_library_pb.ReturnBookResponse,
    requestSerialize: serialize_library_ReturnBookRequest,
    requestDeserialize: deserialize_library_ReturnBookRequest,
    responseSerialize: serialize_library_ReturnBookResponse,
    responseDeserialize: deserialize_library_ReturnBookResponse,
  },
  queryBorrowedBooks: {
    path: '/library.LibraryService/QueryBorrowedBooks',
    requestStream: false,
    responseStream: false,
    requestType: backend_grpc_library_pb.QueryBorrowedBooksRequest,
    responseType: backend_grpc_library_pb.QueryBorrowedBooksResponse,
    requestSerialize: serialize_library_QueryBorrowedBooksRequest,
    requestDeserialize: deserialize_library_QueryBorrowedBooksRequest,
    responseSerialize: serialize_library_QueryBorrowedBooksResponse,
    responseDeserialize: deserialize_library_QueryBorrowedBooksResponse,
  },
  listBorrowedBooks: {
    path: '/library.LibraryService/ListBorrowedBooks',
    requestStream: false,
    responseStream: false,
    requestType: backend_grpc_library_pb.ListBorrowedBooksRequest,
    responseType: backend_grpc_library_pb.ListBorrowedBooksResponse,
    requestSerialize: serialize_library_ListBorrowedBooksRequest,
    requestDeserialize: deserialize_library_ListBorrowedBooksRequest,
    responseSerialize: serialize_library_ListBorrowedBooksResponse,
    responseDeserialize: deserialize_library_ListBorrowedBooksResponse,
  },
  listBooks: {
    path: '/library.LibraryService/ListBooks',
    requestStream: false,
    responseStream: false,
    requestType: backend_grpc_library_pb.ListBooksRequest,
    responseType: backend_grpc_library_pb.ListBooksResponse,
    requestSerialize: serialize_library_ListBooksRequest,
    requestDeserialize: deserialize_library_ListBooksRequest,
    responseSerialize: serialize_library_ListBooksResponse,
    responseDeserialize: deserialize_library_ListBooksResponse,
  },
};

exports.LibraryServiceClient = grpc.makeGenericClientConstructor(LibraryServiceService, 'LibraryService');
