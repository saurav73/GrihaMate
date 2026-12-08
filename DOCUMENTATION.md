# GrihaMate - Complete Documentation

## Overview
GrihaMate is a modern room rental platform in Nepal that connects verified landlords with seekers. The platform includes user verification, property listings, payment integration, and an admin panel for managing verifications.

## Features

### 1. User Registration & Authentication
- **Profile Image Upload**: Both seekers and landlords can upload profile photos during registration
- **Seeker Registration**: Requires citizenship verification (front and back)
- **Landlord Registration**: Requires KYC documents and property verification
- **Email Verification**: Users receive verification emails upon registration
- **JWT Authentication**: Secure token-based authentication

### 2. User Roles
- **SEEKER**: Can browse and rent properties, contact landlords, make payments
- **LANDLORD**: Can list properties, manage listings, view applications
- **ADMIN**: Can verify users, manage properties, view all data

### 3. Property Management
- **Property Listings**: Landlords can create detailed property listings
- **Image Upload**: Multiple images per property via Cloudinary
- **Virtual Tours**: Support for 360° virtual tours
- **Location-Based Search**: Properties can be filtered by location (city, district, province)
- **Verification**: Only verified landlords can list properties

### 4. Payment Integration
- **eSewa Payment**: Integrated eSewa payment gateway for rent payments
- **Card Payment**: Simulated Stripe test-mode flow for card payments (no real gateway call — `POST /api/payment/stripe/initiate` fabricates a test transaction and the frontend Stripe form collects test card details)
- **Payment Flow**: Users can pay directly from property detail pages

### 5. Contact System
- **Contact Landlord**: Seekers can contact landlords through the platform
- **Email Notifications**: Automatic email notifications for contacts

### 6. Admin Panel
- **User Verification**: Admins can verify/reject seeker and landlord accounts
- **Property Management**: Admins can view and manage all properties
- **Dashboard**: Overview of all users, properties, and verifications

## Technical Stack

### Frontend
- **Framework**: React 19 + Vite 7 (migrated from Next.js — see `REACT_MIGRATION_SUMMARY.md`)
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI, shadcn/ui
- **State Management**: React Hooks
- **Notifications**: react-toastify
- **API Client**: Axios with interceptors

### Backend
- **Framework**: Spring Boot (Java 17)
- **Database**: MySQL
- **ORM**: JPA/Hibernate
- **Security**: Spring Security with JWT
- **File Storage**: Cloudinary
- **Email**: Gmail SMTP
- **Payment**: eSewa, Stripe (simulated test mode)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/verify-email?token={token}` - Verify email
- `POST /api/auth/resend-verification` - Resend verification email
- `POST /api/auth/send-otp` - Send email OTP for verification
- `POST /api/auth/verify-otp` - Verify OTP
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/validate-reset-token` - Validate password reset token
- `POST /api/auth/reset-password` - Reset password with validated token

### Properties
- `GET /api/properties` - Get all properties (requires auth)
- `GET /api/properties/{id}` - Get property by ID
- `GET /api/properties/city/{city}` - Get properties by city
- `GET /api/properties/search` - Search properties by filters
- `GET /api/properties/my-properties` - Get landlord's properties
- `POST /api/properties/create` - Create new property (landlord only, verified)
- `PUT /api/properties/{id}` - Update property
- `PUT /api/properties/{id}/status` - Update property status (landlord only)
- `DELETE /api/properties/{id}` - Delete property

### Images
- `POST /api/images/upload` - Upload profile/image
- `POST /api/images/upload-document` - Upload document (public, for registration)
- `POST /api/images/upload-citizenship` - Upload citizenship document
- `POST /api/images/upload-kyc` - Upload KYC document
- `POST /api/images/upload-property-document` - Upload property document

### Payments
- `POST /api/payment/esewa` - Initiate eSewa payment
- `POST /api/payment/verify` - Verify eSewa payment
- `GET /api/payment/success` - eSewa success redirect target (acknowledges a completed payment)
- `GET /api/payment/failure` - eSewa failure redirect target
- `POST /api/payment/stripe/initiate` - Initiate Stripe card payment (test mode)
- `POST /api/payment/stripe/process` - Process Stripe card payment (test mode)

### Admin
- `GET /api/admin/stats` - Dashboard stats (admin only)
- `GET /api/admin/property-requests` - Get all property requests (admin only)
- `GET /api/admin/users` - Get all users (admin only)
- `GET /api/admin/users/{id}` - Get user by ID (admin only)
- `GET /api/admin/users/premium` - Get premium users (admin only)
- `GET /api/admin/users/{id}/properties` - Get a landlord's properties (admin only)
- `PUT /api/admin/users/{id}/verify` - Verify user (admin only)
- `PUT /api/admin/users/{id}/reject` - Reject user (admin only)
- `PUT /api/admin/users/{id}/reset-verification` - Reset a user's verification status (admin only)
- `PUT /api/admin/users/downgrade-subscription` - Downgrade a subscription by email (admin only)
- `PUT /api/admin/users/{id}/downgrade-subscription` - Downgrade a user's subscription (admin only)
- `GET /api/admin/properties` - Get all properties (admin only)
- `PUT /api/admin/properties/{id}/verify` - Verify property (admin only)
- `PUT /api/admin/properties/{id}/reject` - Reject property (admin only)

### Contact
- `POST /api/contact/landlord/{propertyId}` - Contact a landlord about a property (seeker only, both parties must be verified)

### Feedback
- `POST /api/feedbacks/submit` - Submit feedback (seeker only)
- `GET /api/feedbacks` - List all feedback (admin only)
- `GET /api/feedbacks/check` - Check whether the seeker already submitted feedback (seeker only)
- `DELETE /api/feedbacks/{id}` - Delete feedback (admin only)

### Notifications
- `POST /api/notifications/email` - Send an email (requires auth)

### Availability Subscriptions
- `POST /api/availability-subscriptions/subscribe` - Subscribe to availability alerts for a property (seeker only)
- `GET /api/availability-subscriptions/my-subscriptions` - List the seeker's subscriptions (seeker only)
- `DELETE /api/availability-subscriptions/{id}` - Unsubscribe (seeker only)

### Property Requests
- `POST /api/property-requests` - Create a booking request for a property (seeker only)
- `GET /api/property-requests/my-requests` - List the seeker's requests (seeker only)
- `GET /api/property-requests/check?propertyId={id}` - Check the seeker's request for one property (seeker only)
- `GET /api/property-requests/landlord-requests` - List requests received by the landlord (landlord only)
- `PUT /api/property-requests/{id}/status` - Accept or reject a request (landlord only)
- `DELETE /api/property-requests/{id}` - Delete a request
- `DELETE /api/property-requests/rejected` - Delete all of the user's rejected requests

### Room Requests
- `POST /api/room-requests` - Create a room request (seeker only)
- `GET /api/room-requests/my-requests` - List the seeker's room requests (seeker only)
- `GET /api/room-requests/all` - List all room requests (admin only)
- `GET /api/room-requests/city/{city}` - List room requests by city (admin or landlord)
- `PUT /api/room-requests/{id}` - Update a room request (seeker only)
- `DELETE /api/room-requests/{id}` - Delete a room request (seeker only)

### Subscriptions
- `POST /api/subscription/upgrade` - Upgrade to premium (landlord only)

## Setup Instructions

### Backend Setup
1. Navigate to `griha-mate-backend`
2. Update `application.properties` with your credentials:
   - MySQL database credentials
   - Gmail SMTP credentials (App Password)
   - Cloudinary credentials
   - eSewa credentials
   - (Card payments need no gateway credentials: the Stripe flow is simulated in test mode)
3. Run: `mvn spring-boot:run`
4. Server starts on `http://localhost:8081`

### Frontend Setup
1. Navigate to `griha-mate-react`
2. Install dependencies: `npm install`
3. Run: `npm run dev`
4. App starts on `http://localhost:3000`

## Verification Flow

### Seeker Verification
1. User registers with citizenship documents
2. Documents uploaded to Cloudinary
3. Admin reviews documents
4. Admin verifies/rejects account
5. Only verified seekers can contact landlords and make payments

### Landlord Verification
1. User registers with KYC and property documents
2. Documents uploaded to Cloudinary
3. Admin reviews documents
4. Admin verifies/rejects account
5. Only verified landlords can list properties

## Payment Integration

### eSewa Integration
1. User clicks "Pay with eSewa"
2. Frontend calls `POST /api/payment/esewa`
3. Backend generates eSewa payment URL
4. User redirected to eSewa
5. After payment, eSewa redirects to callback URL
6. Backend verifies payment via `POST /api/payment/verify`

### Stripe Card Payment (simulated test mode)
1. User clicks "Pay with Card"
2. There are two card forms, depending on where the user pays — there is no `/payment/stripe` route in `App.tsx` for either one. On a property detail page, "Pay with Card" opens an inline "Card Payment" dialog built into `src/pages/property/PropertyDetail.tsx` (with a separate "Pay with eSewa" button beside it); in the landlord/seeker dashboards, the card form is the "card" tab inside the `PaymentModal` dialog (`src/components/payment/PaymentModal.tsx`), alongside the eSewa tab
3. User enters card details (test mode)
4. No external gateway is called: `POST /api/payment/stripe/initiate` fabricates a test transaction id and `POST /api/payment/stripe/process` validates the card locally (accepts test cards starting with 4, 5 or 3)
5. Confirmation sent to user

## Security Features
- JWT token-based authentication
- Role-based access control (RBAC)
- Email verification required
- Account verification required for critical actions
- Encrypted password storage (BCrypt)
- CORS protection
- Input validation

## Environment Variables

### Backend (`application.properties`)
```properties
# Server
server.port=8081
app.base.url=http://localhost:8081
app.frontend.url=http://localhost:3000

# CORS (frontend origin)
cors.allowed-origins=http://localhost:3000

# Uploads (Cloudinary file size limits)
spring.servlet.multipart.max-file-size=100MB
spring.servlet.multipart.max-request-size=100MB

# Database
spring.datasource.url=jdbc:mysql://localhost:3306/grihamate?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=your_password

# JWT
jwt.secret=your-secret-key
jwt.expiration=86400000

# Email
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your-email@gmail.com
spring.mail.password=your-app-password

# Cloudinary
cloudinary.cloud.name=your-cloud-name
cloudinary.api.key=your-api-key
cloudinary.api.secret=your-api-secret
cloudinary.url=<your-cloudinary-url>

# eSewa
esewa.product.code=EPAYTEST
esewa.secret=your-secret

# Card payments (simulated Stripe test mode)
# No gateway credentials are configured here: the Stripe flow is
# simulated in PaymentController. SPRITE_API_KEY / SPRITE_API_SECRET
# environment variables are read there but are not sent to any API.
```

### Frontend (`.env.local`)
```env
VITE_API_URL=http://localhost:8081/api

# Gemini API keys for the AI search features. Keys _1 to _3 are tried
# in order as fallbacks; VITE_GEMINI_API_KEY is the legacy single-key
# fallback. Read by src/lib/config.ts; see .env.example.
VITE_GEMINI_API_KEY_1=
VITE_GEMINI_API_KEY_2=
VITE_GEMINI_API_KEY_3=
VITE_GEMINI_API_KEY=
```

## Testing with TestSprite

### Setup TestSprite
1. Install TestSprite: `npm install -g testsprite`
2. Initialize: `testsprite init`
3. Configure test scope (codebase or diff)
4. Run tests: `testsprite test`

### Test Coverage
- User registration (seeker and landlord)
- User login
- Profile image upload
- Document uploads
- Property creation
- Payment flows
- Admin verification

## Deployment

### Backend
1. Build: `mvn clean package`
2. Run JAR: `java -jar target/griha-mate-backend-1.0.0.jar`
3. Or deploy to cloud platform (Heroku, AWS, etc.)

### Frontend
1. Build: `npm run build`
2. Serve the production build: `npm run preview`
3. Or deploy to Vercel/Netlify

## Troubleshooting

### Registration Not Working
- Check backend logs for errors
- Verify database connection
- Check Cloudinary credentials
- Ensure email service is configured

### Payment Issues
- Verify eSewa credentials (card payments are simulated in test mode, no gateway credentials)
- Check payment callback URLs
- Review payment logs

### Image Upload Fails
- Check Cloudinary credentials
- Verify file size limits
- Check CORS settings

## Support
For issues or questions, contact the development team.







