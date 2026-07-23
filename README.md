# Student Registration System

## Description
This is a simple Student Registration System built using HTML, CSS, and JavaScript.

## Features
- Register students
- Display student records
- Delete student records

## Technologies Used
- HTML
- CSS
- JavaScript
- Docker
- Nginx

## How to Run

1. Clone the repository.
2. Build the Docker image:

```bash
docker build -t student-registration-system .
```

3. Run the container:

```bash
docker run -d -p 8080:80 student-registration-system
```

4. Open your browser and visit:

```
http://localhost:8080
```