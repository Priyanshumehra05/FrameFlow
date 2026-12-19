 FrameFlow 

An Image Sharing & Social Feed Application

FrameFlow is a web application inspired by social media platforms. It allows users to upload images with captions and view posts in a dynamic social feed.

 Features

- Upload images with captions.
- Store post information in MongoDB.
- Display uploaded posts dynamically.
- Image hosting using ImageKit.
- Backend API integration.
- Responsive frontend interface.

Technologies Used

Frontend

- HTML5
- CSS3
- JavaScript

Backend

- Node.js
- Express.js
- REST APIs

Database & Storage

- MongoDB
- Mongoose
- ImageKit

 
 Project Structure

FrameFlow/
│
├── FRONTEND/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── feed.html
│   ├── feed.css
│   └── feed.js
│
├── src/
│   ├── db/
│   ├── models/
│   ├── services/
│   └── app.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── server.js

 Installation & Setup

1. Clone this repository:

git clone https://github.com/Priyanshumehra05/FrameFlow.git

2. Open the project folder:

cd FrameFlow

3. Install dependencies:

npm install

4. Configure your environment variables in a ".env" file.

5. Start the backend server:

node server.js

 Project Goal

The main goal of FrameFlow is to understand frontend-backend integration, REST APIs, database connectivity, and cloud-based image uploading.

 Developer

Priyanshu Mehra

GitHub: https://github.com/Priyanshumehra05

## Screenshots

### Upload Page
![Upload Page](screenshots/upload.png)

### Feed Page
![Feed Page](screenshots/feed.png)
