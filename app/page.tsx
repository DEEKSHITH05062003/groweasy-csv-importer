"use client";

import { useState } from "react";
import Papa from "papaparse";
import axios from "axios";
import PreviewTable from "../components/PreviewTable";
import CRMTable from "../components/CRMTable";

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [csvData, setCsvData] = useState<Record<string, string>[]>([]);
  const [crmData, setCrmData] = useState<any[]>([]);
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Select CSV
  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setSelectedFile(file);
    setSuccess("");
    setCrmData([]);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,

      complete: (results) => {
        setCsvData(results.data as Record<string, string>[]);
      },

      error: () => {
        alert("Error reading CSV.");
      },
    });
  };

  // Upload CSV
  const uploadCSV = async () => {
    if (!selectedFile) {
      alert("Please choose a CSV file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/upload",
        formData
      );

      setCrmData(response.data.data);
      setSuccess(response.data.message);
    } catch (error: any) {
      console.error(error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Upload failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Download JSON
  const downloadJSON = () => {
    const blob = new Blob(
      [JSON.stringify(crmData, null, 2)],
      {
        type: "application/json",
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "crm-data.json";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-slate-100 py-10 px-5">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-10">

          <h1 className="text-5xl font-extrabold text-center text-blue-700">
            AI CSV Importer
          </h1>

          <p className="text-center text-gray-600 mt-4 text-lg">
            Upload your CSV file and let AI convert it into CRM format.
          </p>

          {/* File Picker */}
          <div className="mt-10 flex flex-col items-center">

            <label className="text-xl font-bold text-gray-800 mb-4">
              Choose CSV File
            </label>

            <input
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="border border-gray-300 rounded-lg px-4 py-3 bg-white w-full max-w-md"
            />

            {selectedFile && (
             <div className="mt-5 bg-sky-100 border border-sky-300 px-6 py-3 rounded-lg">

  <span className="font-bold text-sky-900">
    Selected File:
  </span>

  <span className="text-sky-700 font-semibold ml-2">
    {selectedFile.name}
  </span>

</div>
            )}

          </div>

          {/* Upload Button */}
          <div className="flex justify-center mt-8">

            <button
              onClick={uploadCSV}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 text-white text-lg font-semibold px-10 py-3 rounded-lg transition disabled:bg-gray-400"
            >
              {loading ? "Processing AI..." : "Confirm Import"}
            </button>

          </div>

          {/* Success Message */}
          {success && (
            <div className="flex justify-center mt-6">

              <div className="bg-green-100 border border-green-300 text-green-700 px-6 py-3 rounded-full font-semibold">

                ✅ {success}

              </div>

            </div>
          )}

        </div>

        {/* CSV Preview */}
        {csvData.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl mt-8 p-8">

            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              CSV Preview
            </h2>

            <PreviewTable data={csvData} />

          </div>
        )}

        {/* CRM Output */}
        {crmData.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl mt-8 p-8">

            <div className="flex flex-col md:flex-row justify-between items-center mb-6">

              <h2 className="text-3xl font-bold text-gray-800">
                AI CRM Output
              </h2>

              <div className="flex items-center gap-4 mt-4 md:mt-0">

                <span className="bg-gray-100 px-4 py-2 rounded-lg font-semibold">
                  Total Records: {crmData.length}
                </span>

                <button
                  onClick={downloadJSON}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-semibold transition"
                >
                  Download JSON
                </button>

              </div>

            </div>

            <CRMTable data={crmData} />

          </div>
        )}

      </div>

    </main>
  );
}