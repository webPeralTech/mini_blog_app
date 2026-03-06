import { useContext, useState } from 'react'
import './App.css'
import BlogList from './components/BlogList.jsx';
import API from './api.js';
import { useEffect } from 'react';
import AddBlogModal from './components/BlogForm.jsx';
import { ThemeContext } from './ThemeContext.jsx';

function App() {
  // ** States **
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // theme toggling 
  const { theme, toggleTheme } = useContext(ThemeContext);

  // functio for fetching blogs
  const fetchBlogs = async (page = 1, search = "") => {
    try {
      setLoading(true);

      const res = await API.get("/v1/blogs", {
        params: { page, search }
      });
      console.log(res);

      setData(res.data.data.blogs);
      setTotalPages(res.data.data.totalPages);
      setCurrentPage(res.data.data.page);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // calling function for data 
  useEffect(() => {
    fetchBlogs();
  }, []);


  // search 
  const handleSearch = (value) => {
    fetchBlogs(1, value); // reset to first page on new search
  };

  // delete blog
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this blog?");

    if (!confirmDelete) return;

    try {
      await API.delete(`/v1/blogs/${id}`);
      fetchBlogs(currentPage);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <h1>Blog Management</h1>
      <div className="d-flex justify-content-end gap-2">
        {/* <input className='form-control' type="text" placeholder='Search title or tags' height={10} width={"20px"} /> */}
        <button className="btn btn-outline-primary" onClick={toggleTheme}>
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
        <button className="btn btn-success h-10" data-bs-toggle="modal"
          data-bs-target="#addBlogModal" id='close_modal'>+ Add Blog</button>
      </div>
      <div className='mt-3'>
        {loading ? (
          <div className='text-center'>
            <div className="spinner-border" role="status">
            </div>
          </div>
        ) : (
          <BlogList
            blogs={data}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => fetchBlogs(page)}
            onSearch={handleSearch}
            onDelete={handleDelete}
            search={search}
            setSearch={setSearch}
          />
        )}
      </div>
      <AddBlogModal
        fetchBlogs={fetchBlogs} />
    </>
  )
}

export default App
