# E-commerce API - POST /users integration test

Run locally (needs PostgreSQL):

    docker run -d --name pg -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=testdb -p 5432:5432 postgres:15
    npm install
    npm test
