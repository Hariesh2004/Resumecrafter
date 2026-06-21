import React from 'react';
import { Plus, Trash2, FolderGit2 } from 'lucide-react';

const Projects = ({ projectsList, onChange }) => {
  const handleItemChange = (id, field, value) => {
    const updated = projectsList.map(item => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    onChange(updated);
  };

  const handleAdd = () => {
    const newItem = {
      id: `proj-${Date.now()}`,
      name: '',
      description: '',
      technologies: '',
      github: ''
    };
    onChange([...projectsList, newItem]);
  };

  const handleRemove = (id) => {
    const filtered = projectsList.filter(item => item.id !== id);
    onChange(filtered);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <FolderGit2 className="w-5 h-5 text-indigo-500" />
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Projects</h3>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-sm hover:shadow transition-all duration-200"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Project
        </button>
      </div>

      {projectsList.length === 0 ? (
        <div className="text-center py-6 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
          <p className="text-xs text-gray-400 dark:text-gray-600">No projects added yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {projectsList.map((proj, index) => (
            <div 
              key={proj.id} 
              className="p-4 bg-gray-50 dark:bg-gray-900 border border-gray-105 dark:border-gray-850 rounded-xl relative group transition-all duration-300 hover:border-gray-250 dark:hover:border-gray-700"
            >
              <button
                type="button"
                onClick={() => handleRemove(proj.id)}
                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                title="Remove Project"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-2 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Project #{index + 1}
                </div>

                {/* Project Name */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Project Name</label>
                  <input
                    type="text"
                    value={proj.name || ''}
                    onChange={(e) => handleItemChange(proj.id, 'name', e.target.value)}
                    placeholder="ResumeCraft Builder"
                    className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 transition-all-300"
                  />
                </div>

                {/* GitHub Link */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">GitHub Link</label>
                  <input
                    type="url"
                    value={proj.github || ''}
                    onChange={(e) => handleItemChange(proj.id, 'github', e.target.value)}
                    placeholder="https://github.com/username/project"
                    className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 transition-all-300"
                  />
                </div>

                {/* Technologies Used */}
                <div className="col-span-2 space-y-1">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Technologies (Comma separated)</label>
                  <input
                    type="text"
                    value={proj.technologies || ''}
                    onChange={(e) => handleItemChange(proj.id, 'technologies', e.target.value)}
                    placeholder="React, Tailwind CSS, jsPDF, html2canvas"
                    className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 transition-all-300"
                  />
                </div>

                {/* Description */}
                <div className="col-span-2 space-y-1">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Description</label>
                  <textarea
                    value={proj.description || ''}
                    onChange={(e) => handleItemChange(proj.id, 'description', e.target.value)}
                    placeholder="Provide a short overview of the project, features, and your role..."
                    rows={3}
                    className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-indigo-500 transition-all-300 resize-y"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects;
