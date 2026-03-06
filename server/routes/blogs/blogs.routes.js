import { Router } from "express";
import * as blogsController from "../../controllers/blogs/blogs.controller.js";

const router = Router();

/**
 * Get All Blogs
 * @ Route : /api/v1/blogs
 * @ Method  : GET
 * =======================
 * Create Blog
 * @ Route : /api/v1/blogs
 * @ Method : POST
 */
router.route("/")
    .get(blogsController.getAllBlogs)
    .post(blogsController.createBlog);

/**
 * Get All Blogs
 * @ Route : /api/v1/blogs/:id
 * @ Method  : DELETE
 */
router.route("/:id")
    .delete(blogsController.deleteBlog);

export default router;