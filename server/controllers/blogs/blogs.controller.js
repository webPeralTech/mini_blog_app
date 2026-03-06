import Blog from "../../models/blogs/blogs.model.js";
import { sendResponse } from "../../utils.js";

export const getAllBlogs = async (req, res) => {
    try {
        const { search, page = 1, limit = 10 } = req.query;

        const offset = (page - 1) * limit;

        const query = {};

        if (search) {
            const regex = new RegExp(search, "i");
            query.$or = [
                { title: regex },
                { tags: { $in: [regex] } }
            ];
        }
        // Count total documents matching query
        const totalDocs = await Blog.countDocuments(query);
        const totalPages = Math.ceil(totalDocs / limit);
        const blogs = await Blog.find(query).skip(offset).limit(limit);
        sendResponse(res, true, "Blogs fetched!", 200, {
            blogs,
            totalPages,
            page: parseInt(page),
        });
    } catch (error) {
        console.log(error);
        sendResponse(res, false, "Failed to fetch blogs", 499);
    }
}

export const createBlog = async (req, res) => {
    try {
        const { title, content, username, tags } = req.body;

        if (!title || !content || !tags) {
            sendResponse(res, false, "Title content and tags are required for create blog!", 499);
        }

        const blog = await Blog.create({
            title, content, username, tags,
            // user: req.user._id
        })

        sendResponse(res, true, "Blog created!", 201, { blog });
    } catch (error) {
        console.log(error);
        sendResponse(res, false, "Failed to fetch blogs", 499);
    }
}

export const deleteBlog = async (req, res) => {
    try {
        const post = await Blog.findById(req.params.id);
        if (!post) return res.status(404).json({ error: 'Blog not found' });

        // ** only owner can delete **

        // if (post.user.toString() !== req.user._id.toString()) {
        //     return res.status(403).json({ error: 'You can only delete your own blogs' });
        // }

        await post.remove();
        sendResponse(res, true, "Blog deleled!", 201, { post });
    } catch (error) {
        console.log(error);
        sendResponse(res, false, "Failed to fetch blogs", 499);
    }
}