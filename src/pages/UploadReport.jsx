import { useState } from "react";
import { supabase } from "../services/supabase";
import { motion } from "framer-motion";
import {
  FaCloudUploadAlt,
  FaFilePdf,
  FaImage,
} from "react-icons/fa";

function UploadReport() {
  const [reportName, setReportName] = useState("");
  const [reportType, setReportType] = useState("");
  const [hospital, setHospital] = useState("");
  const [doctor, setDoctor] = useState("");
  const [reportDate, setReportDate] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleFile = (e) => {
    const selected = e.target.files[0];

    if (!selected) return;

    setFile(selected);

    if (selected.type.startsWith("image/")) {
      setPreview(URL.createObjectURL(selected));
    } else {
      setPreview("");
    }
  };

  const handleUpload = async () => {
    if (
      !reportName ||
      !reportType ||
      !hospital ||
      !doctor ||
      !reportDate ||
      !file
    ) {
      alert("Please fill all fields.");
      return;
    }

    setUploading(true);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        alert("Please login first.");
        return;
      }

      const filePath =
        `${user.id}/${Date.now()}_${file.name}`;

      const { error: uploadError } =
        await supabase.storage
          .from("medical-reports")
          .upload(filePath, file);

      if (uploadError) {
        alert(uploadError.message);
        setUploading(false);
        return;
      }

      const { data } = supabase.storage
        .from("medical-reports")
        .getPublicUrl(filePath);

      const { error: insertError } =
        await supabase
          .from("reports")
          .insert([
            {
              user_id: user.id,
              report_name: reportName,
              report_type: reportType,
              hospital,
              doctor,
              report_date: reportDate,
              file_url: data.publicUrl,
              file_type: file.type,
            },
          ]);

      if (insertError) {
        alert(insertError.message);
      } else {
        alert("Report Uploaded Successfully!");

        setReportName("");
        setReportType("");
        setHospital("");
        setDoctor("");
        setReportDate("");
        setFile(null);
        setPreview("");

        document.getElementById("fileInput").value = "";
      }
    } catch (err) {
      alert(err.message);
    }

    setUploading(false);
  };
    return (
    <div className="upload-page">

      <motion.div
        className="upload-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>📤 Upload Medical Report</h1>
        <p>Securely store your reports in MedQR</p>

        {/* File Upload Area */}
        <label htmlFor="fileInput" className="upload-box">

          {file ? (
            preview ? (
              <>
                <img
                  src={preview}
                  alt="Preview"
                  className="preview-image"
                />
                <h3>{file.name}</h3>
              </>
            ) : (
              <>
                <FaFilePdf size={80} color="#d32f2f" />
                <h3>{file.name}</h3>
              </>
            )
          ) : (
            <>
              <FaCloudUploadAlt size={80} color="#1976d2" />
              <h2>Select Image or PDF</h2>
              <p>Click here to browse your files</p>
            </>
          )}

        </label>

        <input
          id="fileInput"
          type="file"
          accept=".pdf,image/*"
          hidden
          onChange={handleFile}
        />

        <div className="upload-form">

          <input
            type="text"
            placeholder="Report Name"
            value={reportName}
            onChange={(e) =>
              setReportName(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Report Type"
            value={reportType}
            onChange={(e) =>
              setReportType(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Hospital Name"
            value={hospital}
            onChange={(e) =>
              setHospital(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Doctor Name"
            value={doctor}
            onChange={(e) =>
              setDoctor(e.target.value)
            }
          />

          <input
            type="date"
            value={reportDate}
            onChange={(e) =>
              setReportDate(e.target.value)
            }
          />

          <motion.button
            whileHover={{
              scale: 1.04,
            }}
            whileTap={{
              scale: 0.96,
            }}
            onClick={handleUpload}
            disabled={uploading}
          >
            {uploading
              ? "Uploading..."
              : "🚀 Upload Report"}
          </motion.button>

        </div>

      </motion.div>

    </div>
  );
}

export default UploadReport;