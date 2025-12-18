# KISMAT CLOSET - Setup & Configuration Guide

## Quick Start Guide

### Step 1: Environment Variables Setup

Create a `.env.local` file in the root directory with the following variables:

```env
# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/kismatcloset?retryWrites=true&w=majority

# NextAuth Configuration
NEXTAUTH_SECRET=<generate-with: openssl rand -base64 32>
NEXTAUTH_URL=http://localhost:3000

# Google OAuth Configuration
AUTH_GOOGLE_ID=<from Google Cloud Console>
AUTH_GOOGLE_SECRET=<from Google Cloud Console>

# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxx
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx

# Cloudinary Configuration (Optional)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### Step 2: MongoDB Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new account or log in
3. Create a new cluster
4. Create a database user with strong password
5. Whitelist your IP address
6. Copy the connection string and update `MONGODB_URI` in `.env.local`

### Step 3: Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable Google+ API
4. Go to Credentials
5. Create OAuth 2.0 Client ID (Web application)
6. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (development)
   - `https://yourdomain.com/api/auth/callback/google` (production)
7. Copy Client ID and Secret

### Step 4: Stripe Setup

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Copy your test keys (Publishable and Secret)
3. Set up a webhook:
   - Go to Developers → Webhooks
   - Create endpoint for `https://yourdomain.com/api/checkout/webhook`
   - Select events: `checkout.session.completed`, `charge.refunded`
   - Copy the Webhook Signing Secret

### Step 5: Generate NextAuth Secret

Run this command to generate a secure secret:
```bash
openssl rand -base64 32
```

Or use this online tool: https://generate-secret.vercel.app/32

### Step 6: Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

## Testing the Application

### 1. Test Google Login
- Click "Login" in the navbar
- Sign in with your Google account
- Verify user is created in MongoDB

### 2. Test Products
- Go to Shop page
- Try filters (category, price, search)
- Click on a product to view details

### 3. Test Cart
- Add products to cart
- Update quantities
- Remove items
- Cart data persists in localStorage

### 4. Test Checkout (Test Mode)
- Add items to cart
- Proceed to checkout
- Use test card: `4242 4242 4242 4242`
- Any future expiry date
- Any 3-digit CVC
- Complete payment
- Check order in `/orders` page

### 5. Test Admin Dashboard
- Create an admin user manually in MongoDB:
```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```
- Go to `/admin` page
- Add/Edit/Delete products
- View and update orders

## Stripe Webhook Testing (Local)

To test webhooks locally, use Stripe CLI:

```bash
# Install Stripe CLI
# Download from: https://stripe.com/docs/stripe-cli

# Login
stripe login

# Forward events to local endpoint
stripe listen --forward-to localhost:3000/api/checkout/webhook

# Get signing secret and add to .env.local
STRIPE_WEBHOOK_SECRET=whsec_xxxxx
```

## Database Collections

After first login, MongoDB will have:

- **Users**: Stores user info, role, and Google ID
- **Products**: Stores all product information
- **Orders**: Stores all orders with items and payment status

## Build for Production

```bash
npm run build
npm run start
```

## Deployment Checklist

- [ ] All environment variables set in hosting platform
- [ ] MongoDB network access includes production server IP
- [ ] Google OAuth redirect URIs updated
- [ ] Stripe webhook endpoint configured
- [ ] Environment set to production (NODE_ENV=production)
- [ ] Error logging configured
- [ ] SSL certificate installed (HTTPS)
- [ ] Database backups configured

## Troubleshooting

### Issue: "Cannot POST /api/auth/signin"
- Check `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` are set
- Verify NextAuth callback configuration

### Issue: "MongoServerSelectionError"
- Check `MONGODB_URI` is correct
- Verify IP whitelist in MongoDB Atlas
- Ensure database credentials are correct

### Issue: "stripe.js not loading"
- Check `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` is set
- Verify no typos in key

### Issue: Webhook not receiving events
- Verify webhook URL in Stripe dashboard
- Check `STRIPE_WEBHOOK_SECRET` matches
- Ensure endpoint is publicly accessible

## API Documentation

All API routes are located in `/app/api/`

### Authentication
- All user-specific endpoints require valid session
- Admin endpoints check for `role === 'admin'`

### CORS
- All API endpoints accept requests from same origin
- No CORS headers configured (frontend on same domain)

## Security Notes

- Environment variables are never exposed to client
- Sensitive keys prefixed with `NEXT_PUBLIC_` are accessible to browser
- Google credentials are server-side only
- Stripe webhook signature verification prevents unauthorized requests
- MongoDB queries use proper escaping via Mongoose
- Session tokens are secure and httpOnly

## Performance Optimization

- Images optimized via Next.js Image component
- Code splitting automatic with Next.js
- Database queries indexed on common fields
- Stripe checkout optimized for conversion
- Cart stored locally to reduce API calls

## Next Steps

1. [ ] Customize branding (colors, logo)
2. [ ] Add more product categories
3. [ ] Implement email notifications
4. [ ] Add product reviews and ratings
5. [ ] Set up analytics
6. [ ] Create mobile app version
7. [ ] Implement inventory management
8. [ ] Add discount codes

---

For more help, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Mongoose Docs](https://mongoosejs.com)
- [Stripe API Docs](https://stripe.com/docs/api)
- [NextAuth.js Docs](https://next-auth.js.org)
