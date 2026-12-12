# GrihaMate Backend

Spring Boot backend for the GrihaMate room rental platform in Nepal.

## Features

- **User Authentication**: JWT-based authentication for Seekers, Landlords and Admins
- **Email Verification**: Automatic email verification on registration with resend capability
- **Role-Based Access Control**:
  - **Any Signed-In User**: Can view available properties (any role, after login — `PropertyController` guards viewing with `isAuthenticated()`, not a seeker role)
  - **Landlords**: Can create and manage property listings (only after login and verification)
- **Property Management**: CRUD operations for property listings
- **Verification System**: Document verification for both Seekers (Citizenship) and Landlords (KYC + Property)
- **Image/Document Upload**: Cloudinary integration for property images and verification documents
- **Payment Integration**: eSewa payment gateway for rental payments

## Technology Stack

- Java 17
- Spring Boot 3.2.0
- Spring Security with JWT
- MySQL Database
- Maven

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+
- MySQL database created (or use `createDatabaseIfNotExist=true` in config)

## Setup Instructions

1. **Clone and navigate to the backend directory:**
   ```bash
   cd griha-mate-backend
   ```

2. **Configure Database and Services:**
   - Update `src/main/resources/application.properties` with your credentials:
     ```properties
     # Database
     spring.datasource.username=your_username
     spring.datasource.password=your_password
     
     # JWT (the committed value is a redacted placeholder; set a real secret locally)
     jwt.secret=<your-jwt-secret>
     
     # Email (Gmail SMTP)
     spring.mail.username=your-email@gmail.com
     spring.mail.password=your-app-password
     
     # Cloudinary (for image/document uploads)
     cloudinary.cloud.name=your-cloud-name
     cloudinary.api.key=your-api-key
     cloudinary.api.secret=your-api-secret
     
     # eSewa Payment (use test credentials for development)
     esewa.product.code=EPAYTEST
     esewa.secret=8gBm/:&EnhH.1/q
     ```
   
   **Note:** For Gmail, you need to generate an App Password (not your regular password). Go to Google Account > Security > 2-Step Verification > App Passwords.

3. **Build the project:**
   ```bash
   mvn clean install
   ```

4. **Run the application:**
   ```bash
   mvn spring-boot:run
   ```

   Or run the main class: `com.grihamate.GrihaMateApplication`

5. **The server will start on:** `http://localhost:8081`

## API Endpoints

The endpoints below are the most-used ones (auth, properties, images, payments, contact, feedback, notifications) — a selected subset of the full surface. The backend exposes 67 endpoint mappings across 12 controllers (25 GET, 25 POST, 11 PUT, 6 DELETE), counted from the controller sources; 25 of them are documented here, see the structure table in the repo-root README for the full breakdown.

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "userType": "SEEKER" | "LANDLORD",
  "fullName": "John Doe",
  "email": "john@example.com",
  "phoneNumber": "+9779812345678",
  "password": "password123",
  // Seeker specific:
  "citizenshipNumber": "1234567890",
  "citizenshipFrontUrl": "https://...",
  "citizenshipBackUrl": "https://...",
  // Landlord specific:
  "kycDocumentType": "CITIZENSHIP",
  "kycDocumentUrl": "https://...",
  "propertyAddress": "Kathmandu, Nepal",
  "propertyDocumentUrl": "https://..."
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "token": "jwt_token_here",
  "user": { ... }
}
```

#### Get Profile
```
GET /api/auth/profile
Authorization: Bearer {token}
```

### Property Endpoints (Requires Authentication)

#### Get All Available Properties (Any Authenticated User)
```
GET /api/properties
Authorization: Bearer {token}
```

#### Get Property by ID (Any Authenticated User)
```
GET /api/properties/{id}
Authorization: Bearer {token}
```

#### Get Properties by City (Any Authenticated User)
```
GET /api/properties/city/{city}
Authorization: Bearer {token}
```

#### Create Property (Landlord Only)
```
POST /api/properties/create
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Cozy Room in Kathmandu",
  "description": "Beautiful room with all amenities",
  "address": "Thamel, Kathmandu",
  "city": "Kathmandu",
  "district": "Kathmandu",
  "province": "Bagmati",
  "price": 15000,
  "bedrooms": 1,
  "bathrooms": 1,
  "area": 200.0,
  "propertyType": "ROOM",
  "imageUrls": ["https://..."],
  "virtualTourUrl": "https://..."
}
```

#### Get My Properties (Landlord Only)
```
GET /api/properties/my-properties
Authorization: Bearer {token}
```

### Image Upload Endpoints

#### Upload Image (Public)
```
POST /api/images/upload
Content-Type: multipart/form-data
file: [image file]
```

#### Upload Document (Public - for registration)
```
POST /api/images/upload-document
Content-Type: multipart/form-data
file: [document file]
```

#### Upload Citizenship Document (Public - for registration)
```
POST /api/images/upload-citizenship
Content-Type: multipart/form-data
file: [document file]
type: "front" | "back"
```

#### Upload KYC Document (Public - for registration)
```
POST /api/images/upload-kyc
Content-Type: multipart/form-data
file: [document file]
```

#### Upload Property Document (Public - for registration)
```
POST /api/images/upload-property-document
Content-Type: multipart/form-data
file: [document file]
```

### Payment Endpoints

#### Initiate eSewa Payment
```
POST /api/payment/esewa
Authorization: Bearer {token}
Content-Type: application/json

{
  "total_amount": 15000,
  "amount": 15000
}

Response:
{
  "amount": "15000.00",
  "tax_amount": "0",
  "total_amount": "15000.00",
  "transaction_uuid": "...",
  "product_code": "EPAYTEST",
  "signature": "...",
  "action": "https://rc-epay.esewa.com.np/api/epay/main/v2/form",
  ...
}
```

#### Verify Payment
```
POST /api/payment/verify
data: [base64 encoded payment data]
signature: [payment signature]
```

#### Payment Success Callback
```
GET /api/payment/success
```

#### Payment Failure Callback
```
GET /api/payment/failure
```

#### Stripe Card Payments (test mode only)

`POST /api/payment/stripe/initiate` and `POST /api/payment/stripe/process`
in `PaymentController` are simulated: no external gateway is called, the
initiate step fabricates a test transaction id and the process step validates
the card locally (test cards only). The flow reads `SPRITE_API_KEY` /
`SPRITE_API_SECRET` from the environment but never sends them anywhere; when
unset they default to `test_api_key` / `test_api_secret`. Note the spelling:
the code reads `SPRITE_API_KEY`, not `STRIPE_API_KEY` — do not "fix" the env
var name, or the lookup silently falls back to the test defaults.

### Contact Endpoints (Requires Authentication)

#### Contact a Landlord (Seeker Only — both parties must be verified)
```
POST /api/contact/landlord/{propertyId}
Authorization: Bearer {token}
Content-Type: application/json

{
  "message": "I am interested in your property",
  "phone": "+9779812345678"
}
```
`message` defaults to an expression of interest in the property title and
`phone` defaults to the seeker's own number when omitted. The landlord is
emailed the message and the seeker gets a confirmation email; the response
returns the landlord's email and phone. Rejected with 400 when the seeker or
the landlord is not verified.

### Feedback Endpoints

#### Submit Feedback (Seeker Only)
```
POST /api/feedbacks/submit
Authorization: Bearer {token}
Content-Type: application/json

{
  "comment": "Great platform!",
  "rating": 5
}
```

#### List All Feedback (Admin Only)
```
GET /api/feedbacks
Authorization: Bearer {token}
```

#### Check Whether the Seeker Already Submitted Feedback (Seeker Only)
```
GET /api/feedbacks/check
Authorization: Bearer {token}

Response:
{
  "hasSubmitted": true
}
```

#### Delete Feedback (Admin Only)
```
DELETE /api/feedbacks/{id}
Authorization: Bearer {token}
```
Returns 400 with the error message when the id does not exist.

### Notification Endpoints (Requires Authentication)

#### Send an Email
```
POST /api/notifications/email
Authorization: Bearer {token}
Content-Type: application/json

{
  "to": "user@example.com",
  "subject": "Your listing was verified",
  "body": "<p>...</p>"
}
```
Sends an HTML email via `EmailService`. Returns 400 when `to`, `subject` or
`body` is missing.

## Security Configuration

- **Public Endpoints**: `/api/auth/**` (registration and login) and the five image-upload endpoints (`/api/images/upload`, `/api/images/upload-document`, `/api/images/upload-citizenship`, `/api/images/upload-kyc`, `/api/images/upload-property-document`) — the rest of `/api/images/**` requires authentication
- **Any Authenticated User**: viewing properties (`GET /api/properties`, `/api/properties/{id}`, `/api/properties/city/{city}`) — `PropertyController` guards these with `isAuthenticated()`, not a seeker role
- **Seeker Only**: room requests and feedback submission (`/api/property-requests`, `/api/property-requests/my-requests`, `/api/feedbacks/submit`, `/api/feedbacks/check`)
- **Landlord Only**: `/api/properties/create`, `/api/properties/my-properties` (create/manage properties), plus the landlord side of property requests (`/api/property-requests/landlord-requests`, `/api/property-requests/*/status`)
- **Any Authenticated User**: payments and landlord contact (`/api/payment/**`, `/api/contact/**`), on top of the property viewing above
- **Admin Only**: `/api/admin/**` (admin operations) and feedback listing/deletion (`GET /api/feedbacks`, `DELETE /api/feedbacks/{id}`)
- **Catch-all**: every other request requires authentication (`anyRequest().authenticated()` in `SecurityConfig`) — that is what covers e.g. `GET /api/properties/city/{city}`, which has no matcher of its own. Note `/api/auth/profile` is listed as authenticated but sits after the `/api/auth/**` permitAll matcher, so the filter chain lets it through and the controller's own check is what guards it

## Database Schema

### Users Table
- id, fullName, email, password, phoneNumber, profileImageUrl, role (SEEKER/LANDLORD/ADMIN)
- active (boolean, default true), emailVerified (boolean, default false)
- Seeker fields: citizenshipNumber, citizenshipFrontUrl, citizenshipBackUrl
- Landlord fields: kycDocumentType (CITIZENSHIP/PASSPORT/DRIVING_LICENSE), kycDocumentUrl
- verificationStatus (PENDING/VERIFIED/REJECTED, default PENDING)
- subscriptionStatus (FREE/PREMIUM, default FREE), subscriptionExpiry
- createdAt, updatedAt

### Properties Table
- id, title, description, address, city, district, province
- latitude, longitude (for location-based search)
- price, bedrooms, bathrooms, area (square feet), propertyType (ROOM/FLAT/APARTMENT/HOUSE)
- imageUrls (list), virtualTourUrl (360° tour), features (list)
- status (AVAILABLE/RENTED/UNAVAILABLE, default AVAILABLE)
- verified (boolean, default false)
- landlord_id (foreign key)
- createdAt, updatedAt, rentedDate

### Property Verifications Table
- id, landlord_id, propertyAddress, propertyDocumentUrl
- status (PENDING/VERIFIED/REJECTED, default PENDING)
- createdAt, updatedAt

## Notes

- All property listings require admin verification before being visible to seekers
- Landlords must be verified before they can create properties
- Seekers must have verified email to login
- JWT tokens expire after 24 hours (configurable in `application.properties`)

## CORS Configuration

The backend is configured to accept requests from `http://localhost:3000` (frontend). Update `cors.allowed-origins` in `application.properties` for production.

