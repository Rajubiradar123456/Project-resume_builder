import React, { useState, useEffect } from 'react';
import { FiPlus, FiTrash2, FiSave, FiEye } from 'react-icons/fi';
import { toast } from 'react-toastify';

const ResumeForm = ({ resumeData, onSave, onPreview }) => {
  const [formData, setFormData] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: '',
      summary: ''
    },
    experience: [],
    education: [],
    skills: [],
    projects: []
  });

  useEffect(() => {
    if (resumeData) {
      setFormData(resumeData);
    }
  }, [resumeData]);

  const handlePersonalInfoChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const addExperience = () => {
    setFormData(prev => ({
      ...prev,
      experience: [...prev.experience, {
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        current: false,
        description: ''
      }]
    }));
  };

  const updateExperience = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience.map((exp, i) => 
        i === index ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const removeExperience = (index) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }));
  };

  const addEducation = () => {
    setFormData(prev => ({
      ...prev,
      education: [...prev.education, {
        institution: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        gpa: ''
      }]
    }));
  };

  const updateEducation = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.map((edu, i) => 
        i === index ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const removeEducation = (index) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const addSkill = () => {
    setFormData(prev => ({
      ...prev,
      skills: [...prev.skills, '']
    }));
  };

  const updateSkill = (index, value) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.map((skill, i) => i === index ? value : skill)
    }));
  };

  const removeSkill = (index) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const addProject = () => {
    setFormData(prev => ({
      ...prev,
      projects: [...prev.projects, {
        name: '',
        description: '',
        technologies: [],
        link: ''
      }]
    }));
  };

  const updateProject = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      projects: prev.projects.map((proj, i) => 
        i === index ? { ...proj, [field]: value } : proj
      )
    }));
  };

  const removeProject = (index) => {
    setFormData(prev => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index)
    }));
  };

  const handleSave = () => {
    if (!formData.personalInfo.fullName || !formData.personalInfo.email) {
      toast.error('Please fill in required fields (Name and Email)');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Personal Information */}
      <div className="card">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">Personal Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name *"
            className="input-field"
            value={formData.personalInfo.fullName}
            onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
          />
          <input
            type="email"
            placeholder="Email *"
            className="input-field"
            value={formData.personalInfo.email}
            onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
          />
          <input
            type="tel"
            placeholder="Phone"
            className="input-field"
            value={formData.personalInfo.phone}
            onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
          />
          <input
            type="text"
            placeholder="Location"
            className="input-field"
            value={formData.personalInfo.location}
            onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
          />
          <input
            type="url"
            placeholder="LinkedIn"
            className="input-field"
            value={formData.personalInfo.linkedin}
            onChange={(e) => handlePersonalInfoChange('linkedin', e.target.value)}
          />
          <input
            type="url"
            placeholder="Website"
            className="input-field"
            value={formData.personalInfo.website}
            onChange={(e) => handlePersonalInfoChange('website', e.target.value)}
          />
        </div>
        <textarea
          placeholder="Professional Summary"
          className="input-field mt-4"
          rows="4"
          value={formData.personalInfo.summary}
          onChange={(e) => handlePersonalInfoChange('summary', e.target.value)}
        />
      </div>

      {/* Experience */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Experience</h2>
          <button onClick={addExperience} className="btn-primary flex items-center gap-2">
            <FiPlus /> Add Experience
          </button>
        </div>
        {formData.experience.map((exp, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-medium text-gray-700">Experience {index + 1}</h3>
              <button
                onClick={() => removeExperience(index)}
                className="text-red-500 hover:text-red-700"
              >
                <FiTrash2 />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Company"
                className="input-field"
                value={exp.company}
                onChange={(e) => updateExperience(index, 'company', e.target.value)}
              />
              <input
                type="text"
                placeholder="Position"
                className="input-field"
                value={exp.position}
                onChange={(e) => updateExperience(index, 'position', e.target.value)}
              />
              <input
                type="month"
                placeholder="Start Date"
                className="input-field"
                value={exp.startDate}
                onChange={(e) => updateExperience(index, 'startDate', e.target.value)}
              />
              <div className="flex items-center gap-2">
                <input
                  type="month"
                  placeholder="End Date"
                  className="input-field"
                  value={exp.endDate}
                  onChange={(e) => updateExperience(index, 'endDate', e.target.value)}
                  disabled={exp.current}
                />
                <label className="flex items-center gap-1 text-sm">
                  <input
                    type="checkbox"
                    checked={exp.current}
                    onChange={(e) => updateExperience(index, 'current', e.target.checked)}
                  />
                  Current
                </label>
              </div>
            </div>
            <textarea
              placeholder="Job Description"
              className="input-field"
              rows="3"
              value={exp.description}
              onChange={(e) => updateExperience(index, 'description', e.target.value)}
            />
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Education</h2>
          <button onClick={addEducation} className="btn-primary flex items-center gap-2">
            <FiPlus /> Add Education
          </button>
        </div>
        {formData.education.map((edu, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-medium text-gray-700">Education {index + 1}</h3>
              <button
                onClick={() => removeEducation(index)}
                className="text-red-500 hover:text-red-700"
              >
                <FiTrash2 />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Institution"
                className="input-field"
                value={edu.institution}
                onChange={(e) => updateEducation(index, 'institution', e.target.value)}
              />
              <input
                type="text"
                placeholder="Degree"
                className="input-field"
                value={edu.degree}
                onChange={(e) => updateEducation(index, 'degree', e.target.value)}
              />
              <input
                type="text"
                placeholder="Field of Study"
                className="input-field"
                value={edu.field}
                onChange={(e) => updateEducation(index, 'field', e.target.value)}
              />
              <input
                type="text"
                placeholder="GPA (Optional)"
                className="input-field"
                value={edu.gpa}
                onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
              />
              <input
                type="month"
                placeholder="Start Date"
                className="input-field"
                value={edu.startDate}
                onChange={(e) => updateEducation(index, 'startDate', e.target.value)}
              />
              <input
                type="month"
                placeholder="End Date"
                className="input-field"
                value={edu.endDate}
                onChange={(e) => updateEducation(index, 'endDate', e.target.value)}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Skills</h2>
          <button onClick={addSkill} className="btn-primary flex items-center gap-2">
            <FiPlus /> Add Skill
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {formData.skills.map((skill, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Skill"
                className="input-field"
                value={skill}
                onChange={(e) => updateSkill(index, e.target.value)}
              />
              <button
                onClick={() => removeSkill(index)}
                className="text-red-500 hover:text-red-700"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Projects</h2>
          <button onClick={addProject} className="btn-primary flex items-center gap-2">
            <FiPlus /> Add Project
          </button>
        </div>
        {formData.projects.map((project, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-medium text-gray-700">Project {index + 1}</h3>
              <button
                onClick={() => removeProject(index)}
                className="text-red-500 hover:text-red-700"
              >
                <FiTrash2 />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Project Name"
                className="input-field"
                value={project.name}
                onChange={(e) => updateProject(index, 'name', e.target.value)}
              />
              <input
                type="url"
                placeholder="Project Link"
                className="input-field"
                value={project.link}
                onChange={(e) => updateProject(index, 'link', e.target.value)}
              />
            </div>
            <textarea
              placeholder="Project Description"
              className="input-field mb-4"
              rows="3"
              value={project.description}
              onChange={(e) => updateProject(index, 'description', e.target.value)}
            />
            <input
              type="text"
              placeholder="Technologies (comma-separated)"
              className="input-field"
              value={project.technologies.join(', ')}
              onChange={(e) => updateProject(index, 'technologies', e.target.value.split(', '))}
            />
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button onClick={handleSave} className="btn-primary flex items-center justify-center gap-2">
          <FiSave /> Save Resume
        </button>
        <button onClick={() => onPreview(formData)} className="btn-secondary flex items-center justify-center gap-2">
          <FiEye /> Preview Resume
        </button>
      </div>
    </div>
  );
};

export default ResumeForm;