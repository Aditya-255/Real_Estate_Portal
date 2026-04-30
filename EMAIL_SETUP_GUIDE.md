# 📧 Email System Setup & Testing Guide

## System Overview

The email system now sends **direct to property owner emails from the database**. Here's how it works:

```
Website Visitor Fills Form → Frontend Sends Data → Backend Fetches Owner Email from DB → Gmail SMTP → Owner Receives Email
```

---

## ✅ What's Been Implemented

### Backend Changes

1. **New Property Endpoint**: `GET /api/property/:id`
   - Fetches property from database
   - Includes owner details: `owner_name`, `owner_email`, `owner_phone`, `owner_avatar`
   - Returns property with all information

2. **Contact Email Endpoint**: `POST /api/contact/owner`
   - Receives message data from frontend
   - Sends formatted HTML email to **property owner's email** from database
   - Includes: property title, location, sender info, and message
   - Logging for debugging

### Frontend Changes

1. **PropertyDetailPage.jsx**
   - Fetches real property data from backend instead of mock data
   - Extracts owner information from database
   - Passes owner object to ContactOwner component
   - Falls back to mock data if API fails

2. **ContactOwner.jsx**
   - Form now collects: Name, Email, Phone (optional), Message
   - Validates all fields before sending
   - Sends to owner's real email from database
   - Shows loading/success/error states

3. **PropertyInfo.jsx & PropertySpecs.jsx**
   - Updated to use correct database field names
   - `area_size` instead of `area`
   - `property_age` instead of `age`
   - `purpose` instead of `listingType`
   - `availability` instead of `status`

---

## 🔧 Backend Configuration

### Gmail SMTP Setup (Already Configured)

Your `.env` file contains:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=aadityadodiya01@gmail.com
SMTP_PASS=cxfootftwryhekcg
SMTP_FROM=aadityadodiya01@gmail.com
EMAIL_FROM=Real Estate Portal <aadityadodiya01@gmail.com>
```

### Gmail App Password Requirements

✅ **Already Set Up** - The `SMTP_PASS` is a Google App Password, not your regular Gmail password.

If you need to regenerate it:
1. Go to [https://myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
2. Select "Mail" and "Windows"
3. Generate new 16-character app password
4. Replace `SMTP_PASS` in `.env`

---

## 🚀 Testing the System

### Step 1: Start Backend Server

```bash
cd e:\Real_Estate_Portal\backend
node server.js
```

Expected output:
```
🚀 Server running on http://localhost:5000
✅ PostgreSQL connected successfully
✅ Favorites table ensured.
```

### Step 2: Start Frontend (New Terminal)

```bash
cd e:\Real_Estate_Portal\real-estate
npm run dev
```

Expected output:
```
➜  Local:   http://localhost:5173/
➜  press h + enter to show help
```

### Step 3: Test Email Sending

1. **Open a property detail page**
   - Go to: http://localhost:5173/property/1

2. **Browser Console Should Show**:
   ```
   📡 Fetching property from database: 1
   ✅ Property fetched successfully: {property_id: 1, ...}
   ```

3. **Fill the Contact Form**:
   - Your Name: `John Doe`
   - Your Email: `your-email@gmail.com`
   - Your Phone: `+91 98765 43210` (optional)
   - Message: `I am very interested in this beautiful property. Can you provide more details?`

4. **Click "Send Message"**

5. **Check Results**:

   **Frontend (Browser Console)**:
   ```
   📡 Sending email to property owner: (property-owner-email@gmail.com)
   📧 Backend response: {
     message: "Email sent to property owner",
     messageId: "..."
   }
   ```

   **Form UI**:
   - Button shows "Sending..." while sending
   - Green success message: "✅ Email sent to the property owner!"
   - Form clears automatically

   **Backend Console**:
   ```
   📡 [timestamp] POST /api/contact/owner
   📧 OWNER EMAIL REQUEST: { ownerEmail: 'owner@example.com', propertyTitle: '...' }
   📤 SENDING EMAIL FROM: aadityadodiya01@gmail.com TO: owner@example.com
   ✅ EMAIL SENT SUCCESSFULLY: { messageId: '...', response: '250 OK' }
   ```

   **Gmail Inbox** (aadityadodiya01@gmail.com):
   - New email arrives with subject: `Property inquiry: [Property Title]`
   - Email contains:
     - Property details (title, location)
     - Sender info (name, email, phone)
     - The visitor's message
     - Professional HTML formatting

---

## 📊 Database Integration

### Property Owner Information Flow

```
users table → properties table → property_detail endpoint → frontend
    ↓              ↓                      ↓                    ↓
full_name    owner_id (FK)        owner_name            ContactOwner
email        user_id             owner_email           component
phone        title               owner_phone
avatar       location            owner_avatar
             ...details...
```

### Current Test Data

All properties in the database will use their actual owner's email from the `users` table:
- Owner Name: `u.full_name`
- Owner Email: `u.email`
- Owner Phone: `u.phone`
- Owner Avatar: `u.avatar`

---

## 🐛 Troubleshooting

### Issue: "Property not found"
- Check if property exists in database
- Verify database connection

### Issue: "Email sent" but no email arrives
- Check Gmail spam folder
- Verify owner email is correct in database
- Check backend logs for SMTP errors

### Issue: "SMTP is not configured"
- Verify `.env` file has: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
- Restart backend server after changing `.env`

### Issue: Email shows sender as test email
- Update the property owner's email in database
- Restart backend
- Test again

### Issue: Validation error
- Check message is at least 10 characters
- Check email format is valid
- Check all required fields are filled

---

## 📝 Email Template

The email sent to property owners includes:

```
Hello [Owner Name],

You have received a new inquiry about [Property Title].

Location: [City/Locality]
Sender name: [Visitor Name]
Sender email: [Visitor Email]
Sender phone: [Visitor Phone]

Message:
[Visitor's Message Here]

Reply directly to this email to continue the conversation.
```

---

## 🔐 Security Notes

1. **XSS Protection**: All user messages are HTML-escaped before sending
2. **Email Validation**: Frontend validates email format
3. **Message Validation**: Minimum 10 characters required
4. **Database Integration**: Uses SQL parameterized queries (no SQL injection)
5. **SMTP Credentials**: Stored in `.env` (not in code)

---

## ✨ Next Steps (Optional Enhancements)

- [ ] Add email history/tracking in database
- [ ] Send confirmation email to visitor
- [ ] Add email templates in database
- [ ] Implement email notifications to admins
- [ ] Add property inquiry analytics

