-- Inspaura Image Data SQL Script
-- Uses your uploaded images from /public/images/ folder

-- Clear existing data (optional - uncomment if you want to reset)
DELETE FROM image_tags;
DELETE FROM collection_images;
DELETE FROM images;

-- Insert images using your actual uploaded files
INSERT INTO images (id, url, thumbnail_url, title, description, width, height, dominant_color, relevance_score, saved_count, created_at, updated_at) VALUES
-- Image 1: IMG_2759.jpg
('550e8400-e29b-41d4-a716-446655440001',
 '/images/IMG_2759.jpg',
 '/images/IMG_2759.jpg',
 'study inspo',
 'uni inspo',
 1200, 1600, '#F5E6E3', 0.95, 234, NOW(), NOW()),

-- Image 2: IMG_2760.jpg
('550e8400-e29b-41d4-a716-446655440002',
 '/images/IMG_2760.jpg',
 '/images/IMG_2760.jpg',
 'casual chic',
 'outfit',
 1200, 1600, '#E8C4BC', 0.92, 189, NOW(), NOW()),

-- Image 3: IMG_2762.jpg
('550e8400-e29b-41d4-a716-446655440003',
 '/images/IMG_2762.jpg',
 '/images/IMG_2762.jpg',
 'off-duty',
 'thinspo',
 1200, 1600, '#C9ADA7', 0.88, 456, NOW(), NOW()),

-- Image 4: IMG_2764.jpg
('550e8400-e29b-41d4-a716-446655440004',
 '/images/IMG_2764.jpg',
 '/images/IMG_2764.jpg',
 'pearl makeup',
 'Stunning visual inspiration',
 1200, 1600, '#D8C2BD', 0.90, 312, NOW(), NOW()),

-- Image 5: IMG_2765.jpg
('550e8400-e29b-41d4-a716-446655440005',
 '/images/IMG_2765.jpg',
 '/images/IMG_2765.jpg',
 'backstage',
 'angel inspo',
 1200, 1600, '#EED5D2', 0.87, 278, NOW(), NOW()),

-- Image 6: IMG_2766.jpg
('550e8400-e29b-41d4-a716-446655440006',
 '/images/IMG_2766.jpg',
 '/images/IMG_2766.jpg',
 'NYC',
 'upper east side',
 1200, 1600, '#F2D7D5', 0.85, 201, NOW(), NOW()),

-- Image 7: IMG_2767.jpg
('550e8400-e29b-41d4-a716-446655440007',
 '/images/IMG_2767.jpg',
 '/images/IMG_2767.jpg',
 'runway',
 'frosty makeup',
 1200, 1600, '#F5E6E3', 0.93, 389, NOW(), NOW()),

-- Image 8: IMG_2768.jpg
('550e8400-e29b-41d4-a716-446655440008',
 '/images/IMG_2768.jpg',
 '/images/IMG_2768.jpg',
 'dua',
 'mascara',
 1200, 1600, '#E8C4BC', 0.89, 267, NOW(), NOW()),

-- Image 9: IMG_2769.jpg
('550e8400-e29b-41d4-a716-446655440009',
 '/images/IMG_2769.jpg',
 '/images/IMG_2769.jpg',
 'thinspo',
 'bodycheck',
 1200, 1600, '#C9ADA7', 0.91, 345, NOW(), NOW());

-- Insert tags for images
-- Customize these tags based on your actual image content
INSERT INTO image_tags (image_id, tag) VALUES
-- Image 1 tags
('550e8400-e29b-41d4-a716-446655440001', 'study'),
('550e8400-e29b-41d4-a716-446655440001', 'uni'),
('550e8400-e29b-41d4-a716-446655440001', 'fashion school'),

-- Image 2 tags
('550e8400-e29b-41d4-a716-446655440002', 'casual outfit'),
('550e8400-e29b-41d4-a716-446655440002', 'regular wellness walk'),

-- Image 3 tags
('550e8400-e29b-41d4-a716-446655440003', 'matcha'),
('550e8400-e29b-41d4-a716-446655440003', 'messy coffee run'),

-- Image 4 tags
('550e8400-e29b-41d4-a716-446655440004', 'aesthetic'),
('550e8400-e29b-41d4-a716-446655440004', 'design'),

-- Image 5 tags
('550e8400-e29b-41d4-a716-446655440005', 'upper east side'),
('550e8400-e29b-41d4-a716-446655440005', 'manhattan'),

-- Image 6 tags
('550e8400-e29b-41d4-a716-446655440006', 'upper east side'),
('550e8400-e29b-41d4-a716-446655440006', 'lifestyle'),

-- Image 7 tags
('550e8400-e29b-41d4-a716-446655440007', 'frosty'),
('550e8400-e29b-41d4-a716-446655440007', 'serena vander woodsen'),

-- Image 8 tags
('550e8400-e29b-41d4-a716-446655440008', 'serena vander woodsen'),
('550e8400-e29b-41d4-a716-446655440008', 'art'),

-- Image 9 tags
('550e8400-e29b-41d4-a716-446655440009', 'aesthetic'),
('550e8400-e29b-41d4-a716-446655440009', 'lifestyle');

-- Verify the data was inserted
SELECT COUNT(*) as total_images FROM images;
SELECT COUNT(*) as total_tags FROM image_tags;

-- To view your data:
-- SELECT * FROM images;
-- SELECT * FROM image_tags;
