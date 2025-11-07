import { useEffect, useRef, useState } from 'react'
import '../Assets/styles/CandidateInfo.css';
import DeleteIcon from "../Assets/Images/delete-icon.png"
import uploadIcon from "../Assets/Images/upload-icon.png"
import { useNavigate, useLocation } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
const CandidateInfo = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const inputRef = useRef(null);
    const [formData, setFormData] = useState(
        location.state?.formData || {
            first_name: "",
            last_name: "",
            position_applied: "",
            experience: "",
            current_position: "",
            resumepdf: null,

        })
    // console.log("FormData", location.state)
    const [selectedFile, setSelectedFile] = useState(location.state?.formData?.resumepdf || formData?.resumepdf || null);



    const imgClickHandler = () => {
        if (inputRef.current) inputRef.current.click();
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        // console.log("Data", formData)    
    }

    const [errors, setErrors] = useState({});

    const uploadHandler = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.type !== "application/pdf") {
                alert("Only Pdf files are allowed");
                e.target.value = "";
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                alert("File size must not exceed 5 MB.");
                e.target.value = "";
                return
            }
            setSelectedFile(file);
            setFormData((prev) => ({ ...prev, resumepdf: file }))
        }
    };

    const deleteHandler = () => {
        setSelectedFile(null);
        setFormData((prev) => ({ ...prev, resumepdf: null }))
        if (inputRef.current) inputRef.current.value = "";
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData?.first_name?.trim()) newErrors.first_name = "First name is required";
        if (!formData?.last_name?.trim()) newErrors.last_name = "Last name is required";
        if (!formData?.position_applied) newErrors.position_applied = "Please select a position";
        if (!formData?.current_position?.trim()) newErrors.current_position = "Current Position is required";
        if (!formData?.experience) newErrors.experience = "Enter your experience";
        if (!formData?.resumepdf) newErrors.resumepdf = "Please upload your resume (PDF)";
        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) {
            toast.error("Please fill all required fields before continuing.");
            return false;
        }
        return Object.keys(newErrors).length === 0;
    };


    const handleCancel = () => {
        toast.warn("Form Reset!");
        setTimeout(() => {
            setFormData({
                first_name: "",
                last_name: "",
                position_applied: "",
                current_position: "",
                experience: "",
                resumepdf: null,
            });
            setSelectedFile(null);
            setErrors({});
            if (inputRef.current) inputRef.current.value = "";
        }, 3000);
    };

    const handleNext = () => {
        if (validateForm()) {
            const pdfPreview = formData?.resumepdf ? URL.createObjectURL(formData?.resumepdf) : null;
            toast.success("All good! Redirecting to video submission..");
            setTimeout(() => {
                navigate("/video", { state: { formData, pdfPreview, videoData: location.state?.videoData || null } });
            }, 3000); 
        }
    };


    useEffect(() => {
        if (location.state?.formData) {
            setFormData(location.state?.formData);
            if (location.state?.formData?.resumepdf) {
                setSelectedFile(location.state?.formData?.resumepdf);
            }
        }
        setErrors({});
    }, [location?.state]);

    return (
        <>
            <section className='CandidateInfo'>
                 <ToastContainer position="top-center" autoClose={1500} />
                <div >
                    <div className='header'>
                        Candidate Details
                    </div>
                    <div className='row'>
                        <div className='col-md-6'>
                            <div className="input-error">
                                <label className="small-headers mb-2">First Name</label>
                                <div className="input-group inputs">
                                    <input
                                        type="text"
                                        className="form-control "
                                        placeholder="First Name*"
                                        name="first_name"
                                        value={formData?.first_name || ""}
                                        onChange={handleChange}
                                    />
                                </div>
                                {errors.first_name && <span className="error_msg">{errors.first_name}</span>}
                            </div>
                            <div className="input-error">
                                <label className="small-headers mb-2">Position Applied For</label>
                                <div className="custom-dropdown inputs">
                                    <select
                                        className="custom-select"
                                        name="position_applied"
                                        onChange={handleChange}
                                        style={{
                                            borderRadius: "16px",
                                            border: "1px solid var(--text-20-stroke, #E7E6EA)",
                                        }}
                                        value={formData?.position_applied || ""}
                                    >
                                        <option value="">Position*</option>
                                        <option value="Mern Stack Developer">Mern Stack Developer</option>
                                        <option value="Java Developer">Java Developer</option>
                                        <option value=".Net Developer">.Net Developer</option>
                                        <option value="Fronted Developer">Fronted Developer</option>
                                        <option value="Ios Developer">Ios Developer</option>
                                        <option value="Software Engineer">Software Engineer</option>

                                    </select>
                                </div>
                                {errors.position_applied && <span className="error_msg">{errors.position_applied}</span>}
                            </div>
                            <div className="input-error">
                                <label className="small-headers mb-2">Experience in Years</label>

                                <div className="inputs">
                                    <input
                                        type="number"
                                        className="form-control"

                                        name="experience"
                                        value={formData?.experience || ""}
                                        onChange={handleChange}
                                        placeholder="Experience in Years* "

                                    />
                                </div>

                                {errors.experience && <span className="error_msg">{errors.experience}</span>}
                            </div>
                        </div>
                        <div className='col'>
                            <div className="input-error">
                                <label className="small-headers mb-2">Last Name</label>
                                <div className="input-group inputs">
                                    <input
                                        type="text"
                                        className="form-control "
                                        placeholder="Last Name*"
                                        name="last_name"
                                        value={formData?.last_name || ""}
                                        onChange={handleChange}
                                    />
                                </div>
                                {errors.last_name && <span className="error_msg">{errors.last_name}</span>}
                            </div>
                            <div className="input-error">
                                <label className="small-headers mb-2">Current Position</label>
                                <div className="input-group inputs">
                                    <input
                                        type="text"
                                        className="form-control "
                                        placeholder="Current Position*"
                                        name="current_position"
                                        value={formData?.current_position || ""}
                                        onChange={handleChange}
                                    />
                                </div>
                                {errors.current_position && <span className="error_msg">{errors.current_position}</span>}
                                {/* <span className="error_msg">{errors.school_name}</span> */}
                            </div>
                            <div className="input-error">
                                <div className="inputs">
                                    <label
                                        htmlFor="formFileMultiple"
                                        className="form-label small-headers"
                                    >
                                        Upload Resume
                                    </label>
                                    <div className="file-upload">

                                        {selectedFile ? (
                                            <>
                                                <div className="d-flex align-items-center">
                                                    <img src={uploadIcon} alt="pdf-icon" height={40} style={{ marginRight: 12 }} />
                                                    <div>
                                                        <div style={{ fontWeight: 600 }}>{selectedFile?.name}</div>
                                                        <div className="text-muted" style={{ fontSize: 13 }}>
                                                            {(selectedFile?.size / 1024).toFixed(1)} KB
                                                        </div>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        className="btn ms-auto"
                                                        style={{ float: "right" }}
                                                        onClick={deleteHandler}
                                                    >
                                                        <img src={DeleteIcon} alt="deleteIcon" />
                                                    </button>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <div onClick={imgClickHandler} style={{ cursor: "pointer" }} className='d-flex '>
                                                    <img src={uploadIcon} alt="upload-icon" height={40} />
                                                    <div className="">
                                                        <button
                                                            type="button"
                                                            className="btn"
                                                            onClick={imgClickHandler}
                                                        >
                                                            Upload
                                                        </button>
                                                    </div>
                                                </div>
                                            </>
                                        )}

                                        <input
                                            type="file"
                                            onChange={uploadHandler}
                                            accept="application/pdf"
                                            ref={inputRef}
                                            style={{ display: "none" }}
                                        />
                                    </div>
                                    {errors.resumepdf && <span className="error_msg">{errors.resumepdf}</span>}

                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row mt-4 mb-5">
                        <div className="col-md-6">
                            <div>
                                <div>
                                    <button
                                        type="button"
                                        className="btn cancel-btn"
                                        onClick={handleCancel}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div>
                                <button
                                    type="submit"
                                    className="btn add-btn"
                                    onClick={handleNext}
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default CandidateInfo