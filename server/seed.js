const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('./models/Category');
const User = require('./models/User');

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for seeding...');

    // Clear existing
    // await Category.deleteMany();
    // await User.deleteMany();

    // 1. Create Default Categories
    const categories = [
      { name: 'Shirt', description: 'Formal and casual shirts', imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=400' },
      { name: 'Pant', description: 'Trousers and chinos', imageUrl: 'https://images.unsplash.com/photo-1624371414361-e6e9021b3531?auto=format&fit=crop&q=80&w=400' },
      { name: 'T-shirt', description: 'Comfortable cotton tees', imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=400' },
      { name: 'Trousers', description: 'Formal and slim-fit trousers', imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=400' }
    ];

    for (const cat of categories) {
      await Category.findOneAndUpdate({ name: cat.name }, { ...cat, isOnline: true }, { upsert: true });
    }
    console.log('Categories seeded.');

    // 2. Create Default Admin
    const adminExists = await User.findOne({ email: 'admin@bharath.com' });
    if (!adminExists) {
      await User.create({
        name: 'Bharath Admin',
        email: 'admin@bharath.com',
        password: 'adminpassword123',
        role: 'admin'
      });
      console.log('Admin user created: admin@bharath.com / adminpassword123');
    } else {
      console.log('Admin user already exists.');
    }

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
