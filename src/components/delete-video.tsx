import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { VideoContract } from "../contracts/VideoContract";

export function DeleteVideo() {

  const [video, setVideo] = useState<VideoContract>();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    axios.get(`http://127.0.0.1:5050/get-video/${id}`)
      .then(res => setVideo(res.data[0]));
  }, []);

  function handleDelete() {
    axios.delete(`http://127.0.0.1:5050/delete-video/${id}`)
      .then(() => {
        alert("Video Deleted");
        navigate('/admin-dashboard');
      })
  }

  if (!video) return <div>Loading...</div>

  return (
    <div>
      <h2>Delete Video</h2>
      <h4>Are you sure?</h4>
      <dl>
        <dt>Title</dt>
        <dd>{video.title}</dd>
        <dt>Preview</dt>
        <dd><iframe src={video.url} width={300} height={200}></iframe></dd>
      </dl>
      <button onClick={handleDelete} className="btn btn-danger">Yes</button>
      <Link to="/admin-dashboard" className="btn btn-warning mx-2">No</Link>
    </div>
  )
}