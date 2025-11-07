import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../Assets/styles/common.css"
import { toast, ToastContainer } from 'react-toastify';

const Review = () => {
  const location = useLocation();
  const navigate = useNavigate();


  const formData = location.state?.formData || {};
  console.log("Data", formData)
  const videoData = location.state?.videoData || null;
  console.log("Data", videoData)


  const downloadResume = () => {
    const file = formData.resumepdf;
    if (!file) return;

    if (file instanceof File) {
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = file.name;
      link.click();
      URL.revokeObjectURL(url);
    } else if (typeof file === "string") {

      const link = document.createElement("a");
      link.href = file;
      link.download = file.split("/").pop();
      link.click();
    } else {
      alert("Invalid resume format");
    }
  };


  const handleEdit = () => {
    navigate("/", { state: { formData, videoData } });
  };

  const handleEditVideo = () => {
    navigate("/video", { state: { formData, videoData } });
  };

  const handleSubmit = async () => {
    const fd = new FormData();
    fd.append("first_name", formData.first_name);
    fd.append("last_name", formData.last_name);
    fd.append("position_applied", formData.position_applied);
    fd.append("current_position", formData.current_postion || formData.current_position || "");
    fd.append("experience", formData.experience);

    if (formData.resumepdf instanceof File) {
      fd.append("resumepdf", formData.resumepdf);
    }
    const videoBlob = videoData?.blob || videoData?.videoBlob || null;
    if (videoBlob) {
      fd.append("video", videoBlob, "intro.webm");
    }
    const toastId = toast.loading("Submitting...");
    try {
      const res = await fetch("http://localhost:5000/api/submit", {
        method: "POST",
        body: fd,
      });
      const json = await res.json();
      if (res.ok) {
        // alert("Submitted successfully");
        // toast.success("Submitted successfully!");
        toast.update(toastId, {
          render: "Submitted successfully!",
          type: "success",
          isLoading: false,
          autoClose: 2000,
        });
        console.log(json);
        // navigate("/", { state: { formData: {}, videoData: null } });
        setTimeout(() => {
          navigate("/", { state: { formData: {}, videoData: null, reset:true },replace: false });
        }, 3000);
      } else {
        // alert("Submit failed");
        // toast.error("Submission failed. Try again.");
        toast.update(toastId, {
          render: "Submission failed. Try again.",
          type: "error",
          isLoading: false,
          autoClose: 2000,
        });
        console.error(json);
      }
    } catch (err) {
      console.error("Upload error:", err);
      // alert("Network/upload error");
      // toast.error(" Network or upload error.");
      toast.update(toastId, {
        render: " Network or upload error.",
        type: "error",
        isLoading: false,
        autoClose: 2000,
      });
    }
  };


  return (
    <div className="container">
      <ToastContainer position="top-center" autoClose={2000} />
      <div className="mb-4 header">Review Your Submission</div>
      <div className="row">
        <div className="col-md-5">
          <div className="mb-4">
            <div className="review-subtitle">Candidate Details</div>
            <p><strong>First Name:</strong> {formData.first_name}</p>
            <p><strong>Last Name:</strong> {formData.last_name}</p>
            <p><strong>Position Applied:</strong> {formData.position_applied}</p>
            <p><strong>Current Position:</strong> {formData.current_position}</p>
            <p><strong>Experience:</strong> {formData.experience} years</p>
            <button className="btn btn-sm btn-warning" onClick={handleEdit}>
              Edit Details
            </button>
          </div>
          <div className="mb-4">
            <h5>Resume</h5>
            {formData.resumepdf ? (
              <button className="btn btn-sm btn-primary" onClick={downloadResume}>
                Download Resume
              </button>
            ) : (
              <p>No resume uploaded</p>
            )}
          </div>
        </div>
        <div className="col-md-7">
          <div className="mb-4">
            <h5>Recorded Video</h5>
            {videoData ? (
              <div>
                <video
                  src={videoData.videoURL}
                  controls
                  style={{ width: "80%", borderRadius: "10px", background: "#000" }}
                />
                <br />
                <button className="btn btn-sm btn-warning mt-2" onClick={handleEditVideo}>
                  Re-record Video
                </button>
              </div>
            ) : (
              <p>No video recorded</p>
            )}
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-center">


        <div className="row mt-4 mb-5 w-75">
          <div className="col">
            <div>
              <button onClick={handleEditVideo} className="btn cancel-btn">
                Go Back
              </button>
            </div>

          </div>
          <div className="col">
            <div>
              <button onClick={handleSubmit} className="btn add-btn">
                Submit
              </button>
            </div>
          </div>

        </div>
        <div>
        </div>


      </div>
    </div>
  );
};

export default Review;
