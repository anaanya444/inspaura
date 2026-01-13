# Inspaura Setup Guide

Your images have been configured! Follow these steps to see them in your app.

## Current Setup

- ✅ 9 images uploaded to `/public/images/`
- ✅ SQL script created at `/backend/src/main/resources/import.sql`
- ✅ Frontend configured to use real backend API
- ✅ Spring Boot configured to auto-run SQL on startup

## Step-by-Step Instructions

### 1. Start MySQL Database

```bash
# Start MySQL service
brew services start mysql

# Verify it's running
brew services list | grep mysql
```

### 2. Start Backend Server

```bash
# Navigate to backend directory
cd backend

# Run the Spring Boot application
./mvnw spring-boot:run
```

**What happens:**
- Creates `inspaura` database automatically
- Creates tables (inspo_image, image_tags, etc.)
- Runs `import.sql` to insert your 9 images
- Backend API starts on `http://localhost:8080`

You should see logs like:
```
Hibernate: create table inspo_image...
Hibernate: insert into inspo_image...
Started InspauraApplication in X.XXX seconds
```

### 3. Start Frontend

```bash
# In a new terminal, from project root
npm run dev
```

Frontend starts on `http://localhost:5173`

### 4. View Your Images

Open your browser to `http://localhost:5173`

You should see your 9 Instagram images displayed in the masonry grid!

## Troubleshooting

### Images not showing?

1. **Check backend is running:**
   ```bash
   curl http://localhost:8080/api/images
   ```
   Should return JSON with your images.

2. **Check browser console** (F12) for API errors

3. **Verify images are in correct folder:**
   ```bash
   ls -la public/images/
   ```
   Should show IMG_2759.jpg through IMG_2769.jpg

### Database issues?

```bash
# Connect to MySQL
mysql -u root

# Check database exists
SHOW DATABASES;

# Use the database
USE inspaura;

# Check images
SELECT COUNT(*) FROM inspo_image;
SELECT title, url FROM inspo_image;
```

## Adding More Images

1. **Add image files** to `/public/images/`
2. **Edit** `/backend/src/main/resources/import.sql`
3. **Add new INSERT statements** following the existing pattern
4. **Restart backend** to reload data

## Image URLs

Your images are served at:
- Full size: `http://localhost:5173/images/IMG_2759.jpg`
- Same for thumbnails (currently using same image)

## API Endpoints

- `GET /api/images` - Get all images (paginated)
- `POST /api/images/search` - Search images
- `GET /api/images/{id}` - Get specific image
- `POST /api/images/{id}/save` - Save/bookmark image
- `DELETE /api/images/{id}/save` - Unsave image

## Next Steps

- Customize image titles and descriptions in import.sql
- Update tags to match your actual image content
- Create thumbnail versions for better performance
- Add more images following the same pattern

Enjoy your Inspaura app! 🎨
