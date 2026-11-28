import "../Css/ReportIssue.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaCamera, FaMapMarkerAlt } from "react-icons/fa";
import axios from "axios";
import API_URL from "../utils/api";

export default function ReportIssue() {
  const navigate = useNavigate();
  const [issueReport, setIssueReport] = useState({
    title: "",
    category: "",
    description: "",
    location: "",
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageError, setImageError] = useState("");
  const [isBlocked, setIsBlocked] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login to report an issue.");
      navigate("/login");
      return;
    }

    const checkUserStatus = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/users/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const liveUser = response.data.user;
        localStorage.setItem("user", JSON.stringify(liveUser));

        if ((liveUser.status || "").toLowerCase() === "blocked") {
          setIsBlocked(true);
        }
      } catch (error) {
        console.error("Error checking user status:", error);
      } finally {
        setCheckingStatus(false);
      }
    };

    checkUserStatus();
  }, [navigate]);

  const handleChange = (e) => {
    setIssueReport({
      ...issueReport,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      setIssueReport({
        ...issueReport,
        image: file,
      });

      setImageError("");
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isBlocked) {
      alert("Your account has been blocked by the admin. You cannot report complaints.");
      return;
    }

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    if (!token) {
      alert("Please login to report an issue.");
      navigate("/login");
      return;
    }

    if ((user.status || "").toLowerCase() === "blocked") {
      alert("Your account has been blocked by the admin. You cannot report complaints.");
      return;
    }

    if (!issueReport.image) {
      setImageError("Image is required to report an issue.");
      alert("Please upload an image of the issue.");
      return;
    }

    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("title", issueReport.title);
    formData.append("category", issueReport.category);
    formData.append("description", issueReport.description);
    formData.append("location", issueReport.location);
    formData.append("image", issueReport.image);

    try {
      const response = await axios.post(
        `${API_URL}/api/issues`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message || "Issue reported successfully!");

      setIssueReport({
        title: "",
        category: "",
        description: "",
        location: "",
        image: null,
      });

      setImagePreview(null);
      setImageError("");
      navigate("/userDashboard");
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(
        error.response?.data?.message ||
          error.message ||
          "Unable to submit issue"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (checkingStatus) {
    return (
      <section className="reportPage">
        <div className="reportContainer" style={{ textAlign: "center", padding: "60px 20px" }}>
          <h2>Checking account permissions...</h2>
        </div>
      </section>
    );
  }

  if (isBlocked) {
    return (
      <section className="reportPage">
        <div className="reportContainer">
          <div className="blockedNoticeCard">
            <div className="blockedNoticeIcon">⚠️</div>
            <h2>Account Suspended</h2>
            <p>
              Your account has been blocked by the administrator. You are not allowed to report new complaints.
            </p>
            <button
              type="button"
              className="backDashboardBtn"
              onClick={() => navigate("/userDashboard")}
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="reportPage">
      <div className="reportContainer">
        <div className="reportHeading">
          <h1>Report an Issue</h1>

          <p>
            Help us make your city better by
            reporting a problem in your area.
          </p>
        </div>

        <form
          className="reportForm"
          onSubmit={handleSubmit}
        >
          <div className="formGroup">
            <label htmlFor="title">
              Issue Title
            </label>

            <input
              type="text"
              id="title"
              name="title"
              placeholder="e.g. Garbage overflow"
              value={issueReport.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="formGroup">
            <label htmlFor="category">
              Category
            </label>

            <select
              id="category"
              name="category"
              value={issueReport.category}
              onChange={handleChange}
              required
            >
              <option value="">
                Select a category
              </option>

              <option value="garbage">
                Garbage
              </option>

              <option value="road">
                Road & Potholes
              </option>

              <option value="streetlight">
                Street Light
              </option>

              <option value="water">
                Water Supply
              </option>

              <option value="drainage">
                Drainage
              </option>

              <option value="other">
                Other
              </option>
            </select>
          </div>

          <div className="formGroup">
            <label htmlFor="description">
              Description
            </label>

            <textarea
              id="description"
              name="description"
              rows="5"
              placeholder="Describe the issue..."
              value={issueReport.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="formGroup">
            <label htmlFor="location">
              Location
            </label>

            <div className="locationInput">
              <FaMapMarkerAlt />

              <input
                type="text"
                id="location"
                name="location"
                placeholder="Enter the location"
                value={issueReport.location}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="formGroup">
            <label>
              Upload Image <span className="requiredMark">*</span>
            </label>

            <label
              htmlFor="issueImage"
              className={`imageUpload ${imageError ? "imageUploadError" : ""}`}
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Issue preview"
                />
              ) : (
                <>
                  <FaCamera />

                  <span>
                    Upload an image (Required)
                  </span>

                  <small>
                    PNG, JPG or JPEG
                  </small>
                </>
              )}
            </label>

            {imageError && (
              <p className="errorMessage">{imageError}</p>
            )}

            <input
              type="file"
              id="issueImage"
              name="image"
              accept="image/png, image/jpeg, image/jpg"
              onChange={handleImageUpload}
              hidden
            />
          </div>

          <button
            type="submit"
            className="submitIssue"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting Issue..." : "Submit Issue"}
          </button>
        </form>
      </div>
    </section>
  );
}