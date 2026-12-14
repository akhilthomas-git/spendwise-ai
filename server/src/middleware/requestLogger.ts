import type { RequestHandler } from "express";
import { UAParser } from "ua-parser-js";

const requestLogger: RequestHandler = (req, res, next) => {
  const startTime = Date.now();
  const userAgent = req.headers["user-agent"] ?? "";
  const parser = new UAParser(userAgent);
  const timestamp = new Date().toISOString();
  const deviceType = parser.getDevice().type ?? "desktop";

  console.log(
    `[${timestamp}] | ${req.method} | ${req.url} | ${req.ip} | ${parser.getBrowser().name} | ${parser.getOS().name} | ${deviceType}`,
  );

  res.on("finish", () => {
    const responseTime = Date.now() - startTime;

    console.log(`Status: ${res.statusCode}`);
    console.log(`Response Time: ${responseTime}ms`);
  });
  next();
}

export default requestLogger;