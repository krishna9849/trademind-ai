export const env = {
  DATABASE_URL: process.env.DATABASE_URL || "",

  KITE_API_KEY: process.env.KITE_API_KEY || "",

  KITE_API_SECRET:
    process.env.KITE_API_SECRET || "",
};

export function validateEnv() {
  const required = [
    "DATABASE_URL",
    "KITE_API_KEY",
    "KITE_API_SECRET",
  ];

  required.forEach((key) => {
    if (!process.env[key]) {
      throw new Error(`${key} missing`);
    }
  });
}