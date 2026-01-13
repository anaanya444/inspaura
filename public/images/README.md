# Images Directory

This folder contains all the images displayed in the Inspaura application.

## How to Add Images

1. **Download images from Instagram** (or any source) that you want to display
2. **Place full-size images** in this folder (`/public/images/`)
   - Name them descriptively: `image-001.jpg`, `minimal-aesthetic.jpg`, etc.
3. **Create thumbnails** (optional but recommended for performance):
   - Create smaller versions (400px wide recommended)
   - Place in `/public/images/thumbnails/`
   - Use same filename: `thumbnail-image-001.jpg`

## Image Organization

```
/public/images/
├── image-001.jpg          (full size)
├── image-002.jpg
├── image-003.jpg
└── thumbnails/
    ├── image-001.jpg      (thumbnail)
    ├── image-002.jpg
    └── image-003.jpg
```

## Accessing Images

Images in the `/public` folder are served at the root URL:
- Full image: `http://localhost:5173/images/image-001.jpg`
- Thumbnail: `http://localhost:5173/images/thumbnails/image-001.jpg`

## Creating Thumbnails

You can create thumbnails using:

### Online Tools
- [ResizeImage.net](https://resizeimage.net)
- [TinyPNG](https://tinypng.com) (also compresses)

### Command Line (ImageMagick)
```bash
# Install ImageMagick first: brew install imagemagick
magick image-001.jpg -resize 400x thumbnails/image-001.jpg
```

### Batch Convert (macOS/Linux)
```bash
cd /path/to/inspaura/public/images
for img in *.jpg; do
  magick "$img" -resize 400x "thumbnails/$img"
done
```

## Next Steps

After adding images here:
1. Update the SQL script with your actual image filenames
2. Run the SQL script to populate the database
3. Start your backend server
4. Images will be served from this folder
