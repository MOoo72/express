
# Express Assignment

Simple CRUD API built with Node.js and Express.

The project stores and manages users in a JSON file using the Node.js `fs` module.

## Features

- Add a new user
- Update a user by ID
- Delete a user by ID
- Get all users
- Get a user by ID
- Get a user by name
- Filter users by minimum age

## Technologies

- Node.js
- Express.js
- File System (`fs`)
- Postman

## Run the Project

```bash
npm install
npm start
```

The server runs on:

```text
http://localhost:3000
```

## API Endpoints

```text
POST   /user
PATCH  /user/:id
DELETE /user/:id
GET    /user
GET    /user/:id
GET    /user/getByName
GET    /user/filter
```

Node.js Internals answers are available in `NODE_INTERNALS.md`.

The Postman collection is available in `users-api.postman_collection.json`.
