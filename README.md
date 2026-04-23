# Lost & Found MERN Application

A web-based Lost & Found Item Management System built with MERN stack (MongoDB, Express, React, Node.js).

## Features

- **User Authentication**: Register and Login with JWT
- **Item Management**: Add, view, edit, delete items
- **Search**: Search items by name or category
- **Status Tracking**: Lost/Found items
- **Contact Info**: Display contact information for item reporters

## Tech Stack

- **Frontend**: React, Axios, Bootstrap, React Router
- **Backend**: Express.js, Node.js
- **Database**: MongoDB
- **Authentication**: JWT, bcrypt

## Project Structure

```
├── client/               # React frontend
│   ├── src/
│   │   ├── pages/       # Register, Login, Dashboard
│   │   ├── components/  # ItemForm
│   │   └── App.js
│   └── package.json
├── server/              # Node.js backend
│   ├── models/          # User, Item schemas
│   ├── routes/          # Auth, Items APIs
│   ├── middleware/      # Auth middleware
│   ├── server.js
│   └── .env
└── package.json
```

## Installation & Running Locally

```bash
# Install dependencies
npm install

# Create .env file in server/ directory
cd server
echo "MONGO_URI=your_mongodb_uri" > .env
echo "JWT_SECRET=your_secret_key" >> .env
cd ..

# Run both server and client
npm run dev

# Or run separately
npm run server    # Terminal 1
npm run client    # Terminal 2
```

Access the app at `http://localhost:3000`

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Items
- `POST /api/items` - Add new item (requires auth)
- `GET /api/items` - Get all items
- `GET /api/items/search?name=xyz&category=xyz` - Search items
- `GET /api/items/:id` - Get item by ID
- `PUT /api/items/:id` - Update item (requires auth, owner only)
- `DELETE /api/items/:id` - Delete item (requires auth, owner only)

## Deployment on Render

### Backend Deployment

1. Go to [Render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect GitHub repository (harshit97212/LostFound)
4. Configuration:
   - **Name**: lostfound-backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `cd server && npm start` or `cd server && node server.js`
5. Add Environment Variables:
   - `MONGO_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Your secret key
6. Click "Create Web Service"

### Frontend Deployment

1. Go to [Render.com](https://render.com) → "New +" → "Static Site"
2. Connect GitHub repository
3. Configuration:
   - **Name**: lostfound-frontend
   - **Build Command**: `cd client && npm run build`
   - **Publish Directory**: `client/build`
4. Click "Create Static Site"

### Alternative Frontend Deployment (Netlify/Vercel)

Deploy frontend on [Netlify](https://netlify.com) or [Vercel](https://vercel.com) for better performance.

## Environment Variables

Create `.env` file in `server/` directory:

```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/LostFound
JWT_SECRET=your_secret_key_here
PORT=5000
```

## Testing with Postman/Thunder Client

1. **Register**: POST http://localhost:5000/api/auth/register
   ```json
   {
     "name": "John Doe",
     "email": "john@example.com",
     "password": "password123"
   }
   ```

2. **Login**: POST http://localhost:5000/api/auth/login
   ```json
   {
     "email": "john@example.com",
     "password": "password123"
   }
   ```

3. **Add Item**: POST http://localhost:5000/api/items
   - Header: `Authorization: Bearer <token_from_login>`
   ```json
   {
     "name": "Backpack",
     "description": "Red backpack with laptop",
     "category": "Bag",
     "status": "lost",
     "location": "Library",
     "contact": "9876543210"
   }
   ```

## GitHub Repository

[https://github.com/harshit97212/LostFound](https://github.com/harshit97212/LostFound)

## Author

Harshit
