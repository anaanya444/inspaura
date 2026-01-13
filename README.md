# Inspaura

A Pinterest-inspired AI-driven visual inspiration platform with a beautiful nude pinkish aesthetic. Built with React, TypeScript, and Spring Boot.

## Features

- Pinterest-style masonry grid layout
- Infinite scroll with smooth animations
- Advanced caching for high performance
- AI-assisted tagging and relevance scoring
- Personalized search and exploration
- Collections management
- Responsive cross-platform design
- Beautiful nude/blush color palette

## Tech Stack

### Frontend
- React 18 + TypeScript
- Vite for blazing-fast builds
- Framer Motion for smooth animations
- Axios for API calls
- Custom hooks for infinite scroll and caching

### Backend
- Spring Boot 3.2
- PostgreSQL database
- JPA/Hibernate for ORM
- Caffeine cache for performance
- RESTful API architecture

### DevOps
- Docker & Docker Compose
- Nginx for frontend serving
- Multi-stage builds for optimization

## Getting Started

### Prerequisites
- Node.js 18+
- Java 17+
- Maven 3.9+
- Docker & Docker Compose (for containerized deployment)

### Local Development

#### Frontend
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The frontend will be available at `http://localhost:3000`

#### Backend
```bash
# Navigate to backend directory
cd backend

# Run with Maven
mvn spring-boot:run

# Or build and run JAR
mvn clean package
java -jar target/inspaura-backend-0.0.1-SNAPSHOT.jar
```

The backend API will be available at `http://localhost:8080/api`

### Docker Deployment

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

The application will be available at:
- Frontend: `http://localhost`
- Backend API: `http://localhost:8080/api`
- PostgreSQL: `localhost:5432`

## Project Structure

```
inspaura/
├── src/                          # Frontend source
│   ├── components/              # React components
│   │   ├── Header.tsx
│   │   ├── SearchBar.tsx
│   │   ├── MasonryGrid.tsx
│   │   └── ImageCard.tsx
│   ├── hooks/                   # Custom React hooks
│   │   ├── useInfiniteScroll.ts
│   │   └── useImageCache.ts
│   ├── services/                # API services
│   │   └── api.ts
│   ├── styles/                  # Styling
│   │   ├── theme.ts
│   │   └── GlobalStyles.tsx
│   ├── types/                   # TypeScript types
│   │   └── index.ts
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles
├── backend/                      # Spring Boot backend
│   └── src/main/java/com/inspaura/
│       ├── config/              # Configuration
│       ├── controller/          # REST controllers
│       ├── dto/                 # Data transfer objects
│       ├── model/               # Entity models
│       ├── repository/          # JPA repositories
│       └── service/             # Business logic
├── Dockerfile.frontend          # Frontend Docker build
├── Dockerfile.backend           # Backend Docker build
├── docker-compose.yml           # Docker orchestration
├── nginx.conf                   # Nginx configuration
└── README.md
```

## API Endpoints

### Images
- `GET /api/images` - Get all images (paginated)
- `POST /api/images/search` - Search images
- `GET /api/images/{id}` - Get image by ID
- `POST /api/images` - Create new image
- `POST /api/images/{id}/save` - Save image
- `DELETE /api/images/{id}/save` - Unsave image
- `GET /api/images/top` - Get top images
- `DELETE /api/images/{id}` - Delete image

### Collections
- `GET /api/collections` - Get all collections
- `GET /api/collections/{id}` - Get collection by ID
- `POST /api/collections` - Create collection
- `POST /api/collections/{collectionId}/images/{imageId}` - Add image to collection
- `DELETE /api/collections/{collectionId}/images/{imageId}` - Remove image from collection
- `DELETE /api/collections/{id}` - Delete collection

## Color Palette

The app uses a beautiful nude/blush color scheme:

- Primary: `#E8C4BC` (Nude Pink)
- Primary Light: `#F5E6E3` (Light Blush)
- Primary Dark: `#D4A89F` (Deep Nude)
- Background: `#FFF8F5` (Cream)
- Taupe: `#C9ADA7`
- Rose: `#F2D7D5`
- Mauve: `#D8C2BD`

## Performance Features

- Client-side caching with 5-minute TTL
- Image lazy loading
- Infinite scroll optimization
- Server-side caching with Caffeine
- Optimized database queries
- Responsive image loading

## Contributing

Feel free to submit issues and pull requests!

## License

MIT License
