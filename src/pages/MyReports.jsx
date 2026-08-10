import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import { motion } from "framer-motion";
import {
  FaFilePdf,
  FaEye,
  FaDownload,
  FaTrash,
  FaTimes,
} from "react-icons/fa";

function MyReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("reports")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (!error) {
      setReports(data);
    }

    setLoading(false);
  };

  const deleteReport = async (report) => {
    if (!window.confirm("Delete this report?")) return;

    try {
      const url = new URL(report.file_url);

      const filePath = decodeURIComponent(
        url.pathname.split("/object/public/medical-reports/")[1]
      );

      await supabase.storage
        .from("medical-reports")
        .remove([filePath]);

      await supabase
        .from("reports")
        .delete()
        .eq("id", report.id);

      fetchReports();
    } catch (err) {
      console.log(err);
      alert("Unable to delete report.");
    }
  };

  const imageReports = reports.filter(
    (r) => r.file_type && r.file_type.startsWith("image/")
  );

  const pdfReports = reports.filter(
    (r) => r.file_type === "application/pdf"
  );
    return (
    <div className="reports-page">

      <motion.h1
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="reports-title"
      >
        📂 My Medical Reports
      </motion.h1>

      {loading ? (
        <h2 style={{ textAlign: "center" }}>Loading...</h2>
      ) : (
        <>
          {/* IMAGE SECTION */}

          <h2 className="section-title">🖼 Medical Images</h2>

          {imageReports.length === 0 ? (
            <p className="empty-text">No medical images uploaded.</p>
          ) : (
            <div className="gallery-grid">
              {imageReports.map((report, index) => (
                <motion.div
                  key={report.id}
                  className="image-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <img
                    src={report.file_url}
                    alt={report.report_name}
                    onClick={() => setSelectedImage(report.file_url)}
                  />

                  <div className="card-info">
                    <h3>{report.report_name}</h3>

                    <p>🏥 {report.hospital}</p>

                    <p>👨‍⚕️ {report.doctor}</p>

                    <p>📅 {report.report_date}</p>

                    <div className="card-actions">

                      <button
                        onClick={() =>
                          setSelectedImage(report.file_url)
                        }
                      >
                        <FaEye />
                      </button>

                      <a
                        href={report.file_url}
                        download
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FaDownload />
                      </a>

                      <button
                        className="delete-btn"
                        onClick={() => deleteReport(report)}
                      >
                        <FaTrash />
                      </button>

                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* PDF SECTION */}

          <h2 className="section-title" style={{ marginTop: 60 }}>
            📄 PDF Reports
          </h2>

          {pdfReports.length === 0 ? (
            <p className="empty-text">No PDF reports uploaded.</p>
          ) : (
            <div className="pdf-list">

              {pdfReports.map((report, index) => (
                <motion.div
                  key={report.id}
                  className="pdf-card"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <div className="pdf-left">

                    <FaFilePdf
                      size={45}
                      color="#d32f2f"
                    />

                    <div>

                      <h3>{report.report_name}</h3>

                      <p>🏥 {report.hospital}</p>

                      <p>👨‍⚕️ {report.doctor}</p>

                      <p>📅 {report.report_date}</p>

                    </div>

                  </div>

                  <div className="pdf-actions">

                    <a
                      href={report.file_url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaEye />
                    </a>

                    <a
                      href={report.file_url}
                      download
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaDownload />
                    </a>

                    <button
                      className="delete-btn"
                      onClick={() => deleteReport(report)}
                    >
                      <FaTrash />
                    </button>

                  </div>
                </motion.div>
              ))}

            </div>
          )}

          {/* IMAGE PREVIEW */}

          {selectedImage && (
            <div
              className="image-preview"
              onClick={() => setSelectedImage(null)}
            >

              <button
                className="close-btn"
                onClick={() => setSelectedImage(null)}
              >
                <FaTimes />
              </button>

              <img
                src={selectedImage}
                alt="Preview"
              />

            </div>
          )}
        </>
      )}
    </div>
  );
}

export default MyReports;