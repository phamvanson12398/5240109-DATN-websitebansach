import express from 'express';
import { registerUser, loginUser, logout, requestPasswordReset, resetPassword, getUserDetails, updatePassword, updateProfile, getUsersList, getSingleUser, updateUserRole, deleteProfile} from '../controllers/userController.js';

const router = express.Router();

router.route("/register").post(registerUser)
router.route("/password/forgot").post(requestPasswordReset)
router.route("/reset/:token").post(resetPassword)
router.route("/password/update").post( updatePassword)
router.route("/profile/update").post( updateProfile)
router.route("/admin/users/:id")







export default router;