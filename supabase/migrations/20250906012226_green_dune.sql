/*
  # Create products table with image upload support

  1. New Tables
    - `products`
      - `id` (uuid, primary key)
      - `title` (text, product name)
      - `price` (numeric, product price)
      - `units` (integer, available units/stock)
      - `sizes` (text array, available sizes)
      - `colours` (text array, available colors)
      - `image` (text, image URL from Supabase storage)
      - `description` (text, product description)
      - `category` (text, product category)
      - `rating` (numeric, product rating)
      - `review_count` (integer, number of reviews)
      - `is_featured` (boolean, featured product flag)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Storage
    - Create storage bucket for product images
    - Set up RLS policies for image access

  3. Security
    - Enable RLS on products table
    - Add policies for public read access
    - Add policies for authenticated admin write access
*/

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  price numeric NOT NULL CHECK (price >= 0),
  units integer NOT NULL DEFAULT 0 CHECK (units >= 0),
  sizes text[] DEFAULT '{}',
  colours text[] DEFAULT '{}',
  image text,
  description text DEFAULT '',
  category text DEFAULT 'general',
  rating numeric DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  review_count integer DEFAULT 0 CHECK (review_count >= 0),
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Create policies for products table
CREATE POLICY "Products are viewable by everyone"
  ON products
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert products"
  ON products
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update products"
  ON products
  FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can delete products"
  ON products
  FOR DELETE
  TO authenticated
  USING (true);

-- Create storage bucket for product images
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage policies
CREATE POLICY "Product images are publicly accessible"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'product-images');

CREATE POLICY "Authenticated users can upload product images"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'product-images');

CREATE POLICY "Authenticated users can update product images"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (bucket_id = 'product-images');

CREATE POLICY "Authenticated users can delete product images"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'product-images');

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert existing products data
INSERT INTO products (title, price, units, sizes, colours, image, description, category, rating, review_count, is_featured)
VALUES 
  (
    'Block Luxury Heels',
    25000,
    10,
    ARRAY['One Size'],
    ARRAY['Default'],
    '/34b1660e-6a72-4151-bcbd-5983501664f0.jpg',
    'Elegant block heels designed for all-day comfort without compromising on style.',
    'heels',
    4.8,
    156,
    true
  ),
  (
    'Luxury Zara heels',
    22000,
    8,
    ARRAY['One Size'],
    ARRAY['Default'],
    '/4b03f957-76db-413e-b0b7-2022e8ec72d6.jpg',
    'Sophisticated luxury heels with premium craftsmanship and elegant design for special occasions.',
    'heels',
    4.9,
    89,
    false
  ),
  (
    'Luxury slippers heels',
    18000,
    12,
    ARRAY['One Size'],
    ARRAY['Default'],
    '/7fb566dc-3483-4760-b3c3-a8586fafba5a.jpg',
    'Comfortable luxury slipper heels that combine elegance with all-day wearability.',
    'heels',
    4.7,
    73,
    false
  ),
  (
    'Sabrina sneakers',
    35000,
    6,
    ARRAY['One Size'],
    ARRAY['Default'],
    '/bac97d87-4832-404f-9131-2622cf0751e0.jpg',
    'Stylish and comfortable sneakers perfect for everyday wear with premium materials and modern design.',
    'sneakers',
    4.6,
    92,
    true
  ),
  (
    'Dodgers sneakers',
    25000,
    15,
    ARRAY['One Size'],
    ARRAY['Default'],
    '/db59882d-a5d3-440c-b1eb-1fa93c1a27cd.jpg',
    'Premium Dodgers sneakers with superior comfort and athletic performance for everyday wear.',
    'sneakers',
    4.7,
    68,
    true
  ),
  (
    'Luxury Sandals',
    18000,
    20,
    ARRAY['One Size'],
    ARRAY['Default'],
    '/f3e8c823-7d7a-4188-9a44-888a8c787c45.jpg',
    'Elegant luxury sandals crafted with premium materials for comfort and sophisticated style.',
    'sandals',
    4.6,
    45,
    false
  ),
  (
    'Fancy Tote bag',
    18000,
    5,
    ARRAY['One Size'],
    ARRAY['Default'],
    '/2b5e23d8-c044-4840-811f-93f3c2694a85.jpg',
    'Stylish and spacious tote bag perfect for everyday use with premium materials and elegant design.',
    'bags',
    4.5,
    34,
    false
  ),
  (
    'Luxury Fancy Tote bag',
    18000,
    7,
    ARRAY['One Size'],
    ARRAY['Default'],
    '/ae1cec39-dd0a-4620-a50f-abb80f6334ba.jpg',
    'Premium luxury tote bag crafted with the finest materials for sophisticated style and durability.',
    'bags',
    4.8,
    67,
    true
  )
ON CONFLICT (id) DO NOTHING;