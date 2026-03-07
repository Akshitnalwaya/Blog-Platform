# Full-Stack Blog Website

A full-stack blog platform built with React.js frontend and Node.js/Express.js backend featuring RESTful APIs, user authentication, and CRUD operations.

## Tech Stack

**Frontend:**
- React.js
- React Router DOM
- Vite
- CSS3

**Backend:**
- Node.js
- Express.js
- Express Session
- bcrypt.js

**Storage:**
- JSON file-based persistence

## Features

- View all blog posts
- Read individual posts with formatted content
- User authentication (login/logout)
- Admin dashboard for post management
- Create, edit, and delete posts (authenticated)
- Responsive design
- MVC architecture
- RESTful API design

## Project Structure

```
blog-website/
├── server/
│   ├── server.js              # Express entry point
│   ├── routes/
│   │   ├── api.js             # Post CRUD routes
│   │   └── auth.js            # Authentication routes
│   ├── controllers/
│   │   ├── postController.js
│   │   └── authController.js
│   ├── models/
│   │   └── postModel.js       # JSON file operations
│   ├── middleware/
│   │   └── authMiddleware.js
│   └── data/
│       ├── posts.json
│       └── users.json
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Post.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Admin.jsx
│   │   └── utils/
│   │       └── api.js
│   └── vite.config.js
├── package.json
└── README.md
```

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/akshitnalwaya/blog-website.git
   cd blog-website
   ```

2. Install dependencies:
   ```bash
   npm run install-all
   ```

## Running the Application

### Development

Run both servers simultaneously:

**Terminal 1 - Backend (port 3000):**
```bash
npm run server
```

**Terminal 2 - Frontend (port 5173):**
```bash
npm run client
```

Open http://localhost:5173

### Production

Build and serve:
```bash
npm run build
npm start
```

Open http://localhost:3000

## API Endpoints

### Posts (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/posts` | Get all posts |
| GET | `/api/posts/:id` | Get single post |

### Posts (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/posts` | Create new post |
| PUT | `/api/posts/:id` | Update post |
| DELETE | `/api/posts/:id` | Delete post |

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/check` | Check auth status |

## Default Credentials

- **Username:** admin
- **Password:** admin123

## Author

**Akshit Nalwaya**
- GitHub: [@akshitnalwaya](https://github.com/akshitnalwaya)
- LinkedIn: [akshitnalwaya](https://linkedin.com/in/akshitnalwaya)

## License

MIT
