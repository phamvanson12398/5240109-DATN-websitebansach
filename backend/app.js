import express from 'express';
import user from './routes/userRoutes.js'
import cookieParser from 'cookie-parser';

const app = express();


// middleware
app.use(express.json()); // để đọc dữ liệu dạng json từ client gửi lên
app.use(cookieParser()); // 

// routes 
app.use("/api/v1", user); // sử dụng middleware xử lý lỗi
export default app;
