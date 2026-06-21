import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Github } from 'lucide-react';

const ResumePreview = ({ data, template }) => {
  const { personalInfo = {}, professionalSummary = '', education = [], skills = [], experience = [], projects = [] } = data;

  // Clean URLs for presentation
  const formatUrl = (url) => {
    if (!url) return '';
    return url.replace(/^(https?:\/\/)?(www\.)?/, '');
  };

  // Helper to render bullet points or text in responsibilities
  const renderResponsibilities = (text) => {
    if (!text) return null;
    const lines = text.split('\n');
    return (
      <ul className="list-disc pl-4 space-y-1 mt-1 text-inherit">
        {lines.map((line, idx) => {
          const cleanLine = line.replace(/^[•\-\*\s]+/, '');
          if (!cleanLine.trim()) return null;
          return <li key={idx} className="break-words overflow-wrap-anywhere whitespace-normal">{cleanLine}</li>;
        })}
      </ul>
    );
  };

  // ================= MODERN TEMPLATE =================
  const renderModern = () => (
    <div className="flex min-h-[297mm] font-sans text-gray-800 bg-white">
      {/* Left Sidebar */}
      <div className="w-[33%] bg-slate-900 text-slate-100 p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          {/* Profile Picture */}
          {personalInfo.photo && (
            <div className="flex justify-center mb-6">
              <div className="w-28 h-28 rounded-full overflow-hidden border-3 border-slate-700 shadow-md">
                <img 
                  src={personalInfo.photo} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          {/* Contact Section */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 border-b border-slate-800 pb-1.5">Contact</h3>
            <div className="space-y-3 text-xs text-slate-350">
              {personalInfo.email && (
                <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 hover:text-white transition-colors break-all overflow-wrap-anywhere whitespace-normal">
                  <Mail className="w-3.5 h-3.5 text-indigo-450 shrink-0 align-middle" />
                  <span className="align-middle leading-none">{personalInfo.email}</span>
                </a>
              )}
              {personalInfo.phone && (
                <div className="flex items-center gap-2 break-all overflow-wrap-anywhere whitespace-normal">
                  <Phone className="w-3.5 h-3.5 text-indigo-450 shrink-0 align-middle" />
                  <span className="align-middle leading-none">{personalInfo.phone}</span>
                </div>
              )}
              {personalInfo.location && (
                <div className="flex items-center gap-2 break-all overflow-wrap-anywhere whitespace-normal">
                  <MapPin className="w-3.5 h-3.5 text-indigo-450 shrink-0 align-middle" />
                  <span className="align-middle leading-none">{personalInfo.location}</span>
                </div>
              )}
              {personalInfo.linkedin && (
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors break-all overflow-wrap-anywhere whitespace-normal">
                  <Linkedin className="w-3.5 h-3.5 text-indigo-450 shrink-0 align-middle" />
                  <span className="align-middle leading-none truncate">{formatUrl(personalInfo.linkedin)}</span>
                </a>
              )}
              {personalInfo.portfolio && (
                <a href={personalInfo.portfolio} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors break-all overflow-wrap-anywhere whitespace-normal">
                  <Globe className="w-3.5 h-3.5 text-indigo-450 shrink-0 align-middle" />
                  <span className="align-middle leading-none truncate">{formatUrl(personalInfo.portfolio)}</span>
                </a>
              )}
            </div>
          </div>

          {/* Skills Section */}
          {skills.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 border-b border-slate-800 pb-1.5">Skills</h3>
              <div className="space-y-3">
                {skills.map((skill) => (
                  <div key={skill.id} className="space-y-1">
                    <div className="flex justify-between text-2xs text-slate-350 font-medium">
                      <span className="break-all overflow-wrap-anywhere">{skill.name || 'Untitled'}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-indigo-500 h-full rounded-full" 
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="text-3xs text-slate-500 text-center mt-6">
          Generated via ResumeCraft
        </div>
      </div>

      {/* Right Column */}
      <div className="w-[67%] p-8 space-y-6 flex flex-col justify-between">
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight break-words">
              {personalInfo.fullName || 'Your Name'}
            </h1>
            {experience.length > 0 && (
              <p className="text-sm font-semibold text-indigo-650 uppercase tracking-wider mt-1 break-words">
                {experience[0].role}
              </p>
            )}
          </div>

          {/* Summary */}
          {professionalSummary && (
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-1.5">
                Professional Profile
              </h2>
              <p className="text-xs text-slate-650 leading-relaxed break-words overflow-wrap-anywhere whitespace-normal">
                {professionalSummary}
              </p>
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-1.5">
                Work Experience
              </h2>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id} className="space-y-1">
                    <div className="flex justify-between items-baseline gap-4">
                      <h4 className="text-xs font-bold text-slate-800 break-words">{exp.role}</h4>
                      <span className="text-2xs text-slate-500 font-semibold shrink-0">{exp.duration}</span>
                    </div>
                    <div className="text-2xs text-indigo-650 font-semibold break-words">{exp.company}</div>
                    <div className="text-2xs text-slate-600 leading-relaxed mt-1">
                      {renderResponsibilities(exp.responsibilities)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-1.5">
                Key Projects
              </h2>
              <div className="space-y-4">
                {projects.map((proj) => (
                  <div key={proj.id} className="space-y-1">
                    <div className="flex justify-between items-baseline gap-4">
                      <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 break-words">
                        <span>{proj.name}</span>
                        {proj.github && (
                          <a href={proj.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-650 shrink-0">
                            <Github className="w-3 h-3" />
                          </a>
                        )}
                      </h4>
                      {proj.technologies && (
                        <span className="text-[10px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-150 font-medium break-words max-w-[45%] text-right">
                          {proj.technologies}
                        </span>
                      )}
                    </div>
                    <p className="text-2xs text-slate-600 leading-relaxed mt-1 break-words overflow-wrap-anywhere whitespace-normal">{proj.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-1.5">
                Education
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id} className="flex justify-between items-start gap-4">
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-bold text-slate-800 break-words">{edu.degree}</h4>
                      <p className="text-2xs text-slate-660 break-words">{edu.school} {edu.gpa && <span className="font-semibold text-slate-500">({edu.gpa})</span>}</p>
                    </div>
                    <span className="text-2xs text-slate-500 font-semibold shrink-0">{edu.year}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // ================= PROFESSIONAL TEMPLATE =================
  const renderProfessional = () => (
    <div className="min-h-[297mm] p-10 font-serif text-slate-855 bg-white space-y-5">
      {/* Top Header */}
      <div className="text-center space-y-3.5 border-b-2 border-slate-800 pb-4">
        <div className="flex justify-center items-center gap-6">
          {personalInfo.photo && (
            <div className="w-20 h-20 rounded-lg overflow-hidden border border-slate-300 shadow-sm shrink-0">
              <img 
                src={personalInfo.photo} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className={personalInfo.photo ? "text-left" : "text-center"}>
            <h1 className="text-3xl font-extrabold text-slate-900 font-serif tracking-wide break-words">
              {personalInfo.fullName || 'Your Name'}
            </h1>
            {experience.length > 0 && (
              <p className="text-xs font-bold uppercase text-slate-600 tracking-widest font-sans mt-1 break-words">
                {experience[0].role}
              </p>
            )}
          </div>
        </div>

        {/* Contact Strip */}
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-2xs text-slate-650 font-sans font-medium w-full max-w-2xl mx-auto">
          {personalInfo.email && (
            <a href={`mailto:${personalInfo.email}`} className="inline-flex items-center gap-1.5 hover:underline break-all overflow-wrap-anywhere whitespace-normal">
              <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>{personalInfo.email}</span>
            </a>
          )}
          {personalInfo.phone && (
            <span className="inline-flex items-center gap-1.5 break-all overflow-wrap-anywhere whitespace-normal">
              <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>{personalInfo.phone}</span>
            </span>
          )}
          {personalInfo.location && (
            <span className="inline-flex items-center gap-1.5 break-all overflow-wrap-anywhere whitespace-normal">
              <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>{personalInfo.location}</span>
            </span>
          )}
          {personalInfo.linkedin && (
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline break-all overflow-wrap-anywhere whitespace-normal">
              <Linkedin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>{formatUrl(personalInfo.linkedin)}</span>
            </a>
          )}
          {personalInfo.portfolio && (
            <a href={personalInfo.portfolio} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline break-all overflow-wrap-anywhere whitespace-normal">
              <Globe className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>{formatUrl(personalInfo.portfolio)}</span>
            </a>
          )}
        </div>
      </div>

      {/* Summary */}
      {professionalSummary && (
        <div className="space-y-1.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-sans border-b border-slate-200 pb-1 mt-4">
            Professional Summary
          </h2>
          <p className="text-xs leading-relaxed text-slate-750 break-words overflow-wrap-anywhere whitespace-normal text-justify">
            {professionalSummary}
          </p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-sans border-b border-slate-200 pb-1 mt-4">
            Professional Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex justify-between items-baseline gap-4">
                  <h4 className="text-xs font-bold text-slate-800 break-words">{exp.role}</h4>
                  <span className="text-2xs text-slate-550 font-semibold font-sans shrink-0">{exp.duration}</span>
                </div>
                <div className="text-2xs text-slate-700 font-bold font-sans italic break-words">{exp.company}</div>
                <div className="text-2xs text-slate-650 leading-relaxed mt-1 text-justify">
                  {renderResponsibilities(exp.responsibilities)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-sans border-b border-slate-200 pb-1 mt-4">
            Projects
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="space-y-1">
                <div className="flex justify-between items-baseline gap-4">
                  <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 break-words">
                    <span>{proj.name}</span>
                    {proj.github && (
                      <a href={proj.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-700 font-sans shrink-0">
                        <Github className="w-3 h-3" />
                      </a>
                    )}
                  </h4>
                  {proj.technologies && (
                    <span className="text-[10px] text-slate-550 font-semibold font-sans italic break-words max-w-[45%] text-right">
                      [{proj.technologies}]
                    </span>
                  )}
                </div>
                <p className="text-2xs text-slate-650 leading-relaxed text-justify mt-1 break-words overflow-wrap-anywhere whitespace-normal">{proj.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-sans border-b border-slate-200 pb-1 mt-4">
            Education
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start gap-4">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-slate-800 break-words">{edu.degree}</h4>
                  <p className="text-2xs text-slate-650 font-sans break-words">{edu.school} {edu.gpa && <span className="font-semibold text-slate-500">({edu.gpa})</span>}</p>
                </div>
                <span className="text-2xs text-slate-550 font-semibold font-sans shrink-0">{edu.year}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-sans border-b border-slate-200 pb-1 mt-4">
            Skills & Expertise
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-2 gap-x-6 text-2xs text-slate-700 font-sans">
            {skills.map((skill) => (
              <div key={skill.id} className="flex items-center justify-between border-b border-slate-100 pb-1">
                <span className="font-semibold break-all overflow-wrap-anywhere mr-2">{skill.name}</span>
                <span className="text-slate-500 font-bold shrink-0">{skill.level}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // ================= MINIMAL TEMPLATE =================
  const renderMinimal = () => (
    <div className="min-h-[297mm] p-12 font-sans text-neutral-800 bg-white space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start gap-6 pb-5 border-b border-neutral-100">
        <div className="space-y-2.5 flex-1 min-w-0">
          <h1 className="text-2xl font-light tracking-tight text-neutral-900 uppercase break-words">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          {experience.length > 0 && (
            <p className="text-xs font-medium tracking-widest text-neutral-500 uppercase break-words">
              {experience[0].role}
            </p>
          )}

          {/* Contact Links */}
          <div className="flex flex-wrap gap-x-3.5 gap-y-2 text-3xs text-neutral-500 font-light mt-2.5">
            {personalInfo.email && (
              <a href={`mailto:${personalInfo.email}`} className="inline-flex items-center gap-1 hover:underline break-all overflow-wrap-anywhere whitespace-normal">
                <Mail className="w-3 h-3 text-neutral-400 shrink-0" />
                <span>{personalInfo.email}</span>
              </a>
            )}
            {personalInfo.phone && (
              <span className="inline-flex items-center gap-1 break-all overflow-wrap-anywhere whitespace-normal">
                <Phone className="w-3 h-3 text-neutral-400 shrink-0" />
                <span>{personalInfo.phone}</span>
              </span>
            )}
            {personalInfo.location && (
              <span className="inline-flex items-center gap-1 break-all overflow-wrap-anywhere whitespace-normal">
                <MapPin className="w-3 h-3 text-neutral-400 shrink-0" />
                <span>{personalInfo.location}</span>
              </span>
            )}
            {personalInfo.linkedin && (
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline break-all overflow-wrap-anywhere whitespace-normal">
                <Linkedin className="w-3 h-3 text-neutral-400 shrink-0" />
                <span>{formatUrl(personalInfo.linkedin)}</span>
              </a>
            )}
            {personalInfo.portfolio && (
              <a href={personalInfo.portfolio} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline break-all overflow-wrap-anywhere whitespace-normal">
                <Globe className="w-3 h-3 text-neutral-400 shrink-0" />
                <span>{formatUrl(personalInfo.portfolio)}</span>
              </a>
            )}
          </div>
        </div>

        {/* Profile Picture */}
        {personalInfo.photo && (
          <div className="w-16 h-16 grayscale hover:grayscale-0 transition-all duration-300 rounded overflow-hidden border border-neutral-200 shrink-0">
            <img 
              src={personalInfo.photo} 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>

      {/* Summary */}
      {professionalSummary && (
        <div className="grid grid-cols-4 gap-4 mt-4">
          <div className="text-3xs font-semibold tracking-wider text-neutral-400 uppercase pt-0.5">Profile</div>
          <div className="col-span-3 text-xs text-neutral-600 leading-relaxed font-light break-words overflow-wrap-anywhere whitespace-normal text-justify">
            {professionalSummary}
          </div>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="grid grid-cols-4 gap-4 mt-4">
          <div className="text-3xs font-semibold tracking-wider text-neutral-400 uppercase pt-0.5">Experience</div>
          <div className="col-span-3 space-y-4">
            {experience.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex justify-between items-baseline gap-4">
                  <h4 className="text-xs font-semibold text-neutral-800 break-words">{exp.role}</h4>
                  <span className="text-3xs text-neutral-400 font-light shrink-0">{exp.duration}</span>
                </div>
                <div className="text-3xs text-neutral-500 font-medium uppercase tracking-wider break-words">{exp.company}</div>
                <div className="text-2xs text-neutral-600 leading-relaxed font-light mt-1 pl-2 border-l border-neutral-100">
                  {renderResponsibilities(exp.responsibilities)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="grid grid-cols-4 gap-4 mt-4">
          <div className="text-3xs font-semibold tracking-wider text-neutral-400 uppercase pt-0.5">Projects</div>
          <div className="col-span-3 space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="space-y-1">
                <div className="flex justify-between items-baseline gap-4">
                  <h4 className="text-xs font-semibold text-neutral-800 flex items-center gap-1.5 break-words">
                    <span>{proj.name}</span>
                    {proj.github && (
                      <a href={proj.github} target="_blank" rel="noopener noreferrer" className="text-neutral-350 hover:text-neutral-600 shrink-0">
                        <Github className="w-2.5 h-2.5" />
                      </a>
                    )}
                  </h4>
                  {proj.technologies && (
                    <span className="text-[9px] text-neutral-400 font-light break-words max-w-[45%] text-right">
                      {proj.technologies}
                    </span>
                  )}
                </div>
                <p className="text-2xs text-neutral-600 leading-relaxed font-light mt-1 break-words overflow-wrap-anywhere whitespace-normal">{proj.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="grid grid-cols-4 gap-4 mt-4">
          <div className="text-3xs font-semibold tracking-wider text-neutral-400 uppercase pt-0.5">Education</div>
          <div className="col-span-3 space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start gap-4">
                <div>
                  <h4 className="text-xs font-semibold text-neutral-800 break-words">{edu.degree}</h4>
                  <p className="text-2xs text-neutral-500 font-light break-words">{edu.school} {edu.gpa && <span>— {edu.gpa}</span>}</p>
                </div>
                <span className="text-3xs text-neutral-400 font-light shrink-0">{edu.year}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="grid grid-cols-4 gap-4 mt-4">
          <div className="text-3xs font-semibold tracking-wider text-neutral-400 uppercase pt-0.5">Skills</div>
          <div className="col-span-3 flex flex-wrap gap-x-4 gap-y-2 text-2xs text-neutral-650 font-light">
            {skills.map((skill) => (
              <span key={skill.id} className="inline-flex items-center gap-1.5">
                <span className="font-semibold text-neutral-800 break-all overflow-wrap-anywhere">{skill.name}</span>
                <span className="text-neutral-400 shrink-0">({skill.level}%)</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // Return selected template render
  switch (template) {
    case 'professional':
      return renderProfessional();
    case 'minimal':
      return renderMinimal();
    case 'modern':
    default:
      return renderModern();
  }
};

export default ResumePreview;
