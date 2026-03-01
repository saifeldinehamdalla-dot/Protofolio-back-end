# Portfolio Backend API

Express.js REST API for the portfolio application with MongoDB.

## Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your MongoDB URI:
```bash
cp .env.example .env
```

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/portfolio
```

### 3. Run the Server

**Development** (with hot reload):
```bash
npm run dev
```

**Production**:
```bash
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Skills
- `GET /api/skills` - Get all skills
- `GET /api/skills/:id` - Get skill by ID
- `POST /api/skills` - Create new skill
- `PUT /api/skills/:id` - Update skill
- `DELETE /api/skills/:id` - Delete skill

### About
- `GET /api/about` - Get all about info
- `GET /api/about/:id` - Get about by ID
- `POST /api/about` - Create new about
- `PUT /api/about/:id` - Update about
- `DELETE /api/about/:id` - Delete about

### Contact
- `GET /api/contact` - Get all contact messages
- `POST /api/contact` - Send new contact message
- `DELETE /api/contact/:id` - Delete contact message

## Project Structure
```
back-end/
├── index.js          # Main server file
├── configdb.js       # MongoDB connection
├── package.json      # Dependencies
├── models/           # Mongoose schemas
│   ├── project.js
│   ├── Skill.js
│   ├── About.js
│   └── Contact.js
├── routes/           # API routes
│   ├── project.js
│   ├── Skill.js
│   ├── About.js
│   └── Contact.js
├── .env.example      # Environment variables template
└── .gitignore        # Git ignore rules
```

## Technologies
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables

## Notes
- CORS is enabled for all origins. Update in `index.js` for production
- All API responses follow RESTful conventions
- Timestamps are automatically added to documents
"# Protofolio-back-end" 
