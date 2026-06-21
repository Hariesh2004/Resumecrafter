import React from 'react';
import { User, Mail, Phone, MapPin, Linkedin, Globe, Image, Trash2 } from 'lucide-react';

const PersonalInfo = ({ data, onChange }) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onChange({
      ...data,
      [name]: value
    });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Image size must be less than 2MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange({
          ...data,
          photo: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    onChange({
      ...data,
      photo: ''
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-gray-100 dark:border-gray-800">
        <div className="relative group">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-100 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-700 flex items-center justify-center transition-all duration-300 group-hover:border-indigo-500">
            {data.photo ? (
              <img 
                src={data.photo} 
                alt="Profile Preview" 
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-10 h-10 text-gray-400 dark:text-gray-600" />
            )}
          </div>
          <label className="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
            <input 
              type="file" 
              accept="image/*" 
              onChange={handlePhotoUpload} 
              className="hidden"
            />
          </label>
        </div>

        <div className="flex-1 space-y-2 text-center sm:text-left">
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Profile Picture</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">JPEG, PNG, or WebP. Max 2MB.</p>
          <div className="flex gap-2 justify-center sm:justify-start">
            <label className="px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-xs font-semibold rounded-lg cursor-pointer hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors">
              <span className="flex items-center gap-1.5">
                <Image className="w-3.5 h-3.5" />
                Upload Image
              </span>
              <input 
                type="file" 
                accept="image/*" 
                onChange={handlePhotoUpload} 
                className="hidden"
              />
            </label>
            {data.photo && (
              <button 
                type="button" 
                onClick={removePhoto}
                className="px-3 py-1.5 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 text-xs font-semibold rounded-lg hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Remove
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Full Name */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" />
            Full Name
          </label>
          <input
            type="text"
            name="fullName"
            value={data.fullName || ''}
            onChange={handleInputChange}
            placeholder="John Doe"
            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 focus:bg-white dark:focus:bg-black transition-all-300"
          />
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5" />
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={data.email || ''}
            onChange={handleInputChange}
            placeholder="john@example.com"
            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 focus:bg-white dark:focus:bg-black transition-all-300"
          />
        </div>

        {/* Phone */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5" />
            Phone Number
          </label>
          <input
            type="text"
            name="phone"
            value={data.phone || ''}
            onChange={handleInputChange}
            placeholder="+1 (555) 000-0000"
            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 focus:bg-white dark:focus:bg-black transition-all-300"
          />
        </div>

        {/* Location */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            Location
          </label>
          <input
            type="text"
            name="location"
            value={data.location || ''}
            onChange={handleInputChange}
            placeholder="San Francisco, CA"
            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 focus:bg-white dark:focus:bg-black transition-all-300"
          />
        </div>

        {/* LinkedIn */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 flex items-center gap-1.5">
            <Linkedin className="w-3.5 h-3.5" />
            LinkedIn URL
          </label>
          <input
            type="url"
            name="linkedin"
            value={data.linkedin || ''}
            onChange={handleInputChange}
            placeholder="https://linkedin.com/in/username"
            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 focus:bg-white dark:focus:bg-black transition-all-300"
          />
        </div>

        {/* Portfolio */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" />
            Portfolio URL
          </label>
          <input
            type="url"
            name="portfolio"
            value={data.portfolio || ''}
            onChange={handleInputChange}
            placeholder="https://myportfolio.com"
            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 focus:bg-white dark:focus:bg-black transition-all-300"
          />
        </div>
      </div>
    </div>
  );
};

export default PersonalInfo;
