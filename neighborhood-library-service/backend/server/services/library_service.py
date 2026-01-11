from concurrent import futures
import grpc
from backend.grpc.generated import library_pb2, library_pb2_grpc
from backend.server.db.database import get_db_connection
from backend.server.db.models import Book, Member, BorrowRecord

class LibraryService(library_pb2_grpc.LibraryServiceServicer):

    def CreateBook(self, request, context):
        try:
            with get_db_connection() as conn:
                # Access the nested book field from the BookRequest
                book_data = request.book
                # Create a new Book entry with the title and author
                from sqlalchemy import text
                result = conn.execute(
                    text("INSERT INTO books (title, author, isbn) VALUES (:title, :author, :isbn) RETURNING id"),
                    {"title": book_data.title, "author": book_data.author, "isbn": book_data.isbn or ""}
                )
                conn.commit()
                book_id = result.scalar()
                return library_pb2.BookResponse(
                    book=library_pb2.Book(
                        id=book_id,
                        title=book_data.title,
                        author=book_data.author,
                        isbn=book_data.isbn
                    )
                )
        except Exception as e:
            context.set_code(grpc.StatusCode.INTERNAL)
            context.set_details(f"Failed to create book: {str(e)}")
            return library_pb2.BookResponse()

    def UpdateBook(self, request, context):
        try:
            with get_db_connection() as conn:
                book_data = request.book
                from sqlalchemy import text
                conn.execute(
                    text("UPDATE books SET title = :title, author = :author, isbn = :isbn WHERE id = :id"),
                    {"id": book_data.id, "title": book_data.title, "author": book_data.author, "isbn": book_data.isbn or ""}
                )
                conn.commit()
                return library_pb2.BookResponse(
                    book=library_pb2.Book(
                        id=book_data.id,
                        title=book_data.title,
                        author=book_data.author,
                        isbn=book_data.isbn
                    )
                )
        except Exception as e:
            context.set_code(grpc.StatusCode.INTERNAL)
            context.set_details(f"Failed to update book: {str(e)}")
            return library_pb2.BookResponse()

    def CreateMember(self, request, context):
        try:
            with get_db_connection() as conn:
                member_data = request.member
                from sqlalchemy import text
                result = conn.execute(
                    text("INSERT INTO members (name, contact_info) VALUES (:name, :contact_info) RETURNING id"),
                    {"name": member_data.name, "contact_info": member_data.contact_info or ""}
                )
                conn.commit()
                member_id = result.scalar()
                return library_pb2.MemberResponse(
                    member=library_pb2.Member(
                        id=member_id,
                        name=member_data.name,
                        contact_info=member_data.contact_info
                    )
                )
        except Exception as e:
            context.set_code(grpc.StatusCode.INTERNAL)
            context.set_details(f"Failed to create member: {str(e)}")
            return library_pb2.MemberResponse()

    def BorrowBook(self, request, context):
        try:
            with get_db_connection() as conn:
                from sqlalchemy import text
                # Create a borrow record
                result = conn.execute(
                    text("INSERT INTO borrow_records (member_id, book_id) VALUES (:member_id, :book_id) RETURNING id, borrowed_at"),
                    {"member_id": request.member_id, "book_id": request.book_id}
                )
                conn.commit()
                row = result.fetchone()
                borrow_id, borrow_date = row[0], row[1]
                
                return library_pb2.BorrowBookResponse(
                    borrowing=library_pb2.Borrowing(
                        id=borrow_id,
                        member_id=request.member_id,
                        book_id=request.book_id,
                        borrow_date=str(borrow_date) if borrow_date else ""
                    )
                )
        except Exception as e:
            context.set_code(grpc.StatusCode.INTERNAL)
            context.set_details(f"Failed to borrow book: {str(e)}")
            return library_pb2.BorrowBookResponse()

    def ReturnBook(self, request, context):
        with get_db_connection() as conn:
            # Check if the borrow record exists
            borrow_record = conn.execute(BorrowRecord.__table__.select().where(BorrowRecord.id == request.borrowing_id)).fetchone()
            if not borrow_record:
                context.set_code(grpc.StatusCode.NOT_FOUND)
                context.set_details("Borrow record not found.")
                return library_pb2.ReturnBookResponse()

            # Mark the book as available
            conn.execute(Book.__table__.update().where(Book.id == borrow_record.book_id).values(is_borrowed=False))

            # Update the borrow record with return date
            conn.execute(BorrowRecord.__table__.update().where(BorrowRecord.id == request.borrowing_id).values(return_date="NOW()"))

            return library_pb2.ReturnBookResponse(borrowing=library_pb2.Borrowing(
                id=borrow_record.id,
                member_id=borrow_record.member_id,
                book_id=borrow_record.book_id,
                borrow_date=str(borrow_record.borrow_date),
                return_date=str(borrow_record.return_date)
            ))

    def QueryBorrowedBooks(self, request, context):
        with get_db_connection() as conn:
            # Fetch borrowed books for the member
            borrowed_books = conn.execute(BorrowRecord.__table__.select().where(BorrowRecord.member_id == request.member_id, BorrowRecord.return_date.is_(None))).fetchall()
            records = []
            for record in borrowed_books:
                book = conn.execute(Book.__table__.select().where(Book.id == record.book_id)).fetchone()
                records.append(library_pb2.Borrowing(
                    id=record.id,
                    member_id=record.member_id,
                    book_id=record.book_id,
                    borrow_date=str(record.borrow_date)
                ))

            return library_pb2.QueryBorrowedBooksResponse(records=records)

    def ListBooks(self, request, context):
        try:
            with get_db_connection() as conn:
                from sqlalchemy import text
                # Fetch all books from the database
                result = conn.execute(text("SELECT id, title, author, isbn FROM books"))
                books = []
                for row in result:
                    books.append(library_pb2.Book(
                        id=row[0],
                        title=row[1],
                        author=row[2],
                        isbn=row[3] or ""
                    ))
                return library_pb2.ListBooksResponse(books=books)
        except Exception as e:
            context.set_code(grpc.StatusCode.INTERNAL)
            context.set_details(f"Failed to list books: {str(e)}")
            return library_pb2.ListBooksResponse()

def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=10))
    library_pb2_grpc.add_LibraryServiceServicer_to_server(LibraryService(), server)
    server.add_insecure_port('[::]:50051')
    server.start()
    server.wait_for_termination()

if __name__ == '__main__':
    serve()