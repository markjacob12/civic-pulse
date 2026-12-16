import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import announcementRoutes from "./routes/announcement.routes.js";
import communityEventsRoutes from "./routes/communityEvents.routes.js";
import reportCommunityIssueRoutes from "./routes/reportCommunityIssue.routes.js";
import evacuationCenterRoutes from "./routes/evacuationCenter.routes.js";
import emergencyAlretRoutes from "./routes/emergencyAlret.routes.js";
import systemSettingsRoutes from "./routes/systemSettings.routes.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.set("trust proxy", 1);

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175",
  process.env.FRONTEND_URL,
].filter(Boolean) as string[];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);

      const isAllowed =
        allowedOrigins.includes(origin) || origin.endsWith(".vercel.app");

      if (isAllowed) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  }),
);

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/announcement", announcementRoutes);
app.use("/api/community-events", communityEventsRoutes);
app.use("/api/community-report-issue", reportCommunityIssueRoutes);
app.use("/api/evacuation-center", evacuationCenterRoutes);
app.use("/api/emergency-alret", emergencyAlretRoutes);
app.use("/api/system-settings", systemSettingsRoutes);

app.get("/", (req, res) => {
  res.send("🚀 CivicPulse API is running!");
});

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
