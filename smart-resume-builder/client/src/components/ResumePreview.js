import React from 'react';
import { FiDownload, FiEdit, FiMail, FiPhone, FiMapPin, FiLinkedin, FiGlobe } from 'react-icons/fi';

const ResumePreview = ({ resumeData, onEdit, onDownload }) => {
  if (!resumeData) return null;

  const { personalInfo, experience, education, skills, projects } = resumeData;

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  return (
    <div className="max-w-4xl mx-auto bg-white">
      {/* Action Buttons */}
      <div className="no-print flex justify-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
        <button onClick={onEdit} className="btn-secondary flex items-center gap-2">
          <FiEdit /> Edit Resume
        </button>
        <button onClick={onDownload} className="btn-primary flex items-center gap-2">
          <FiDownload /> Download PDF
        </button>
      </div>

      {/* Resume Content */}
      <div id="resume-preview" className="bg-white p-8 shadow-lg">
        {/* Header */}
        <header className="text-center mb-8 pb-6 border-b-2 border-primary">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">{personalInfo.fullName}</h1>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
            {personalInfo.email && (
              <div className="flex items-center gap-1">
                <FiMail className="text-primary" />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-1">
                <FiPhone className="text-primary" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-1">
                <FiMapPin className="text-primary" />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-center gap-1">
                <FiLinkedin className="text-primary" />
                <span>{personalInfo.linkedin}</span>
              </div>
            )}
            {personalInfo.website && (
              <div className="flex items-center gap-1">
                <FiGlobe className="text-primary" />
                <span>{personalInfo.website}</span>
              </div>
            )}
          </div>
        </header>

        {/* Professional Summary */}
        {personalInfo.summary && (
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4 border-b border-gray-300 pb-2">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience && experience.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4 border-b border-gray-300 pb-2">
              Professional Experience
            </h2>
            {experience.map((exp, index) => (
              <div key={index} className="mb-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">{exp.position}</h3>
                    <p className="text-lg text-primary font-medium">{exp.company}</p>
                  </div>
                  <div className="text-sm text-gray-600 mt-1 sm:mt-0">
                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </div>
                </div>
                {exp.description && (
                  <div className="text-gray-700 leading-relaxed">
                    {exp.description.split('\n').map((line, i) => (
                      <p key={i} className="mb-1">{line}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {education && education.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4 border-b border-gray-300 pb-2">
              Education
            </h2>
            {education.map((edu, index) => (
              <div key={index} className="mb-4">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">{edu.degree}</h3>
                    <p className="text-primary font-medium">{edu.institution}</p>
                    {edu.field && <p className="text-gray-600">{edu.field}</p>}
                  </div>
                  <div className="text-sm text-gray-600 mt-1 sm:mt-0">
                    <div>{formatDate(edu.startDate)} - {formatDate(edu.endDate)}</div>
                    {edu.gpa && <div>GPA: {edu.gpa}</div>}
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        {skills && skills.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4 border-b border-gray-300 pb-2">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.filter(skill => skill.trim()).map((skill, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4 border-b border-gray-300 pb-2">
              Projects
            </h2>
            {projects.map((project, index) => (
              <div key={index} className="mb-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">{project.name}</h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline text-sm"
                    >
                      View Project
                    </a>
                  )}
                </div>
                {project.description && (
                  <p className="text-gray-700 mb-2 leading-relaxed">{project.description}</p>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.filter(tech => tech.trim()).map((tech, i) => (
                      <span
                        key={i}
                        className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
};

export default ResumePreview;