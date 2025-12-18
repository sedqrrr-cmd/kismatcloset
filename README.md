# KISMAT CLOSET - Full Stack E-Commerce Website

A modern, fully-functional e-commerce platform built with Next.js, MongoDB, Stripe, and Google Authentication.

## 🚀 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide Icons** - Beautiful icon library
- **React Hook Form** - Form management
- **Zod** - TypeScript-first schema validation

### Backend
- **Node.js & Next.js API Routes**
- **MongoDB with Mongoose** - Database & ODM
- **NextAuth.js v5** - Authentication

### Services
- **Stripe** - Payment processing
- **Google OAuth** - Social authentication
- **Cloudinary** - Image hosting (optional)

## � Security & GitHub Upload

### ✅ Safe for GitHub
This project is **completely safe** to upload to GitHub! Here's why:

- **No hardcoded secrets** - All sensitive data uses environment variables
- **Comprehensive .gitignore** - Excludes all sensitive files (.env*, logs, build files)
- **Placeholder credentials** - .env.local contains only demo/example values
- **Environment template** - .env.example provides setup guidance

### 📁 Files Included in Git
- ✅ Source code (components, pages, API routes)
- ✅ Configuration files (package.json, tailwind.config.js, etc.)
- ✅ Documentation (README.md, SETUP.md, etc.)
- ✅ Public assets (images, icons)
- ❌ Environment variables (.env.local)
- ❌ Build outputs (.next/, node_modules/)
- ❌ Logs and temporary files

### 🚀 GitHub Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/kismatcloset.git
   cd kismatcloset
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Then edit `.env.local` with your actual credentials.

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:3000
   ```
6. **Set up admin access** (optional)
   ```
   Visit: http://localhost:3000/admin-setup
   Click "Make Me Admin" to get admin access
   ```
## �📋 Features

### User Features
- 🔐 Google OAuth login
- 🛍️ Browse products with filters (category, price, search)
- 🛒 Add to cart with size/color selection
- 💳 Secure Stripe checkout
- 📦 View order history
- 👤 User profile management

### Admin Features
- 📊 Admin dashboard
- ➕ Add/Edit/Delete products
- 📈 Manage orders and update statuses
- 👥 View all users
- 🖼️ Product image management

## 🎯 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- MongoDB Atlas account
- Google OAuth credentials
- Stripe account

### Installation

1. **Clone the repository**
```bash
git clone <repo-url>
cd kismatcloset
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables** (`.env.local`)
```bash
# MongoDB
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/kismatcloset

# NextAuth
NEXTAUTH_SECRET=<generate-with-openssl-rand-base64-32>
NEXTAUTH_URL=http://localhost:3000
AUTH_GOOGLE_ID=<your-google-client-id>
AUTH_GOOGLE_SECRET=<your-google-client-secret>

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Cloudinary (optional)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

4. **Run development server**
```bash
npm run dev
```

Visit `http://localhost:3000` to see your application.

## 📁 Project Structure

```
kismatcloset/
├── app/
│   ├── api/
│   │   ├── auth/          # NextAuth routes
│   │   ├── products/      # Product CRUD
│   │   ├── orders/        # Order management
│   │   ├── checkout/      # Stripe checkout
│   │   └── users/         # User listing
│   ├── admin/             # Admin dashboard
│   ├── products/          # Product pages
│   ├── cart/              # Shopping cart
│   ├── orders/            # Order history
│   ├── login/             # Authentication
│   ├── layout.js          # Root layout
│   └── page.js            # Home page
├── components/
│   ├── common/            # Navbar, Footer
│   ├── products/          # Product components
│   └── admin/             # Admin components
├── context/               # React Context (Cart)
├── lib/
│   ├── db/                # MongoDB connection
│   ├── models/            # Mongoose schemas
│   └── utils/             # Helper functions
├── public/                # Static files
├── auth.js                # NextAuth configuration
└── package.json
```

## 🔄 API Endpoints

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/[id]` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/[id]` - Update product (admin)
- `DELETE /api/products/[id]` - Delete product (admin)

### Orders
- `GET /api/orders` - Get user orders or all orders (admin)
- `GET /api/orders/[id]` - Get order details
- `POST /api/orders` - Create order
- `PUT /api/orders/[id]` - Update order (admin)

### Checkout
- `POST /api/checkout` - Create Stripe checkout session
- `POST /api/checkout/webhook` - Stripe webhook handler

### Users
- `GET /api/users` - Get all users (admin)

## 🔐 Authentication Flow

1. User clicks "Sign in with Google"
2. Redirected to Google OAuth consent screen
3. After approval, user data is stored in MongoDB
4. JWT token is generated via NextAuth
5. User is logged in and can access protected routes

## 💳 Payment Flow

1. User adds items to cart
2. Proceeds to checkout
3. Redirected to Stripe Checkout
4. User enters payment details
5. Stripe processes payment
6. Webhook confirms payment
7. Order is created with "paid" status
8. User redirected to success page

## 📊 Database Schema

### User
```
{
  name: String,
  email: String (unique),
  image: String,
  role: 'user' | 'admin',
  googleId: String,
  createdAt: Date
}
```

### Product
```
{
  name: String,
  description: String,
  price: Number,
  category: String,
  sizes: [String],
  colors: [String],
  images: [String],
  stock: Number,
  rating: Number,
  createdAt: Date
}
```

### Order
```
{
  userId: ObjectId,
  products: [{
    productId: ObjectId,
    name: String,
    price: Number,
    quantity: Number,
    size: String,
    color: String,
    image: String
  }],
  totalAmount: Number,
  paymentStatus: 'pending' | 'paid' | 'failed',
  orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled',
  stripeSessionId: String,
  userEmail: String,
  userName: String,
  createdAt: Date
}
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] Google login/logout
- [ ] Add product to cart
- [ ] Update cart quantities
- [ ] Proceed to checkout
- [ ] Make test payment with Stripe
- [ ] Verify order creation
- [ ] Admin can view all orders
- [ ] Admin can update order status
- [ ] Product filtering works

### Stripe Test Cards
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- CVC: Any 3 digits
- Expiry: Any future date

## 🚀 Deployment

### Deploy to Vercel
```bash
npm run build
vercel deploy
```

### Set Environment Variables in Vercel
1. Go to your Vercel project settings
2. Add all `.env.local` variables to "Environment Variables"
3. Redeploy

## 📝 Future Enhancements

- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Coupon and discount codes
- [ ] Email notifications
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] Product recommendations
- [ ] Inventory tracking
- [ ] Return management
- [ ] Customer support chat

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify `MONGODB_URI` in `.env.local`
- Ensure MongoDB Atlas whitelist includes your IP
- Check database name in connection string

### Google OAuth Not Working
- Verify `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET`
- Check redirect URIs in Google Cloud Console
- Ensure `NEXTAUTH_URL` matches your domain

### Stripe Payments Failing
- Verify `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- Check webhook configuration in Stripe dashboard
- Use test cards for testing

## 📄 License

This project is open source and available under the MIT License.

## 💬 Support

For issues, questions, or feature requests, please open an issue on the repository.

---

Built with ❤️ using Next.js and Tailwind CSS
