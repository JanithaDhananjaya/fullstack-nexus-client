import { useAuth } from "../context/AuthContext.jsx";
import { useGetPostsQuery } from "../services/apiSlice.js";
import { useState, useCallback } from "react";
import CreatePostModal from "../components/CreatePostModal.jsx";
import { Grid } from "react-window";

const Dashboard = () => {
    const { user, logout } = useAuth();
    const { data: posts, isLoading, isError } = useGetPostsQuery();
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Safety check: ensure posts and posts.data exist
    const postArray = posts?.data || [];
    const columnCount = 3;
    const rowCount = Math.ceil(postArray.length / columnCount) || 0;

    const Cell = useCallback(({ columnIndex, rowIndex, style }) => {
        const postIndex = rowIndex * columnCount + columnIndex;
        const post = postArray[postIndex];

        if (!post) return null;

        return (
            <div style={{ ...style, padding: '12px' }}>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full hover:shadow-md transition-shadow">
                    <div className="flex gap-2 mb-3">
                        {post.categories?.length > 0 && post.categories?.map((cat, index) => (
                            <span key={index} className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase rounded">
                                {cat.name}
                            </span>
                        ))}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">{post.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-3">{post.content}</p>
                    <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center text-xs text-gray-400">
                        <span>By {post.author?.name || 'Unknown'}</span>
                        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    </div>
                </div>
            </div>
        );
    }, [postArray, columnCount]);

    if (isLoading) return <div className='flex justify-center p-10 font-medium text-gray-600'>Loading your feed...</div>;

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}
            <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold">N</span>
                    </div>
                    <h1 className="text-xl font-bold text-gray-800">Fullstack <span className="text-blue-600">Nexus</span></h1>
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                    </div>
                    <button
                        onClick={logout}
                        className="text-sm bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-600 px-4 py-2 rounded-lg transition-all font-medium"
                    >
                        Logout
                    </button>
                </div>
            </nav>

            {/* Content */}
            <main className="max-w-7xl mx-auto p-6">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Recent Posts</h2>
                        <p className="text-gray-500">Stay updated with the latest from the community</p>
                    </div>
                    <button
                        className="bg-blue-600 text-white px-6 py-2.5 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 font-semibold flex items-center gap-2"
                        onClick={() => setIsModalOpen(true)}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        New Post
                    </button>
                </div>

                {isError && (
                    <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl mb-6">
                        Error fetching posts. Please verify that your backend server is running.
                    </div>
                )}

                {!isLoading && postArray.length === 0 && !isError && (
                    <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
                        <p className="text-gray-400">No posts found. Start by creating the first one!</p>
                    </div>
                )}

                <div className="w-full flex justify-center bg-white/50 backdrop-blur-sm rounded-2xl border border-gray-100 overflow-hidden shadow-inner">
                    <Grid
                        columnCount={columnCount}
                        columnWidth={380} // Slightly narrower to fit better
                        rowCount={rowCount}
                        rowHeight={320} // Slightly taller for padding
                        style={{
                            height: 700,
                            width: '100%', // Use full width
                            maxWidth: 1140, // Max width for 3 columns (380*3)
                            overflowX: 'hidden', // Prevent horizontal scrolling
                            outline: 'none'
                        }}
                        cellComponent={Cell}
                        cellProps={{}}
                    />
                </div>
            </main>
            <CreatePostModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    )
};

export default Dashboard;