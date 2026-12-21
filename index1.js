require("dotenv").config();

const express = require("express");
const AppDataSource = require("./config/database");
const Patient = require("./entities/Patient");
const redisClient = require("./config/redis");
const otpRoutes = require("./routes/otp.routes");
const app = express();
app.use(express.json());
app.use("/patients", otpRoutes);
let patientRepository;

// Create patient
app.post("/patients", async (req, res) => {
  try {
    const { name, age, city } = req.body;

    const patient = patientRepository.create({
      name,
      age,
      city,
    });

    const savedPatient = await patientRepository.save(patient);

    res.status(201).json({
      message: "Patient created successfully",
      patient: savedPatient,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// Update patient
app.put("/patients/:id", async (req, res) => {
  try {
    const patient = await patientRepository.findOneBy({
      id: Number(req.params.id),
    });

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    const { name, age, city } = req.body;

    patient.name = name ?? patient.name;
    patient.age = age ?? patient.age;
    patient.city = city ?? patient.city;

    const updatedPatient = await patientRepository.save(patient);

    await redisClient.del(`patient:${updatedPatient.id}`);
    res.json({
      message: "Patient updated successfully",
      patient: updatedPatient,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
});

//REDIS CACHING USING CACHE ASIDE PATTERN

app.get("/patients/:id", async (req, res) => {
  try {
    const patientId = req.params.id;
    const cacheKey = `patient:${patientId}`;

    // Check Redis first
    //get function

    const cachedPatient = await redisClient.get(cacheKey);

    if (cachedPatient) {
      console.log("Cache HIT");

      return res.json({
        source: "Redis",
        patient: JSON.parse(cachedPatient),
      });
    }

    console.log("Cache MISS");

    // Fetch data from PostgreSQL
    const patient = await patientRepository.findOneBy({
      id: Number(patientId),
    });

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    // Store patient in Redis for 5 minutes
    await redisClient.set(cacheKey, JSON.stringify(patient), { EX: 300 });

    res.json({
      source: "PostgreSQL",
      patient,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
});

// Start server
async function startServer() {
  try {
    await AppDataSource.initialize();

    patientRepository = AppDataSource.getRepository(Patient);

    console.log("PostgreSQL connected");

    await redisClient.connect();
    console.log("Redis connected");

    app.listen(3005, () => {
      console.log("Server running on port 3005");
    });
  } catch (error) {
    console.error("Database connection failed:", error);
  }
}

startServer();
