import { useParams, useNavigate } from "react-router-dom";
import UpcomingMovieInfo from "./UpcomingMovieInfo";

function UpcomingMovieInfoWrapper() {
  const { id } = useParams();
  const navigate = useNavigate();

  return <UpcomingMovieInfo movieId={id} onBack={() => navigate(-1)} />;
}

export default UpcomingMovieInfoWrapper; // ✅ default export
