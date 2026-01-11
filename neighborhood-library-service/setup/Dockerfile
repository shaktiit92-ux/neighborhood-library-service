FROM python:3.9-slim

# Set the working directory
WORKDIR /app

# Copy the requirements file
COPY ../backend/requirements.txt .

# Install the required packages
RUN pip install --no-cache-dir -r requirements.txt

# Copy the backend code
COPY ../backend /app

# Expose the port the app runs on
EXPOSE 50051

# Command to run the application
CMD ["python", "-m", "server.main"]