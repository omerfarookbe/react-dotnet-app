# FullStack Product App

A modern full-stack product management application built with React, Vite, Chakra UI, and ASP.NET Core. Easily add, view, edit, and delete products with a sleek UI and robust backend.

## Features

- Add, view, edit, and delete products
- Responsive and modern UI with Chakra UI
- Fast frontend powered by React and Vite
- Secure and scalable backend using ASP.NET Core and Entity Framework
- RESTful API for product management

## Tech Stack

- **Frontend:** React, Vite, Chakra UI, Axios, TypeScript
- **Backend:** ASP.NET Core, Entity Framework Core, SQL Server
- **Other:** .NET 8, REST API

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- .NET 8 SDK
- SQL Server (local or cloud)
- Yarn or npm

### Setup

#### 1. Clone the repository

```sh
git clone https://github.com/your-username/fullstack-product-app.git
cd fullstack-product-app
```

#### 2. Backend Setup

```sh
cd api
dotnet restore
dotnet ef database update
dotnet run
```

- Update `appsettings.json` with your SQL Server connection string if needed.

#### 3. Frontend Setup

```sh
cd client
npm install
npm run dev
```

- The frontend will run on [http://localhost:5173](http://localhost:5173) by default.

## API Endpoints

| Method | Endpoint            | Description       |
| ------ | ------------------- | ----------------- |
| GET    | `/api/product`      | Get all products  |
| GET    | `/api/product/{id}` | Get product by ID |
| POST   | `/api/product`      | Add a new product |
| PUT    | `/api/product/{id}` | Update a product  |
| DELETE | `/api/product/{id}` | Delete a product  |

## Folder Structure

```
FullStack/
├── api/         # ASP.NET Core backend
├── client/      # React frontend
├── .gitignore
├── FullStack.sln
```

## Environment Variables

- Frontend: `client/.env` (for custom API URLs, etc.)
- Backend: `api/appsettings.json` (for DB connection strings)

## Screenshots

_Add screenshots of your app here!_

## Contributing

Contributions are welcome! Please open issues or submit pull requests for improvements and bug fixes.

## License

This project is licensed under the MIT License.
