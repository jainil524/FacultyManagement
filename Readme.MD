# 🧠 Faculty Management API

A Node.js + Express RESTful API for managing faculty registrations, logins, availability tracking, and IoT-based device assignments using MAC addresses. This system is built with MongoDB and includes token-based registration and role-based access (admin/faculty).

---

## 🛠 Technologies Used

- **Node.js / Express**
- **MongoDB / Mongoose**
- **Zod** (for validation)
- **bcryptjs** (for password hashing)
- **dotenv**
- **cors**
- **uuid**
- **nodemailer** (for sending tokens via email)

---

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
````

2. **Create `.env` File**

   ```env
   MONGO_URI=mongodb+srv://...
   EMAIL_USER=your_email@example.com
   EMAIL_PASS=your_password_or_app_password
   PORT=5000
   ```

3. **Start Server**

   ```bash
   npm run dev
   ```

---

## 📚 API Documentation

### 🔐 Auth Routes

#### ➤ `POST /api/register`

Register a new faculty (only valid if added by admin beforehand).

**Body:**

```json
{
  "email": "example@college.edu",
  "password": "securePassword",
  "token": "tokenSentInEmail"
}
```

#### ➤ `POST /api/login`

Faculty login.

**Body:**

```json
{
  "email": "example@college.edu",
  "password": "securePassword"
}
```

---

### 🧑‍💼 Admin Routes

#### ➤ `POST /api/admin/add-faculty`

Creates a pending registration and sends token to faculty via email.

**Body:**

```json
{
  "facultyId": "FAC123",
  "email": "example@college.edu"
}
```

---

### 🧑‍🏫 Faculty Routes

#### ➤ `POST /api/faculty/addDetails`

Updates faculty profile (name, mobile, cabin, etc.).

**Body:**

```json
{
  "email": "example@college.edu",
  "facultyName": "Dr. A. Sharma",
  "mobileNumber": "9876543210",
  "cabinLocation": "B2-304"
}
```

#### ➤ `POST /api/faculty/checkAvailability`

Checks if a faculty (by MAC ID) is currently available.

**Body:**

```json
{
  "macid": "AA:BB:CC:DD:EE:FF"
}
```

#### ➤ `POST /api/faculty/updateAvailability`

Updates faculty presence status.

**Body:**

```json
{
  "macid": "AA:BB:CC:DD:EE:FF",
  "status": true
}
```

#### ➤ `GET /api/faculty/getAllFaculty`

Fetch all faculty records.

---

### 📟 Device Routes

#### ➤ `POST /api/devices/addDevice`

Add a new device (by name).

**Body:**

```json
{
  "name": "Sensor-1"
}
```

#### ➤ `POST /api/devices/addMac`

Assign MAC ID to a registered device.

**Body:**

```json
{
  "name": "Sensor-1",
  "macid": "AA:BB:CC:DD:EE:FF"
}
```

#### ➤ `POST /api/devices/removeMac`

Unassign MAC ID from a device.

**Body:**

```json
{
  "name": "Sensor-1"
}
```

#### ➤ `GET /api/devices`

Get all devices that have a MAC ID assigned.

---

## 🗃️ Folder Structure

```
📁lib/
    └── mongodb.js
    └── util.js
📁models/
    └── Faculty.js
    └── Device.js
    └── PendingRegistration.js
📁validator/
    └── loginSchema.js
    └── registerSchema.js
index.js
```

---

## 📬 Email Integration

Token emails are sent using `nodemailer`. Ensure your `.env` includes proper SMTP credentials.

---

## 📒 Notes

* Passwords are hashed with `bcryptjs`.
* Faculty registration tokens expire in **24 hours**.
* Use Zod for request body validation.
* JWT is not used yet — ideal for production authentication.

---

## 🔐 Roles

* `faculty`: Can log in, update availability and personal info.
* `admin`: Can create pending faculty registration.

---

## ✅ To-Do

* [ ] Add JWT session support.
* [ ] Rate limiting & validation middleware.
* [ ] Swagger API docs.
* [ ] Admin dashboard.

---

## 👨‍💻 Author

Made by **\Jainil Prajapati \Jatin Prajapati**
