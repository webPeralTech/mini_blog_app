import mongoose from "mongoose";

const blogsSchema = new mongoose.Schema({
    title: {
        type: String,
    },
    content: {
        type: String,
    },
    username: {
        type: String,
    },
    tags: {
        type: [String],
    },
    createdAt: {
        type: Date,
        default: Date.now(),
    },
    // user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
})

const Blog = new mongoose.model('blog', blogsSchema);
export default Blog;