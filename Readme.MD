# 📘 Faculty & Device Management API Documentation

This API powers a faculty registration and device management system, including admin token-based registration, device assignments, availability tracking, and authentication.

---

## 🔐 Authentication

* No token authentication implemented yet.
* Basic `email + password` for login.

---

## 🧑‍🏫 Faculty Routes

### POST `/api/admin/add-faculty`

Initiate registration by generating a token.

* **Body:** `{ email, facultyId }`
* **Response:** `{ message, token }`

### POST `/api/register`

Complete faculty registration using token.

* **Body:** `{ email, password, token }`

### POST `/api/faculty/addDetails`

Submit additional faculty details.

* **Body:** `{ email, facultyName, mobileNumber, cabinLocation, facultyId, mac }`

### GET `/api/faculty/getAllFaculty`

Fetch all faculty members.

### POST `/api/faculty/updateAvailability`

Update a faculty's availability.

* **Body:** `{ macid, status }`

### POST `/api/faculty/checkAvailability`

Check if a faculty is available by MAC address.

* **Body:** `{ macid }`

### POST `/api/login`

Authenticate a faculty.

* **Body:** `{ email, password }`

---

## 💻 Device Routes

### POST `/api/devices/addDevice`

Add a new device.

* **Body:** `{ name, mac (optional) }`

### PUT `/api/devices/:deviceid`

Update a device's name or MAC.

* **Body:** `{ deviceName, mac }`

### GET `/api/devices/:id`

Get a device by ID.

### GET `/api/devices`

List all devices with optional linked faculty info.

### DELETE `/api/devices/:deviceid`

Delete a device permanently.

### DELETE `/api/devices/removeMac/:deviceId`

Unassign the MAC address from a device.

---

## 📦 Models Summary

### Faculty

```ts
{
  facultyName, mobileNumber, email*, cabinLocation,
  facultyId*, mac, password*, availability, role ("faculty" | "admin")
}
```

### Device

```ts
{
  name*, mac
}
```

### PendingRegistration

```ts
{
  facultyId, email, token, status (default: "pending")
}
```

---

## ✅ Status Codes

* `200 OK` – Successful operations
* `201 Created` – New resources created
* `400 Bad Request` – Missing/invalid data
* `401 Unauthorized` – Invalid credentials
* `404 Not Found` – Resource not found
* `409 Conflict` – Duplicate resource
* `500 Server Error` – Internal issues

---

## 🧪 Testing & Dev Notes

* Use [Postman](https://www.postman.com/) or `curl` for testing.
* `.env` must include:

  ```env
  EMAIL_USER=your_email@gmail.com
  EMAIL_PASS=your_app_password
  EMAIL_FROM=App Name <your_email@gmail.com>
  ```
* MongoDB must be running.

---

## 🏁 Server Start

```bash
npm run dev
# or
node index.js
```

Server runs at: `http://localhost:5000`
