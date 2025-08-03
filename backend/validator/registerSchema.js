import { z } from "zod";


// 🧪 Zod schema for input validation
const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  token: z.string().min(1, "Token is required"),
});

export default registerSchema;