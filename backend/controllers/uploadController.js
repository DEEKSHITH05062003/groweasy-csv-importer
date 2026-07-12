const { parseCSV } = require("../services/csvService");
const { processWithAI } = require("../services/aiService");

exports.uploadCSV = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    // Read CSV
    const records = await parseCSV(req.file.path);

    console.log("CSV Records:");
    console.log(records);

    // Send to AI
    const crmData = await processWithAI(records);

    console.log("AI Response:");
    console.log(crmData);

    res.json({
      success: true,
      message: "AI Processing Complete",
      totalRecords: crmData.length,
      data: crmData,
    });
  } catch (error) {
    console.error("Upload Controller Error:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};