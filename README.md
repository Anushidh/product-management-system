# Product Management System

A comprehensive Product Management System built with Node.js, Express, MySQL, and EJS. This application provides complete CRUD operations for managing products with user authentication, reporting capabilities, and RESTful API endpoints.

## Features

### Core Functionality
- **User Authentication**: Secure login and registration system with password hashing
- **Product Management**: Full CRUD (Create, Read, Update, Delete) operations
- **REST API**: Complete RESTful API for all product operations
- **Reporting Dashboard**: Statistics and analytics for inventory management
- **Responsive Design**: Clean, modern UI that works on all devices

### Technical Features
- Server-side rendering with EJS templates
- Session-based authentication
- MySQL database with connection pooling
- RESTful API architecture
- Input validation and error handling
- Clean, well-commented code

## Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **View Engine**: EJS (Embedded JavaScript)
- **Authentication**: bcryptjs, express-session
- **Styling**: Custom CSS with modern design

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MySQL** (v5.7 or higher) - [Download here](https://dev.mysql.com/downloads/)
- **npm** (comes with Node.js)

## Installation & Setup

### Step 1: Clone or Download the Project

Extract the project files to your desired directory.

### Step 2: Install Dependencies

Open a terminal in the project directory and run:

```bash
npm install
```

This will install all required dependencies:
- express
- mysql2
- ejs
- express-session
- bcryptjs
- dotenv

### Step 3: Configure Database

1. **Start MySQL Server**
   - Make sure your MySQL server is running

2. **Import the Database**
   
   Open MySQL command line or MySQL Workbench and run:
   
   ```bash
   mysql -u root -p < database.sql
   ```
   
   Or manually:
   - Open MySQL Workbench or command line
   - Create database: `CREATE DATABASE product_management;`
   - Select database: `USE product_management;`
   - Copy and paste the contents of `database.sql` and execute

3. **Configure Environment Variables**
   
   Edit the `.env` file with your MySQL credentials: I have included `.env` file for your convenience.
   
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=product_management
   DB_PORT=3306
   
   PORT=3000
   SESSION_SECRET=your_secret_key_here
   ```

### Step 4: Run the Application

Start the server:

```bash
node app.js or npm start
```

You should see:

```
==================================================
Product Management System
==================================================
✓ Server running on http://localhost:3000
✓ Database connected successfully
✓ Environment: development
==================================================

Available Routes:
  Login:      http://localhost:3000/login
  Register:   http://localhost:3000/register
  Dashboard:  http://localhost:3000/dashboard
  Reports:    http://localhost:3000/reports
  API Docs:   http://localhost:3000/api/products
==================================================
```

### Step 5: Access the Application

Open your browser and navigate to:
- **Application**: http://localhost:3000
- **Login Page**: http://localhost:3000/login
- **Register Page**: http://localhost:3000/register

## Default Credentials

Use these credentials to login (or register a new account):

**Demo Account:**
- Email: `demo@example.com`
- Password: `password123`

## Application Structure

```
product-management-system/
│
├── app.js                      # Main application file
├── package.json                # Project dependencies
├── .env                        # Environment variables
├── database.sql                # MySQL database export
│
├── config/
│   └── database.js            # Database configuration
│
├── middleware/
│   └── auth.js                # Authentication middleware
│
├── models/
│   ├── User.js                # User model
│   └── Product.js             # Product model
│
├── routes/
│   ├── auth.js                # Authentication routes
│   ├── products.js            # Product page routes
│   └── api.js                 # REST API routes
│
├── views/
│   ├── login.ejs              # Login page
│   ├── register.ejs           # Registration page
│   ├── dashboard.ejs          # Product listing page
│   ├── product-form.ejs       # Add/Edit product form
│   └── reports.ejs            # Reports page
│
└── public/
    └── css/
        └── style.css          # Main stylesheet
```

## Available Routes

### Web Pages
- `GET /` - Home page (redirects to login or dashboard)
- `GET /login` - Login page
- `POST /login` - Process login
- `GET /register` - Registration page
- `POST /register` - Process registration
- `GET /logout` - Logout user
- `GET /dashboard` - Product listing (protected)
- `GET /products/add` - Add product form (protected)
- `GET /products/edit/:id` - Edit product form (protected)
- `GET /reports` - Reports page (protected)

### REST API Endpoints

All API endpoints require authentication.

#### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

#### Reports
- `GET /api/reports/summary` - Get summary statistics

### API Response Format

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error message"
}
```

## API Usage Examples

### Get All Products
```bash
curl http://localhost:3000/api/products
```

### Create Product
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Product",
    "description": "Product description",
    "price": 99.99,
    "quantity": 10,
    "category": "Electronics"
  }'
```

### Update Product
```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Product",
    "description": "Product description",
    "price": 149.99,
    "quantity": 15,
    "category": "Electronics"
  }'
```

### Delete Product
```bash
curl -X DELETE http://localhost:3000/api/products/1
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Products Table
```sql
CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  quantity INT DEFAULT 0,
  category VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Features Explanation

### 1. User Authentication
- Secure password hashing using bcryptjs
- Session-based authentication with express-session
- Protected routes requiring login
- Registration with validation

### 2. Product Management
- Add new products with name, description, price, quantity, and category
- Edit existing products
- Delete products with confirmation
- View all products in a clean table layout

### 3. REST API
- Complete CRUD operations via REST endpoints
- JSON request/response format
- Input validation
- Error handling

### 4. Reporting Section
- Total product count
- Total inventory value
- Category-wise breakdown
- Low stock alerts (products with ≤10 units)
- Summary statistics

## Development

### Running in Development Mode

For auto-restart on file changes, install nodemon:

```bash
npm install -g nodemon
```

Then run:

```bash
npm run dev
```

### Code Quality
- Clean, well-structured code
- Comprehensive comments
- Separation of concerns (MVC pattern)
- Error handling throughout
- Input validation

## Troubleshooting

### Database Connection Issues
- Verify MySQL is running
- Check `.env` file credentials
- Ensure database `product_management` exists
- Check MySQL port (default: 3306)

### Port Already in Use
If port 3000 is in use, change the `PORT` in `.env` file:
```env
PORT=3001
```

### Session Issues
If login doesn't persist, check:
- `SESSION_SECRET` in `.env` file
- Cookie settings in `app.js`

## Security Notes

- Passwords are hashed using bcryptjs (10 salt rounds)
- Session secret should be changed in production
- Environment variables used for sensitive data
- SQL injection protection via parameterized queries
- Input validation on all forms

## Future Enhancements

Potential improvements:
- Image upload for products
- Product search and filtering
- Export reports to PDF/Excel
- Multi-user roles (admin, manager, viewer)
- Product categories management
- Stock movement history

## Support

For issues or questions:
1. Check the troubleshooting section
2. Verify all prerequisites are installed
3. Ensure database is properly configured
4. Check console logs for error messages

## License

This project is created for educational and evaluation purposes.

## Author

Created as a Node.js Developer Coding Assignment

---

**Version**: 1.0.0  
**Last Updated**: January 2025
