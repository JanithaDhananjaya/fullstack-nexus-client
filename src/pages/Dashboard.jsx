import {useAuth} from "../context/AuthContext.jsx";
import {useGetPostsQuery} from "../services/apiSlice.js";
import {useState} from "react";
import CreatePostModal from "../components/CreatePostModal.jsx";

const Dashboard = () => {
    const {user, logout} = useAuth();
    const {data: posts, isLoading, isError} = useGetPostsQuery();
    const [isModalOpen, setIsModalOpen] = useState(false);

    if (isLoading) return <div className='flex justify-center p-10'>Loading posts...</div>;

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}
            <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
                <h1 className="text-xl font-bold text-blue-600">Fullstack Nexus</h1>
                <div className="flex items-center gap-4">
                    <span className="text-gray-600">Hi, {user?.name}</span>
                    <button
                        onClick={logout}
                        className="text-sm bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1 rounded-md transition-colors"
                    >
                        Logout
                    </button>
                </div>
            </nav>

            {/* Content */}
            <main className="max-w-6xl mx-auto p-6">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800">Recent Posts</h2>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-shadow" onClick={() => setIsModalOpen(true)}>
                        + New Post
                    </button>
                </div>

                {isError && <p className="text-red-500">Error fetching posts. Please check your backend.</p>}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts?.data.map((post) => (
                        <div key={post.id}
                             className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex gap-2 mb-3">
                                {post.categories?.map((cat, index) => (
                                    <span key={index}
                                          className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase rounded">
                                        {cat.name}
                                    </span>
                                ))}
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">{post.title}</h3>
                            <p className="text-gray-600 text-sm line-clamp-3">{post.content}</p>
                            <div
                                className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center text-xs text-gray-400">
                                <span>By {post.author?.name || 'Unknown'}</span>
                                <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            <CreatePostModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}/>
        </div>
    )
};

export default Dashboard;