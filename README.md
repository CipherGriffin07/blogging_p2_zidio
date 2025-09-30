# Blogging Platform

A full-stack blogging application where users can create, edit, delete, and view blogs. Features include rich text editing, user authentication, likes, comments, user profiles, search and category filtering, and an admin dashboard.

## Features

- User authentication with JWT
- Create, edit, and delete blog posts using a rich text editor (React Quill)
- Like and comment on blog posts
- User profiles displaying authored blogs
- Search and category filtering of posts
- Admin dashboard to manage posts and users
- Tech stack includes React.js, Redux, Tailwind CSS, Node.js, Express.js, and MongoDB

## Getting Started

### Prerequisites

- Node.js and npm installed
- MongoDB instance (local or cloud)
- Git installed

### Installation

1. Clone the repository: git clone https://github.com/CipherGriffin07/blog_plat_p2_zidio.git

2. Navigate to the project folder:
cd blogging-platform

3. Install backend dependencies and set up environment variables:

cd backend
npm install

Create a `.env` file in `backend` with:
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000

4. Start the backend server:
npm start

5. Install frontend dependencies and start the frontend:

cd ../frontend
npm install
npm start

The React app will open in your default browser at `http://localhost:3000`.

## Usage

- Register users and log in
- Create, edit, delete blogs
- Like and comment on blogs
- View user profiles and search for blogs

## Tech Stack

- Frontend: React.js, Redux, Tailwind CSS, React Quill
- Backend: Node.js, Express.js, MongoDB
- Tools: GitHub, Cloudinary (image upload), Postman (API testing)

## Contributing

Contributions are welcome! Please open issues for bugs or feature requests.

## License

This project is open-source and available under the MIT License.

## Contact

Created by CipherGriffin07  

Feel free to reach out via GitHub.


