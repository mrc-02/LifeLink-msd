# LifeLink - Healthcare Management System

LifeLink is a modern, comprehensive healthcare management system designed to streamline medical practice operations, enhance patient care, and improve administrative efficiency.

## Features

### User Roles
- 🏥 Admin Dashboard
- 👨‍⚕️ Doctor Portal
- 🧑‍⚕️ Patient Portal
- 👩‍💼 Staff Interface

### Core Functionalities
- 🔐 Secure Authentication & Authorization
- 📅 Appointment Management
- 📋 Patient Records Management
- 💊 E-Prescriptions
- 💳 Billing & Invoicing
- 📊 Analytics & Reports
- 📱 Responsive Design

## Tech Stack

### Frontend
- React.js
- Material-UI
- Redux Toolkit
- React Router
- Chart.js
- Formik & Yup

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Nodemailer

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/your-username/lifelink.git
cd lifelink
```

2. Install dependencies
```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

3. Environment Setup
```bash
# In server directory, create .env file with:
MONGODB_URI=mongodb://localhost:27017/lifelink
JWT_SECRET=your_jwt_secret
PORT=5000

# In client directory, create .env file with:
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the application
```bash
# Start server (from server directory)
npm run dev

# Start client (from client directory)
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

### Default Admin Credentials
```
Email: admin@lifelink.com
Password: admin123
```

## API Documentation

### Authentication
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/forgot-password
- POST /api/auth/reset-password

### Users
- GET /api/users
- GET /api/users/:id
- PUT /api/users/:id
- DELETE /api/users/:id

### Patients
- GET /api/patients
- POST /api/patients
- GET /api/patients/:id
- PUT /api/patients/:id
- DELETE /api/patients/:id

### Doctors
- GET /api/doctors
- POST /api/doctors
- GET /api/doctors/:id
- PUT /api/doctors/:id
- DELETE /api/doctors/:id

### Appointments
- GET /api/appointments
- POST /api/appointments
- GET /api/appointments/:id
- PUT /api/appointments/:id
- DELETE /api/appointments/:id

### Prescriptions
- GET /api/prescriptions
- POST /api/prescriptions
- GET /api/prescriptions/:id
- PUT /api/prescriptions/:id

### Invoices
- GET /api/invoices
- POST /api/invoices
- GET /api/invoices/:id
- PUT /api/invoices/:id

## Deployment

### Server Deployment
1. Set up a MongoDB instance (MongoDB Atlas recommended for production)
2. Configure environment variables
3. Deploy to your preferred hosting service (e.g., Heroku, DigitalOcean)

### Client Deployment
1. Build the React application
```bash
cd client
npm run build
```
2. Deploy the build folder to a static hosting service (e.g., Netlify, Vercel)

## Security Features
- Password hashing with bcrypt
- JWT token-based authentication
- Input sanitization
- CORS protection
- Rate limiting
- XSS protection
- HTTP-only cookies

## Contributing
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support
For support, email support@lifelink.com or join our Slack channel.