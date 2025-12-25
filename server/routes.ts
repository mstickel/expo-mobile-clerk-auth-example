import type { Express } from "express";
import { createServer, type Server } from "node:http";
import { clerkMiddleware, getAuth } from "@clerk/express";

export async function registerRoutes(app: Express): Promise<Server> {
  app.use(clerkMiddleware());

  app.get("/api/date", (req, res) => {
    const { userId } = getAuth(req);

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    const formattedDate = now.toLocaleDateString("en-US", options);

    res.json({
      date: now.toISOString(),
      formattedDate,
    });
  });

  const httpServer = createServer(app);

  return httpServer;
}
