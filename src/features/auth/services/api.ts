import  type  { SignUpFormInput } from "../components/sign-up-form";
import  type  { LoginFormInput } from "../components/login-form";
import axios from "axios";

// Create an axios instance with default headers
const api = axios.create({
    baseURL: "/api",
    headers: {  
        "Content-Type": "application/json"
    }
});

// Add request interceptor to include token
    
class AuthService {
    async login(data:LoginFormInput) {
        try {
            const response = await api.post("/login", data);
            return response.data;
        } catch (error) {
            console.error("Error during login:", error);
            throw error;
        }
    }

    async signUp(data: SignUpFormInput) {
        try {
            const response = await api.post("/signup", data);
            return response.data;
        } catch (error) {
            console.error("Error during sign-up:", error);
            throw error;
        }
    }

    async getMe() {
        try {
            const response = await api.get("/me");
            return response.data;
        } catch (error) {
            console.error("Error fetching user:", error);
            throw error;
        }
    }
}

export default new AuthService();
