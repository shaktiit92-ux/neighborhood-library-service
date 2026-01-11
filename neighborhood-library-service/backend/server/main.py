from concurrent import futures
import grpc
import time
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from backend.grpc.generated import library_pb2_grpc
from backend.server.services.library_service import LibraryService
from backend.server.db.database import init_db

def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=10))
    library_pb2_grpc.add_LibraryServiceServicer_to_server(LibraryService(), server)
    server.add_insecure_port('[::]:50051')
    server.start()
    print("gRPC server is running on port 50051...")
    
    try:
        while True:
            time.sleep(86400)  # Keep the server running for 24 hours
    except KeyboardInterrupt:
        server.stop(0)

if __name__ == '__main__':
    init_db()  # Initialize the database
    serve()