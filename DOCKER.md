# Docker Development Setup

This project includes Docker configuration for development with hot-reload support.

## Prerequisites

- Docker
- Docker Compose

## Quick Start

### Using Docker Compose (Recommended)

Start the development server:

```bash
docker-compose up
```

This will:
- Build the Docker image
- Start the development server on http://localhost:4321
- Mount your source files for hot-reload
- Automatically reload when you make changes

To run in detached mode:

```bash
docker-compose up -d
```

To stop the server:

```bash
docker-compose down
```

### Using Docker directly

Build the image:

```bash
docker build -f Dockerfile.dev -t niloy-portfolio-dev .
```

Run the container:

```bash
docker run -p 4321:4321 \
  -v $(pwd)/src:/app/src \
  -v $(pwd)/public:/app/public \
  -v $(pwd)/astro.config.mjs:/app/astro.config.mjs \
  -v $(pwd)/tailwind.config.mjs:/app/tailwind.config.mjs \
  -v $(pwd)/tsconfig.json:/app/tsconfig.json \
  niloy-portfolio-dev
```

## Hot Reload

The development setup includes hot-reload support. Any changes you make to files in:
- `src/` directory
- `public/` directory
- `astro.config.mjs`
- `tailwind.config.mjs`
- `tsconfig.json`

Will automatically trigger a rebuild and refresh in your browser.

## Accessing the Application

Once running, access the application at:
- **Local:** http://localhost:4321

## Troubleshooting

### Port Already in Use

If port 4321 is already in use, you can change it in `docker-compose.yml`:

```yaml
ports:
  - "3000:4321"  # Use port 3000 on your host instead
```

### Changes Not Reflecting

If changes aren't reflecting:
1. Ensure volumes are mounted correctly
2. Check Docker logs: `docker-compose logs -f`
3. Try rebuilding: `docker-compose up --build`

### Node Modules Issues

If you encounter node_modules issues, rebuild the image:

```bash
docker-compose down
docker-compose build --no-cache
docker-compose up
```
