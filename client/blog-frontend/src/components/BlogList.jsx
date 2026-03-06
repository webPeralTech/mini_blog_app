import React, { useEffect, useState } from "react";

const BlogList = ({
    blogs = [],
    currentPage,
    totalPages,
    onPageChange,
    onDelete,
    onSearch,
    search,
    setSearch
}) => {
    const handleSearchClick = () => {
        onSearch(search); // call API with current search
    };

    return (
        <div className="container mt-4">

            {/* Search */}
            <div className="mb-3">
                <div className="input-group mb-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search title or tags..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleSearchClick(); // optional Enter key search
                        }}
                    />
                    <button className="btn btn-primary" onClick={handleSearchClick}>
                        Search
                    </button>
                </div>
            </div>

            {/* Blog List */}
            {blogs.length === 0 ? (
                <div className="text-center text-muted">
                    No blogs found
                </div>
            ) : (
                blogs?.map((blog) => (
                    <div key={blog?._id} className="card mb-3 shadow-sm">

                        <div className="card-body">

                            {/* Title */}
                            <h4>{blog.title}</h4>

                            {/* Author + Date */}
                            <div className="text-muted mb-2">
                                By <strong>{blog.username || "Admin"}</strong> •{" "}
                                {new Date(blog.createdAt).toLocaleDateString()}
                            </div>

                            {/* Content */}
                            <p>{blog.content}</p>

                            {/* Tags */}
                            <div className="mb-2">
                                {blog.tags.map((tag, i) => (
                                    <span
                                        key={i}
                                        className="badge bg-primary me-2"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Delete */}
                            <div className="d-flex justify-content-end">
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => onDelete(blog._id)}
                                >
                                    Delete
                                </button>
                            </div>

                        </div>
                    </div>
                ))
            )}

            {/* Pagination */}
            <nav>
                <ul className="pagination justify-content-center">

                    {Array.from({ length: totalPages }, (_, i) => (
                        <li
                            key={i}
                            className={`page-item ${currentPage === i + 1 ? "active" : ""
                                }`}
                        >
                            <button
                                className="page-link"
                                onClick={() => onPageChange(i + 1)}
                            >
                                {i + 1}
                            </button>
                        </li>
                    ))}

                </ul>
            </nav>

        </div>
    );
};

export default BlogList;