export default function handler(_req, res) {
  return res.status(200).json({
    status: "ok",
    runtime: "vercel-serverless",
    uptimeSeconds: Math.round(process.uptime()),
  });
}
