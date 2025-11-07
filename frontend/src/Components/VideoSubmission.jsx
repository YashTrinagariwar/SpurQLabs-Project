import { useRef, useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const MAX_DURATION = 90;

const VideoSubmission = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const formData = location.state?.formData || {};
  const [videoData, setVideoData] = useState(location.state?.videoData || null);
  const [recording, setRecording] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [mediaStream, setMediaStream] = useState(null);
  const videoRef = useRef(null);
  const chunks = useRef([]);
  const timerRef = useRef(null);
  const timeoutRef = useRef(null);


  const stopStream = () => {
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop());
      setMediaStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };


  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      setMediaStream(stream);
      chunks.current = [];
      setElapsedTime(0);
      setRecording(true);
      setVideoData(null);

      const recorder = new MediaRecorder(stream);
      setMediaRecorder(recorder);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.muted = true;

        setTimeout(() => {
          if (videoRef.current && videoRef.current.srcObject) {
            videoRef.current.play().catch(() => { });
          }
        }, 100);
      }

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.current.push(e.data);
      };

      recorder.onstop = () => {
        clearInterval(timerRef.current);
        clearTimeout(timeoutRef.current);

        const blob = new Blob(chunks.current, { type: "video/webm" });
        const videoURL = URL.createObjectURL(blob);
        setVideoData({ blob, videoURL, duration: elapsedTime });


        if (stream) {
          stream.getTracks().forEach((track) => track.stop());
          setMediaStream(null);
        }
        if (videoRef.current) videoRef.current.srcObject = null;

        toast.success("Recording saved!");
      };

      recorder.start();

      timerRef.current = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);


      timeoutRef.current = setTimeout(() => {
        if (recorder.state !== "inactive") {
          recorder.stop(); 
          setRecording(false);
          toast.error("Recording stopped — 90 second limit reached!");
        }
      }, MAX_DURATION * 1000);

    } catch (err) {
      toast.error("Please allow camera and microphone access.");
    }
  };

  const stopRecording = () => {
    clearInterval(timerRef.current);
    clearTimeout(timeoutRef.current);
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
    }
    setRecording(false);
  };

  const handleReRecord = async () => {
    stopStream();
    setVideoData(null);
    setElapsedTime(0);
    setRecording(false);
    toast.info("Re-recording started...");
    await startRecording();
  };

  const handleSubmit = () => {
    if (!videoData) {
      toast.error("Please record your video first!");
      return;
    }
    if (videoData.duration > MAX_DURATION) {
      toast.error("Video exceeds 90 seconds!");
      return;
    }
    stopStream();
    navigate("/review", { state: { formData, videoData } });
  };

  const handleCancel = () => {
    stopStream();
    navigate("/", { state: { formData, videoData } });
  };

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      clearTimeout(timeoutRef.current);
      if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
      }
      stopStream();
    };
  }, []);

  return (
    <div className="container py-4 text-center">
      <ToastContainer position="top-center" autoClose={1500} />
      <div className="header mb-3">Record a Short Intro</div>

      <div className="row">
        <div className="col-md-4">
          <p className="text-muted mb-4">
            Please record a short video (maximum 90 seconds) covering the following points:
          </p>
          <ul className="text-start d-inline-block mb-4">
            <li>Brief introduction about yourself</li>
            <li>Why are you interested in this position?</li>
            <li>Highlight your relevant experience</li>
            <li>Your long-term career goals</li>
          </ul>
          <div className="mb-3 mt-5">
            {!recording && !videoData && (
              <button onClick={startRecording} className="btn btn-primary me-2">
                Start Recording
              </button>
            )}
            {recording && (
              <button onClick={stopRecording} className="btn btn-danger me-2">
                Stop
              </button>
            )}
            {!recording && videoData && (
              <button onClick={handleReRecord} className="btn btn-warning me-2">
                Re-record
              </button>
            )}

            <div className="mt-3">
              {recording && (
                <h5 className="text-danger fw-bold mb-3">
                  Recording... {elapsedTime}s / {MAX_DURATION}s
                </h5>
              )}
            </div>
          </div>
        </div>
        <div className="col-md-8">
          <div className="mb-3">
            {!videoData ? (
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                style={{ width: "80%", height: "427px", borderRadius: "10px", background: "#000" }}
              />
            ) : (
              <video
                src={videoData.videoURL}
                controls
                style={{ width: "80%", height: "427px", borderRadius: "10px", background: "#000" }}
              />
            )}
          </div>


        </div>

      </div>
      <div className="d-flex justify-content-center">


        <div className="row mt-4 mb-5 w-75">
          <div className="col">
            <div>
              <button onClick={handleCancel} className="btn cancel-btn">
                Cancel
              </button>
            </div>

          </div>
          <div className="col">
            <div>
              <button onClick={handleSubmit} className="btn add-btn" disabled={recording}>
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

export default VideoSubmission;
