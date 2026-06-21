import React from 'react';
import { Plus, Trash2, Briefcase } from 'lucide-react';

const Experience = ({ experienceList, onChange }) => {
  const handleItemChange = (id, field, value) => {
    const updated = experienceList.map(item => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    onChange(updated);
  };

  const handleAdd = () => {
    const newItem = {
      id: `exp-${Date.now()}`,
      company: '',
      role: '',
      duration: '',
      responsibilities: ''
    };
    onChange([...experienceList, newItem]);
  };

  const handleRemove = (id) => {
    const filtered = experienceList.filter(item => item.id !== id);
    onChange(filtered);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-indigo-500" />
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Work Experience</h3>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-sm hover:shadow transition-all duration-200"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Experience
        </button>
      </div>

      {experienceList.length === 0 ? (
        <div className="text-center py-6 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
          <p className="text-xs text-gray-400 dark:text-gray-600">No work experiences added yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {experienceList.map((exp, index) => (
            <div 
              key={exp.id} 
              className="p-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-850 rounded-xl relative group transition-all duration-300 hover:border-gray-250 dark:hover:border-gray-700"
            >
              <button
                type="button"
                onClick={() => handleRemove(exp.id)}
                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                title="Remove Experience"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-2 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Experience #{index + 1}
                </div>

                {/* Company Name */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Company Name</label>
                  <input
                    type="text"
                    value={exp.company || ''}
                    onChange={(e) => handleItemChange(exp.id, 'company', e.target.value)}
                    placeholder="Digital Heroes Co."
                    className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 transition-all-300"
                  />
                </div>

                {/* Role */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Role / Job Title</label>
                  <input
                    type="text"
                    value={exp.role || ''}
                    onChange={(e) => handleItemChange(exp.id, 'role', e.target.value)}
                    placeholder="Lead Frontend Engineer"
                    className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 transition-all-300"
                  />
                </div>

                {/* Duration */}
                <div className="col-span-2 space-y-1">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Duration (e.g. Jan 2022 - Present)</label>
                  <input
                    type="text"
                    value={exp.duration || ''}
                    onChange={(e) => handleItemChange(exp.id, 'duration', e.target.value)}
                    placeholder="June 2022 - Present"
                    className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 transition-all-300"
                  />
                </div>

                {/* Responsibilities */}
                <div className="col-span-2 space-y-1">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Responsibilities</label>
                  <textarea
                    value={exp.responsibilities || ''}
                    onChange={(e) => handleItemChange(exp.id, 'responsibilities', e.target.value)}
                    placeholder="• Developed responsive React web applications...&#10;• Led design discussions...&#10;• Optimized page loads by 35%..."
                    rows={4}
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

export default Experience;
