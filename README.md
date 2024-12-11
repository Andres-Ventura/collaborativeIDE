# Collaborative Code Editor

A real-time collaborative code editor with syntax highlighting, multi-user editing, and integrated development features.

## 🚀 Features

- Real-time collaborative editing
- Syntax highlighting for multiple languages
- File system navigation
- User authentication and authorization
- Integrated terminal
- Real-time cursor tracking
- Version history
- Team collaboration tools

## 🛠️ Tech Stack

- **Frontend:** Next.js, React, TypeScript, Monaco Editor
- **Backend:** Flask, Python, WebSocket
- **Database:** PostgreSQL
- **Cache:** Redis
- **Infrastructure:** Docker, AWS

## 🏗️ Prerequisites

- Node.js (v18 or higher)
- Python (3.9 or higher)
- Docker and Docker Compose
- PostgreSQL
- Redis

## 📦 Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/code-editor.git
cd code-editor
```

2. **Frontend Setup**
```bash
cd frontend
cp .env.example .env.local  # Copy and configure environment variables
npm install
npm run dev
```

3. **Backend Setup**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: .\venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env  # Copy and configure environment variables
flask run
```

4. **Docker Setup**
```bash
docker-compose up -d
```

## 🔧 Configuration

### Frontend Environment Variables (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_WS_URL=ws://localhost:5000
```

### Backend Environment Variables (.env)
```env
FLASK_APP=app
FLASK_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/codeeditor
```

## 📁 Project Structure

```
code-editor/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   └── utils/
│   └── public/
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── models/
│   │   └── services/
│   └── tests/
└── docker/
```

## 🚀 Running the Application

### Development Mode
1. Start the frontend:
```bash
cd frontend
npm run dev
```

2. Start the backend:
```bash
cd backend
flask run
```

### Production Mode
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## 🧪 Testing

### Frontend Tests
```bash
cd frontend
npm test
```

### Backend Tests
```bash
cd backend
pytest
```

## 📚 API Documentation

API documentation is available at `/api/docs` when running the backend server.

## 🤝 Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 📝 Development Guidelines

- Follow the established code style and conventions
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Follow the pull request template

## 🔐 Security

Please report security vulnerabilities to none

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- [Greatest Engineer On The Planet](https://github.com/andres-ventura) - Project Lead
- Additional contributors welcome!

## 🙏 Acknowledgments

- [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- [Flask](https://flask.palletsprojects.com/)
- [Next.js](https://nextjs.org/)

## 📞 Support

For support, email none or open an issue in the GitHub repository.