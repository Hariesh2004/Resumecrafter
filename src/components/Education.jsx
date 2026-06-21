import React from 'react';
import { Plus, Trash2, GraduationCap } from 'lucide-react';

const Education = ({ educationList, onChange }) => {
  const handleItemChange = (id, field, value) => {
    const updated = educationList.map(item => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    onChange(updated);
  };

  const handleAdd = () => {
    const newItem = {
      id: `edu-${Date.now()}`,
      degree: '',
      school: '',
      year: '',
      gpa: ''
    };
    onChange([...educationList, newItem]);
  };

  const handleRemove = (id) => {
    const filtered = educationList.filter(item => item.id !== id);
    onChange(filtered);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-indigo-500" />
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Education Details</h3>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-sm hover:shadow transition-all duration-200"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Education
        </button>
      </div>

      {educationList.length === 0 ? (
        <div className="text-center py-6 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
          <p className="text-xs text-gray-400 dark:text-gray-600">No education entries added yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {educationList.map((edu, index) => (
            <div 
              key={edu.id} 
              className="p-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-850 rounded-xl relative group transition-all duration-300 hover:border-gray-250 dark:hover:border-gray-700"
            >
              <button
                type="button"
                onClick={() => handleRemove(edu.id)}
                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                title="Remove Education"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-2 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Education #{index + 1}
                </div>

                {/* Degree */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Degree / Qualification</label>
                  <input
                    type="text"
                    value={edu.degree || ''}
                    onChange={(e) => handleItemChange(edu.id, 'degree', e.target.value)}
                    placeholder="B.S. in Computer Science"
                    className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 transition-all-300"
                  />
                </div>

                {/* School */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">College / University</label>
                  <input
                    type="text"
                    value={edu.school || ''}
                    onChange={(e) => handleItemChange(edu.id, 'school', e.target.value)}
                    placeholder="Stanford University"
                    className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 transition-all-300"
                  />
                </div>

                {/* Year */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Duration (Year / Range)</label>
                  <input
                    type="text"
                    value={edu.year || ''}
                    onChange={(e) => handleItemChange(edu.id, 'year', e.target.value)}
                    placeholder="2018 - 2022"
                    className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 transition-all-300"
                  />
                </div>

                {/* CGPA */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">CGPA / Percentage (Optional)</label>
                  <input
                    type="text"
                    value={edu.gpa || ''}
                    onChange={(e) => handleItemChange(edu.id, 'gpa', e.target.value)}
                    placeholder="3.9 / 95%"
                    className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 transition-all-300"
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

export default Education;
