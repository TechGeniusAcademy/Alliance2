import { Pool, Client } from 'pg';
import bcrypt from 'bcryptjs';
import { config } from '../config';

// SQL for creating tables
const createTablesSQL = `
-- Users table (base for all user types)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  uuid UUID DEFAULT gen_random_uuid() UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'client', 'master', 'secret_shopper')),
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT true,
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Masters profile (extended info for masters)
CREATE TABLE IF NOT EXISTS master_profiles (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  company_name VARCHAR(255),
  city VARCHAR(100),
  address TEXT,
  experience VARCHAR(50),
  about TEXT,
  rating DECIMAL(3,2) DEFAULT 0,
  reviews_count INTEGER DEFAULT 0,
  completed_orders INTEGER DEFAULT 0,
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id)
);

-- Master specializations
CREATE TABLE IF NOT EXISTS master_specializations (
  id SERIAL PRIMARY KEY,
  master_id INTEGER REFERENCES master_profiles(id) ON DELETE CASCADE,
  specialization VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Categories
CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(100) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  icon VARCHAR(50),
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders
CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  uuid UUID DEFAULT gen_random_uuid() UNIQUE NOT NULL,
  client_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  master_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  budget_min DECIMAL(12,2),
  budget_max DECIMAL(12,2),
  deadline DATE,
  city VARCHAR(100),
  address TEXT,
  status VARCHAR(30) DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'review', 'completed', 'cancelled', 'disputed')),
  is_urgent BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Order responses (masters responding to orders)
CREATE TABLE IF NOT EXISTS order_responses (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  master_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  price DECIMAL(12,2),
  message TEXT,
  estimated_days INTEGER,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Portfolio projects
CREATE TABLE IF NOT EXISTS portfolio_projects (
  id SERIAL PRIMARY KEY,
  uuid UUID DEFAULT gen_random_uuid() UNIQUE NOT NULL,
  master_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  budget DECIMAL(12,2),
  duration_days INTEGER,
  year INTEGER,
  city VARCHAR(100),
  is_featured BOOLEAN DEFAULT false,
  views_count INTEGER DEFAULT 0,
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Portfolio images
CREATE TABLE IF NOT EXISTS portfolio_images (
  id SERIAL PRIMARY KEY,
  project_id INTEGER REFERENCES portfolio_projects(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  is_primary BOOLEAN DEFAULT false,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Reviews
CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE SET NULL,
  master_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  client_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Messages
CREATE TABLE IF NOT EXISTS messages (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  sender_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  receiver_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Transactions
CREATE TABLE IF NOT EXISTS transactions (
  id SERIAL PRIMARY KEY,
  uuid UUID DEFAULT gen_random_uuid() UNIQUE NOT NULL,
  order_id INTEGER REFERENCES orders(id) ON DELETE SET NULL,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  type VARCHAR(30) NOT NULL CHECK (type IN ('deposit', 'withdrawal', 'payment', 'commission', 'refund')),
  amount DECIMAL(12,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'cancelled')),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Secret buyer reports
CREATE TABLE IF NOT EXISTS secret_buyer_reports (
  id SERIAL PRIMARY KEY,
  secret_buyer_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  master_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  order_id INTEGER REFERENCES orders(id) ON DELETE SET NULL,
  communication_rating INTEGER CHECK (communication_rating >= 1 AND communication_rating <= 5),
  quality_rating INTEGER CHECK (quality_rating >= 1 AND quality_rating <= 5),
  timing_rating INTEGER CHECK (timing_rating >= 1 AND timing_rating <= 5),
  overall_rating INTEGER CHECK (overall_rating >= 1 AND overall_rating <= 5),
  report_text TEXT,
  recommendations TEXT,
  is_anonymous BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Secret shopper profiles
CREATE TABLE IF NOT EXISTS secret_shopper_profiles (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  assigned_regions TEXT[],
  specialization VARCHAR(100),
  is_active BOOLEAN DEFAULT true,
  rating DECIMAL(3,2) DEFAULT 0,
  completed_checks INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id)
);

-- Secret checks (tasks for secret shoppers)
CREATE TABLE IF NOT EXISTS secret_checks (
  id SERIAL PRIMARY KEY,
  shopper_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  master_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  task_description TEXT NOT NULL,
  check_criteria TEXT,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'cancelled')),
  reward DECIMAL(12,2),
  deadline DATE,
  report TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  communication_score INTEGER CHECK (communication_score >= 1 AND communication_score <= 5),
  quality_score INTEGER CHECK (quality_score >= 1 AND quality_score <= 5),
  timeliness_score INTEGER CHECK (timeliness_score >= 1 AND timeliness_score <= 5),
  photos JSONB,
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Notifications
CREATE TABLE IF NOT EXISTS notifications (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL,
  title VARCHAR(255),
  message TEXT,
  link TEXT,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_client ON orders(client_id);
CREATE INDEX IF NOT EXISTS idx_orders_master ON orders(master_id);
CREATE INDEX IF NOT EXISTS idx_portfolio_master ON portfolio_projects(master_id);
CREATE INDEX IF NOT EXISTS idx_reviews_master ON reviews(master_id);
CREATE INDEX IF NOT EXISTS idx_messages_order ON messages(order_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id);
`;

// Function to create database if not exists
async function createDatabaseIfNotExists() {
  const client = new Client({
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    database: 'postgres', // Connect to default database first
  });

  try {
    await client.connect();
    
    // Check if database exists
    const result = await client.query(
      `SELECT 1 FROM pg_database WHERE datname = $1`,
      [config.db.database]
    );

    if (result.rows.length === 0) {
      // Database doesn't exist, create it
      await client.query(`CREATE DATABASE ${config.db.database}`);
      console.log(`✅ Database "${config.db.database}" created successfully`);
    } else {
      console.log(`📦 Database "${config.db.database}" already exists`);
    }
  } catch (error) {
    console.error('❌ Error creating database:', error);
    throw error;
  } finally {
    await client.end();
  }
}

// Function to drop all tables (for clean reinstall)
async function dropTables() {
  const pool = new Pool({
    host: config.db.host,
    port: config.db.port,
    database: config.db.database,
    user: config.db.user,
    password: config.db.password,
  });

  try {
    await pool.query(dropTablesSQL);
    console.log('🗑️ All tables dropped successfully');
  } catch (error) {
    console.error('❌ Error dropping tables:', error);
    // Don't throw - tables might not exist
  } finally {
    await pool.end();
  }
}

// Function to create tables
async function createTables() {
  const pool = new Pool({
    host: config.db.host,
    port: config.db.port,
    database: config.db.database,
    user: config.db.user,
    password: config.db.password,
  });

  try {
    await pool.query(createTablesSQL);
    console.log('✅ All tables created successfully');
  } catch (error) {
    console.error('❌ Error creating tables:', error);
    throw error;
  } finally {
    await pool.end();
  }
}

// Function to create default admin user
async function createDefaultAdmin() {
  const pool = new Pool({
    host: config.db.host,
    port: config.db.port,
    database: config.db.database,
    user: config.db.user,
    password: config.db.password,
  });

  try {
    // Check if admin exists
    const result = await pool.query(
      `SELECT id FROM users WHERE email = $1`,
      [config.admin.email]
    );

    if (result.rows.length === 0) {
      // Hash password
      const passwordHash = await bcrypt.hash(config.admin.password, 12);
      
      // Create admin user
      await pool.query(
        `INSERT INTO users (email, password_hash, role, first_name, last_name, is_active, is_verified)
         VALUES ($1, $2, 'admin', 'Admin', 'Alliance', true, true)`,
        [config.admin.email, passwordHash]
      );
      
      console.log(`✅ Default admin created: ${config.admin.email}`);
    } else {
      console.log(`👤 Admin user already exists: ${config.admin.email}`);
    }
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
    throw error;
  } finally {
    await pool.end();
  }
}

// Function to seed categories
async function seedCategories() {
  const pool = new Pool({
    host: config.db.host,
    port: config.db.port,
    database: config.db.database,
    user: config.db.user,
    password: config.db.password,
  });

  const categories = [
    { slug: 'kitchens', name: 'Кухни на заказ', icon: 'kitchen', order_index: 1 },
    { slug: 'wardrobes', name: 'Шкафы-купе', icon: 'wardrobe', order_index: 2 },
    { slug: 'bedroom', name: 'Мебель для спальни', icon: 'bed', order_index: 3 },
    { slug: 'living-room', name: 'Мебель для гостиной', icon: 'sofa', order_index: 4 },
    { slug: 'office', name: 'Офисная мебель', icon: 'desk', order_index: 5 },
    { slug: 'children', name: 'Детская мебель', icon: 'child', order_index: 6 },
    { slug: 'bathroom', name: 'Мебель для ванной', icon: 'bathroom', order_index: 7 },
    { slug: 'restoration', name: 'Реставрация мебели', icon: 'tools', order_index: 8 },
    { slug: 'carpentry', name: 'Столярные работы', icon: 'hammer', order_index: 9 },
    { slug: 'upholstery', name: 'Мягкая мебель', icon: 'couch', order_index: 10 },
  ];

  try {
    for (const category of categories) {
      await pool.query(
        `INSERT INTO categories (slug, name, icon, order_index)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (slug) DO NOTHING`,
        [category.slug, category.name, category.icon, category.order_index]
      );
    }
    console.log('✅ Categories seeded successfully');
  } catch (error) {
    console.error('❌ Error seeding categories:', error);
    throw error;
  } finally {
    await pool.end();
  }
}

// Main initialization function
async function initDatabase() {
  console.log('🚀 Starting database initialization...\n');
  
  try {
    await createDatabaseIfNotExists();
    await dropTables(); // Drop existing tables for clean reinstall
    await createTables();
    await createDefaultAdmin();
    await seedCategories();
    
    console.log('\n✅ Database initialization completed successfully!');
    console.log(`\n📧 Admin credentials:`);
    console.log(`   Email: ${config.admin.email}`);
    console.log(`   Password: ${config.admin.password}`);
  } catch (error) {
    console.error('\n❌ Database initialization failed:', error);
    process.exit(1);
  }
}

// Run if called directly
initDatabase();
