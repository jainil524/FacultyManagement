import express, { json } from "express";
import cors from "cors";
import { config } from "dotenv";
import bcrypt from "bcryptjs";
import loginSchema from "./validator/loginSchema.js";
import registerSchema from "./validator/registerSchema.js";

import { generateToken, sendTokenEmail } from "./lib/util.js";

import Faculty from "./models/Faculty.js";
import Device from "./models/Device.js";
import PendingRegistration from "./models/PendingRegistration.js";

import dbConnect from "./lib/mongodb.js";

dbConnect();

config();


const app = express();
app.use(cors());
app.use(json());

// --------- Admin Routes ---------
// POST /api/admin/add-faculty
app.post("/api/admin/add-faculty", async (req, res) => {
    try {
        const { facultyId, email } = req.body;

        if (!facultyId || !email) {
            return res.status(400).json({
                error: "facultyId and email are required.",
            });
        }

        // Check if faculty already has a pending registration
        const existing = await PendingRegistration.findOne({
            $or: [{ facultyId }, { email }],
        });

        if (existing) {
            return res.status(400).json({
                error:
                    "Faculty with this ID or email already has a pending registration.",
            });
        }

        // Generate token and create pending registration
        const token = generateToken();
        const newPending = new PendingRegistration({
            facultyId,
            email,
            token,
        });

        await newPending.save();

        try {
            await sendTokenEmail(email, token);

            return res.status(201).json({
                message:
                    "Faculty added successfully. Check server logs for the registration token.",
                token, // ❗ You can remove this in production
            });
        } catch (emailError) {
            await PendingRegistration.deleteOne({ _id: newPending._id });
            console.error("Error sending email:", emailError);
            return res
                .status(500)
                .json({ error: "Failed to send email. Registration canceled." });
        }
    } catch (error) {
        console.error("Add faculty error:", error);
        return res.status(500).json({ error: "Failed to add faculty" });
    }
});

// 📌 POST /api/devices/addDevice
app.post("/api/devices/addDevice", async (req, res) => {
    try {
        const { name, mac } = req.body;

        if (!name || typeof name !== "string") {
            return res
                .status(400)
                .json({ status: "error", error: "Device name is required" });
        }

        const existingDevice = await Device.findOne({ name: name.trim() });
        if (existingDevice) {
            return res
                .status(409)
                .json({ status: "error", error: "Device with this name already exists" });
        }

        const newDevice = new Device({ name: name.trim(), mac: mac?.trim() || null });
        await newDevice.save();

        return res.status(201).json({
            status: "success",
            message: `Device '${name}' added successfully`,
            data: newDevice,
        });
    } catch (error) {
        console.error("Add device error:", error);
        return res.status(500).json({
            status: "error",
            error: "An error occurred while adding the device",
        });
    }
});

// 📌 PUT /api/devices/:deviceid
app.put("/api/devices/:deviceid", async (req, res) => {
    try {
        const { deviceName, mac } = req.body;
        const { deviceid } = req.params;

        if (!deviceid || !deviceName || !mac) {
            return res.status(400).json({
                status: "error",
                error: "Device id, name, and MAC address are required",
            });
        }

        // Check if the device exists
        const existingDevice = await Device.findById(deviceid);
        if (!existingDevice) {
            return res.status(404).json({
                status: "error",
                error: "Device does not exist",
            });
        }

        // Check if the new device name is already taken (by a different device)
        const nameConflict = await Device.findOne({ name: deviceName, _id: { $ne: deviceid } });
        if (nameConflict) {
            return res.status(409).json({
                status: "error",
                error: "Another device already uses this name",
            });
        }

        // Check if the MAC address is already associated with another device
        const macConflict = await Device.findOne({ mac, _id: { $ne: deviceid } });
        if (macConflict) {
            return res.status(409).json({
                status: "error",
                error: "Another device already uses this MAC address",
            });
        }

        // Update device
        existingDevice.name = deviceName.trim();
        existingDevice.mac = mac.trim();
        await existingDevice.save();

        return res.status(200).json({
            status: "success",
            message: `Device updated successfully`,
            data: {
                _id: existingDevice._id,
                name: existingDevice.name,
                mac: existingDevice.mac,
            },
        });
    } catch (error) {
        console.error("Device update error:", error);
        return res.status(500).json({
            error: "An error occurred during device update",
        });
    }
});

app.get("/api/devices/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const device = await Device.findById(id);
        if (!device) {
            return res.status(404).json({ error: "Device not found" });
        }
        return res.status(200).json({ status: "success", data: device });
    } catch (err) {
        console.error("Error fetching device by ID:", err);
        return res.status(500).json({ error: "Server error while fetching device" });
    }
});

// 📌 POST /api/devices/removeMac
app.delete("/api/devices/removeMac/:deviceId", async (req, res) => {
    try {
        const { deviceId } = req.params;

        if (!deviceId) {
            return res.status(400).json({ status: "error", error: "Device name is required" });
        }

        const device = await Device.findById(deviceId);

        if (!device) {
            return res.status(401).json({ status: "error", error: "Invalid device ID" });
        }

        const macid = device.mac;
        device.mac = null;
        await device.save();

        const message = `MacID: ${macid} is successfully unallocated from Device Name: ${deviceName}`;
        return res.status(200).json({ status: "success", message });
    } catch (error) {
        console.error("Remove MAC error:", error);
        return res.status(500).json({ error: "An error occurred during removing MAC ID from device" });
    }
});

// 📌 GET /api/devices
app.get("/api/devices", async (req, res) => {
    try {
        // Fetch all devices that have a MAC address
        const devices = await Device.find({});

        // Fetch all faculty who are assigned to a device (i.e., have a matching MAC)
        const macList = devices.map(d => d.mac);
        const facultyList = await Faculty.find({ mac: { $in: macList } }).lean();

        // Map MAC to faculty for quick lookup
        const facultyMap = {};
        for (const faculty of facultyList) {
            facultyMap[faculty.mac] = faculty;
        }

        // Combine device with corresponding faculty
        const result = devices.map(device => ({
            _id: device._id,
            name: device.name,
            mac: device.mac,
            faculty: facultyMap[device.mac] || null
        }));

        return res.status(200).json({ status: "success", data: result });
    } catch (error) {
        console.error("Device fetch error:", error);
        return res.status(500).json({ error: "An error occurred during device retrieval" });
    }
});

// 📌 DELETE /api/devices/:id - Delete device
app.delete("/api/devices/:deviceid", async (req, res) => {
    try {
        const deleted = await Device.findByIdAndDelete(req.params.deviceid);
        if (!deleted) {
            return res.status(404).json({ error: "Device not found" });
        }

        return res.status(200).json({ message: "Device deleted successfully" });
    } catch (error) {
        console.error("Delete device error:", error);
        return res.status(500).json({ error: "Failed to delete device" });
    }
});


// 📌 POST /api/faculty/addDetails
app.post("/api/faculty/addDetails", async (req, res) => {
    try {
        const facultyDetails = req.body;

        const existingFaculty = await Faculty.findOne({ email: facultyDetails.email });

        if (!existingFaculty) {
            return res.status(404).json({ error: "Faculty not found" });
        }

        existingFaculty.set(facultyDetails);
        await existingFaculty.save();

        return res.status(201).json({ message: "Faculty details submitted successfully" });
    } catch (error) {
        console.error("Error submitting faculty details:", error);

        if (error instanceof Error && error.name === "ValidationError") {
            return res.status(400).json({ error: "Invalid faculty details" });
        }

        return res.status(500).json({ error: "Failed to submit faculty details" });
    }
});

// 📌 POST /api/faculty/checkAvailability
app.post("/api/faculty/checkAvailability", async (req, res) => {
    try {
        const { macid } = req.body;

        const faculty = await Faculty.findOne({ mac: macid });

        if (!faculty) {
            return res.status(404).json({
                status: "error",
                data: { message: "Faculty not found" },
            });
        }

        const isAvailable = faculty.availability;
        const message = `faculty is ${isAvailable ? "available" : "not available"}`;

        return res.status(201).json({
            status: "success",
            data: { isAvailable, message },
        });
    } catch (error) {
        console.error("Error fetch faculty availability:", error);
        return res.status(500).json({
            error: "Failed to fetch faculty availability",
        });
    }
});

// 📌 GET /api/faculty/getAllFaculty
app.get("/api/faculty/getAllFaculty", async (req, res) => {
    try {
        const facultyData = await Faculty.find().lean();
        return res.status(200).json(facultyData);
    } catch (error) {
        console.error("Error fetching faculty data:", error);
        return res.status(500).json({
            error: "Failed to fetch faculty data",
        });
    }
});

// 📌 POST /api/faculty/updateAvailability
app.post("/api/faculty/updateAvailability", async (req, res) => {
    try {
        const { macid, status } = req.body;

        const existingFaculty = await Faculty.findOne({ mac: macid });

        if (!existingFaculty) {
            return res.status(404).json({ error: "Faculty not found with given MAC ID" });
        }

        existingFaculty.availability = status;
        await existingFaculty.save();

        return res.status(201).json({ message: "Faculty availability changed successfully" });
    } catch (error) {
        console.error("Error changing faculty availability:", error);
        return res.status(500).json({ error: "Failed to change faculty availability" });
    }
});

// 📌 POST /api/login
app.post("/api/login", async (req, res) => {
    try {
        const parseResult = loginSchema.safeParse(req.body);
        if (!parseResult.success) {
            const errorMsg = parseResult.error.errors.map(e => e.message).join(", ");
            return res.status(400).json({ error: errorMsg });
        }

        const { email, password } = parseResult.data;

        const faculty = await Faculty.findOne({ email });
        if (!faculty) {
            return res.status(401).json({ error: "Invalid faculty ID or password" });
        }

        const isPasswordValid = await bcrypt.compare(password, faculty.password);
        console.log("isPasswordValid:", isPasswordValid);

        if (!isPasswordValid) {
            return res.status(401).json({ error: "Invalid faculty ID or password" });
        }

        // Normally you'd return JWT or session setup here
        return res.status(200).json({
            message: "Login successful",
            role: faculty.role,
        });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ error: "An error occurred during login" });
    }
});

app.post("/api/register", async (req, res) => {
    try {
        const parsed = registerSchema.safeParse(req.body);
        if (!parsed.success) {
            const msg = parsed.error.errors.map(e => e.message).join(", ");
            return res.status(400).json({ error: msg });
        }

        const { email, password, token } = parsed.data;
        const facultyId = uuid();

        const pending = await PendingRegistration.findOne({ email, token, status: "pending" });

        if (!pending) {
            return res.status(400).json({
                error: "Invalid email, token, or registration already completed",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newFaculty = new Faculty({
            facultyId,
            email: pending.email,
            password: hashedPassword,
        });

        await newFaculty.save();

        pending.status = "completed";
        await pending.save();

        return res.status(201).json({ message: "Faculty registration successful" });
    } catch (error) {
        console.error("Register error:", error);
        return res.status(500).json({ error: "Registration failed" });
    }
});

// --------- Start Server ---------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✅ Server is running on http://localhost:${PORT}`);
});
