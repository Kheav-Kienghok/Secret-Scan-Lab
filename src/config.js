// FAKE secrets for scanner testing only. They do not work anywhere.
module.exports = {
  port: 3000,
  apiKey: process.env.API_KEY || "",
  dbPassword: process.env.DB_PASSWORD || "",
};
