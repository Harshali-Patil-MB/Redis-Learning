const redis = require("redis");

// Create Redis client
const client = redis.createClient({
  url: "redis://localhost:6380",
});

// Handle connection errors
client.on("error", (err) => {
  console.error("Redis Error:", err);
});

async function main() {
  try {
    // Connect to Redis
    await client.connect();

    console.log("Connected to Redis!");

    // Store OTP that expires after 60 seconds
    await client.set("otp:101", "456789", {
      EX: 60,
    });

    await client.mSet({ name: "harshali", age: "22" });
    const values = await client.mGet(["name", "age"]);
    console.log(values);

    // Retrieve OTP and its remaining time to live
    const otp = await client.get("otp:101");
    const ttl = await client.ttl("otp:101");

    console.log("OTP:", otp);
    console.log("Expires in:", ttl, "seconds");
  } catch (error) {
    console.error(error);
  } finally {
    await client.quit();
  }
}

main();
