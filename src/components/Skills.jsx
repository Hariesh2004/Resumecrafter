import React from 'react';
import { Plus, Trash2, Award, Sparkles } from 'lucide-react';

const SUGGESTED_SKILLS = [
  'React', 'Figma', 'UX Research', 'JavaScript', 'UI Design', 
  'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js', 'Python'
];

const Skills = ({ skillsList, onChange }) => {
  const handleItemChange = (id, field, value) => {
    const updated = skillsList.map(item => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    onChange(updated);
  };

  const handleAdd = (skillName = '') => {
    const newItem = {
      id: `skill-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: skillName,
      level: 80
    };
    onChange([...skillsList, newItem]);
  };

  const handleRemove = (id) => {
    const filtered = skillsList.filter(item => item.id !== id);
    onChange(filtered);
  };

  // Find which suggested skills aren't already added
  const remainingSuggestions = SUGGESTED_SKILLS.filter(
    suggested => !skillsList.some(skill => skill.name.toLowerCase() === suggested.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-500" />
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Skills & Proficiency</h3>
        </div>
        <button
          type="button"
          onClick={() => handleAdd('')}
          className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-sm hover:shadow transition-all duration-200"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Skill
        </button>
      </div>

      {/* Suggested Skills */}
      {remainingSuggestions.length > 0 && (
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" />
            Quick Add Suggested Skills:
          </label>
          <div className="flex flex-wrap gap-1.5">
            {remainingSuggestions.map(skillName => (
              <button
                key={skillName}
                type="button"
                onClick={() => handleAdd(skillName)}
                className="px-2.5 py-1 bg-gray-100 hover:bg-indigo-50 dark:bg-gray-850 dark:hover:bg-indigo-950/30 text-gray-600 hover:text-indigo-600 dark:text-gray-350 dark:hover:text-indigo-400 text-xs rounded-full border border-transparent hover:border-indigo-200 dark:hover:border-indigo-900 transition-all duration-200"
              >
                + {skillName}
              </button>
            ))}
          </div>
        </div>
      )}

      {skillsList.length === 0 ? (
        <div className="text-center py-6 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
          <p className="text-xs text-gray-400 dark:text-gray-600">No skills added yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {skillsList.map((skill) => (
            <div 
              key={skill.id} 
              className="p-3 bg-gray-50 dark:bg-gray-900 border border-gray-105 dark:border-gray-850 rounded-xl flex flex-col justify-between group transition-all duration-300 hover:border-gray-250 dark:hover:border-gray-700"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <input
                  type="text"
                  value={skill.name || ''}
                  onChange={(e) => handleItemChange(skill.id, 'name', e.target.value)}
                  placeholder="Skill Name (e.g. React)"
                  className="w-full bg-transparent border-b border-transparent hover:border-gray-300 dark:hover:border-gray-750 focus:border-indigo-500 text-sm font-semibold text-gray-800 dark:text-gray-200 py-0.5 focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => handleRemove(skill.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                  title="Remove Skill"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-2xs text-gray-500 dark:text-gray-400 font-medium">
                  <span>Proficiency</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">{skill.level}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={skill.level || 0}
                  onChange={(e) => handleItemChange(skill.id, 'level', parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-600 dark:accent-indigo-500"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Skills;
