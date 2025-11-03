import { Router } from "express";
import Doctor from "./model.js";

const doctorRouter = Router();

doctorRouter.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find();
    if (doctors.length === 0) {
      return res.status(404).json({ message: "No doctors found" });
    }
    res.json(doctors);
  } catch (error) {
    console.error("Error fetching doctors:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

doctorRouter.post("/", async (req, res) => {
  try {
    const newDoctor = new Doctor(req.body);
    const savedDoctor = await newDoctor.save();
    res.status(201).json(savedDoctor);
  } catch (error) {
    console.error("Error creating doctor:", error);
    res.status(400).json({ error: error.message });
  }
});

export default doctorRouter;
