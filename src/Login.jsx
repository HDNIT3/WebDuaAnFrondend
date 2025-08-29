import { Link } from "react-router-dom";
import "./App.css";

export default function Login() {
    return (
        <div className="login-container">
            <h2>Login Page</h2>
            <p>Đây là trang đăng nhập.</p>
            // code form đăng nhập
            
            <Link to="/home">
                <button>Đăng Nhập</button>
            </Link>
        </div>
    );
}
