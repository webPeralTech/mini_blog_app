import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import API from "../api";

const AddBlogModal = ({ fetchBlogs }) => {
    const [loading, setloading] = useState(false);

    const initialValues = {
        title: "",
        content: "",
        tags: ""
    };

    const validationSchema = Yup.object({
        title: Yup.string()
            .min(5, "Title must be at least 5 characters")
            .required("Title is required"),

        content: Yup.string()
            .min(20, "Content must be at least 20 characters")
            .required("Content is required"),

        tags: Yup.string()
            .required("Tags are required")
    });

    const handleSubmit = async (values, { resetForm }) => {
        // Format data
        const formattedData = {
            ...values,
            tags: values.tags.split(",").map(tag => tag.trim())
        };
        resetForm();

        try {
            setloading(true);
            const response = await API.post("/v1/blogs", formattedData);
            if (response.status === 201) {
                setloading(false);
                // Close the modal programmatically
                const modalElement = document.getElementById("close_modal");
                modalElement.click();
                fetchBlogs();
            };

        } catch (error) {
            setloading(false);
            alert("Failed to add blog. Please try again.");
        }
    };
    return (
        <div
            className="modal fade"
            id="addBlogModal"
            tabIndex="-1"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content shadow-lg border-0 rounded-4">

                    <div className="modal-header bg-primary text-white rounded-top">
                        <h5 className="modal-title">Add New Blog</h5>
                        <button
                            type="button"
                            className="btn-close btn-close-white"
                            data-bs-dismiss="modal"
                        ></button>
                    </div>

                    <Formik
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                        onSubmit={handleSubmit}
                    >
                        <Form>

                            <div className="modal-body p-4">

                                {/* Title */}
                                <div className="mb-4">
                                    <label className="form-label fw-semibold text-start">Title</label>
                                    <Field
                                        type="text"
                                        name="title"
                                        className="form-control form-control-lg shadow-sm"
                                        placeholder="Enter blog title"
                                    />
                                    <div className="text-danger mt-1">
                                        <ErrorMessage name="title" />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="mb-4">
                                    <label className="form-label fw-semibold text-start">Content</label>
                                    <Field
                                        as="textarea"
                                        name="content"
                                        className="form-control form-control-lg shadow-sm"
                                        rows="5"
                                        placeholder="Write your blog content here..."
                                    />
                                    <div className="text-danger mt-1">
                                        <ErrorMessage name="content" />
                                    </div>
                                </div>

                                {/* Tags */}
                                <div className="mb-4">
                                    <label className="form-label fw-semibold text-start">Tags</label>
                                    <Field
                                        type="text"
                                        name="tags"
                                        className="form-control form-control-lg shadow-sm"
                                        placeholder="react, javascript, web"
                                    />
                                    <div className="text-danger mt-1">
                                        <ErrorMessage name="tags" />
                                    </div>
                                </div>

                            </div>

                            <div className="modal-footer border-0 px-4 pb-4">
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary rounded-pill"
                                    data-bs-dismiss="modal"
                                    disabled={loading}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-success rounded-pill px-4"
                                    disabled={loading}
                                >
                                    {loading ? "Please wait.." : "Save Blog"}
                                </button>
                            </div>

                        </Form>
                    </Formik>
                </div>
            </div>
        </div>
    );
}

export default AddBlogModal;