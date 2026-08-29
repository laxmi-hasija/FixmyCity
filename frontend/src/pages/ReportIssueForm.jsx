import "../Css/ReportIssue.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCamera, FaMapMarkerAlt } from "react-icons/fa";
import axios from "axios";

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

      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    const formData = new FormData();

    formData.append("title", issueReport.title);
    formData.append("category", issueReport.category);
    formData.append("description", issueReport.description);
    formData.append("location", issueReport.location);

    if (issueReport.image) {
      formData.append("image", issueReport.image);
    }

    axios
      .post(
        "http://localhost:5000/api/issues",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((response) => {
        console.log(response.data);

        alert(response.data.message);

        setIssueReport({
          title: "",
          category: "",
          description: "",
          location: "",
          image: null,
        });

        setImagePreview(null);
         navigate("/userDashboard");
      })
      .catch((error) => {
        console.log(
          error.response?.data || error.message
        );

        alert(
          error.response?.data?.message ||
            error.message ||
            "Unable to submit issue"
        );
      });
     
  };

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
            <label>Upload Image</label>

            <label
              htmlFor="issueImage"
              className="imageUpload"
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
                    Upload an image
                  </span>

                  <small>
                    PNG, JPG or JPEG
                  </small>
                </>
              )}
            </label>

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
          >
            Submit Issue
          </button>
        </form>
      </div>
    </section>
  );
}