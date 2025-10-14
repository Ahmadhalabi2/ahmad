import { useNavigate } from "react-router";
import { appRoutes } from "../../routes";
import './style.css';
import { Link } from 'react-router-dom';


function NotFoundPage() {
    const navigate = useNavigate()
    return (
        
        <div className="not-found-container">
              <nav className="breadcrumb">
                          <Link to="/home">Home</Link> / <span>NotFoundPage</span>
                        </nav>
            <h1 className="error-title">404 Not Found</h1>
            <p className="error-subtitle">Your visited page not found. You may go home page.</p>
            <button className="back-button" onClick={() => navigate(appRoutes.home)}>Back to home page</button>
        </div>
    )
}

export default NotFoundPage;