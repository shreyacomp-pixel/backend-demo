# Tasks backend

    docker compose up -d      # MongoDB :27017, mongo-express :8081 (admin / admin)
    cp .env.example .env
    npm ci
    npm run dev               # http://localhost:5000/api/health

## CI/CD stages
    npm ci
    npm run lint
    npm test                  # no database needed
    docker build --build-arg APP_VERSION=1.0.0 -t tasks-backend .

Run the image next to the compose database:

    docker run -p 5000:5000 --add-host=host.docker.internal:host-gateway \
      -e MONGO_URI="mongodb://root:example@host.docker.internal:27017/tasks?authSource=admin" tasks-backend

Passwords here are for local demo only. Use pipeline secrets when deploying.
