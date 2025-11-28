'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Trash2, Plus, LogOut, Edit2, Check, X, GripVertical } from 'lucide-react';

export default function AdminDashboard() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newProject, setNewProject] = useState({ vimeoId: '', title: '' });
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState('');
    const [draggedItem, setDraggedItem] = useState(null);
    const router = useRouter();

    useEffect(() => {
        checkAuth();
        fetchProjects();
    }, []);

    async function checkAuth() {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
            router.push('/admin');
        }
    }

    async function fetchProjects() {
        try {
            const { data, error } = await supabase
                .from('projects')
                .select('*')
                .order('display_order', { ascending: true });

            if (error) throw error;
            setProjects(data);
        } catch (error) {
            console.error('Error fetching projects:', error);
        } finally {
            setLoading(false);
        }
    }

    async function handleAddProject(e) {
        e.preventDefault();

        try {
            const maxOrder = Math.max(...projects.map(p => p.display_order), 0);

            const { error } = await supabase
                .from('projects')
                .insert([{
                    vimeo_id: newProject.vimeoId,
                    title: newProject.title,
                    display_order: maxOrder + 1
                }]);

            if (error) throw error;

            setNewProject({ vimeoId: '', title: '' });
            setShowAddForm(false);
            fetchProjects();
        } catch (error) {
            console.error('Error adding project:', error);
            alert('Failed to add project');
        }
    }

    async function handleDeleteProject(id) {
        if (!confirm('Are you sure you want to delete this project?')) return;

        try {
            const { error } = await supabase
                .from('projects')
                .delete()
                .eq('id', id);

            if (error) throw error;
            fetchProjects();
        } catch (error) {
            console.error('Error deleting project:', error);
            alert('Failed to delete project');
        }
    }

    async function handleUpdateTitle(id) {
        if (!editTitle.trim()) {
            setEditingId(null);
            return;
        }

        try {
            const { error } = await supabase
                .from('projects')
                .update({ title: editTitle })
                .eq('id', id);

            if (error) throw error;

            setEditingId(null);
            fetchProjects();
        } catch (error) {
            console.error('Error updating title:', error);
            alert('Failed to update title');
        }
    }

    function startEdit(project) {
        setEditingId(project.id);
        setEditTitle(project.title);
    }

    function cancelEdit() {
        setEditingId(null);
        setEditTitle('');
    }

    // Drag and drop handlers
    function handleDragStart(e, index) {
        setDraggedItem(index);
        e.dataTransfer.effectAllowed = 'move';
    }

    function handleDragOver(e, index) {
        e.preventDefault();

        if (draggedItem === null || draggedItem === index) return;

        const newProjects = [...projects];
        const draggedProject = newProjects[draggedItem];

        // Remove from old position
        newProjects.splice(draggedItem, 1);
        // Insert at new position
        newProjects.splice(index, 0, draggedProject);

        setProjects(newProjects);
        setDraggedItem(index);
    }

    async function handleDragEnd() {
        if (draggedItem === null) return;

        try {
            // Update display_order for all projects
            const updates = projects.map((project, index) =>
                supabase
                    .from('projects')
                    .update({ display_order: index + 1 })
                    .eq('id', project.id)
            );

            await Promise.all(updates);
            setDraggedItem(null);
            fetchProjects();
        } catch (error) {
            console.error('Error updating order:', error);
            alert('Failed to update order');
            fetchProjects(); // Reload to reset
        }
    }

    async function handleLogout() {
        await supabase.auth.signOut();
        router.push('/admin');
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-black">
                <p className="text-white">Loading...</p>
            </div>
        );
    }

    return (
        <div className=" min-h-screen bg-black pt-40 pb-30">
            <div className="max-w-[768px] mx-auto px-4">
                {/* Header */}
                <div className="flex justify-between items-start mb-8">
                    <div>
                        <h1 className="font-oswald font-bold text-white text-2xl tracking-wide mb-2">
                            ADMIN DASHBOARD
                        </h1>
                        <p className="text-[#CECECE] text-sm">
                            Manage your portfolio projects
                        </p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded transition-colors"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>

                {/* Add Project Button */}
                {!showAddForm && (
                    <button
                        onClick={() => setShowAddForm(true)}
                        className="flex items-center gap-2 px-3 py-2 bg-white text-black rounded font-medium hover:bg-[#CECECE] transition-colors mb-8"
                    >
                        <Plus size={20} />
                        Add New Project
                    </button>
                )}

                {/* Add Project Form */}
                {showAddForm && (
                    <form onSubmit={handleAddProject} className="bg-white/5 border border-white/10 rounded-lg p-6 mb-8">
                        <h2 className="text-white text-xl font-medium mb-4">Add New Project</h2>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-[#CECECE] text-sm mb-2">
                                    Vimeo ID
                                </label>
                                <input
                                    type="text"
                                    value={newProject.vimeoId}
                                    onChange={(e) => setNewProject({ ...newProject, vimeoId: e.target.value })}
                                    placeholder="e.g., 1137532375"
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded text-white focus:outline-none focus:border-white/30 transition-colors"
                                    required
                                />
                                <p className="text-[#CECECE] text-xs mt-1">
                                    Find this in your Vimeo URL: vimeo.com/[ID]
                                </p>
                            </div>

                            <div>
                                <label className="block text-[#CECECE] text-sm mb-2">
                                    Project Title
                                </label>
                                <input
                                    type="text"
                                    value={newProject.title}
                                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                                    placeholder="e.g., BRAND NAME | PROJECT NAME"
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded text-white focus:outline-none focus:border-white/30 transition-colors"
                                    required
                                />
                            </div>

                            <div className="flex gap-3">
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-white text-black rounded font-medium hover:bg-[#CECECE] transition-colors"
                                >
                                    Add Project
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowAddForm(false);
                                        setNewProject({ vimeoId: '', title: '' });
                                    }}
                                    className="px-6 py-2 bg-white/5 text-white rounded hover:bg-white/10 transition-colors"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </form>
                )}

                {/* Projects List */}
                <div className="space-y-4">
                    <h2 className="text-white text-xl font-medium mb-4">
                        Current Projects ({projects.length})
                    </h2>
                    <p className="text-[#CECECE] text-sm mb-6">
                        💡 Drag projects to reorder them
                    </p>

                    {projects.map((project, index) => (
                        <div
                            key={project.id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, index)}
                            onDragOver={(e) => handleDragOver(e, index)}
                            onDragEnd={handleDragEnd}
                            className={`bg-white/5 border border-white/10 rounded-lg p-6 flex items-center justify-between hover:bg-white/10 transition-colors cursor-move ${draggedItem === index ? 'opacity-50' : ''
                                }`}
                        >
                            <div className="flex items-center gap-6 flex-1">
                                {/* Drag Handle */}
                                <div className="text-[#CECECE] cursor-grab active:cursor-grabbing">
                                    <GripVertical size={20} />
                                </div>

                                {/* Video Preview */}
                                <div className="w-32 aspect-video bg-black rounded overflow-hidden flex-shrink-0">
                                    <iframe
                                        src={`https://player.vimeo.com/video/${project.vimeo_id}?background=1&muted=1`}
                                        className="w-full h-full"
                                        title={project.title}
                                    />
                                </div>

                                {/* Project Info */}
                                <div className="flex-1">
                                    {editingId === project.id ? (
                                        // Edit Mode
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="text"
                                                value={editTitle}
                                                onChange={(e) => setEditTitle(e.target.value)}
                                                className="flex-1 px-3 py-2 bg-white/5 border border-white/20 rounded text-white focus:outline-none focus:border-white/40"
                                                autoFocus
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') handleUpdateTitle(project.id);
                                                    if (e.key === 'Escape') cancelEdit();
                                                }}
                                            />
                                            <button
                                                onClick={() => handleUpdateTitle(project.id)}
                                                className="p-2 text-green-400 hover:text-green-300 hover:bg-green-500/10 rounded transition-colors"
                                                title="Save"
                                            >
                                                <Check size={18} />
                                            </button>
                                            <button
                                                onClick={cancelEdit}
                                                className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded transition-colors"
                                                title="Cancel"
                                            >
                                                <X size={18} />
                                            </button>
                                        </div>
                                    ) : (
                                        // View Mode
                                        <div className="flex items-center gap-3">
                                            <div className="flex-1">
                                                <h3 className="text-white font-medium mb-1">
                                                    {project.title}
                                                </h3>
                                                <p className="text-[#CECECE] text-sm">
                                                    Vimeo ID: {project.vimeo_id}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => startEdit(project)}
                                                className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded transition-colors"
                                                title="Edit title"
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Delete Button */}
                            <button
                                onClick={() => handleDeleteProject(project.id)}
                                className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded transition-colors"
                                title="Delete project"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))}
                </div>

                {projects.length === 0 && (
                    <div className="text-center py-12 text-[#CECECE]">
                        No projects yet. Add your first project above.
                    </div>
                )}
            </div>
        </div>
    );
}