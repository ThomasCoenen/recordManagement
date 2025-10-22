import axios from 'axios';
import './App.css';
import React, { useState } from 'react';


function App() {

  const [selectedOption, setSelectedOption] = useState('');
  const [formData, setFormData] = useState({});
  const [submittedData, setSubmittedData] = useState(null); // Capture submitted result
  const [isInteral, setIsInteral] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState([]);


  const handleCheckboxChange = (event) => {
    setIsInteral(event.target.checked); // Update the state based on the checkbox's checked property
  };

  const handleSelectChange = (e) => {
    const value = e.target.value;
    setSelectedOption(value);
    setFormData({}); // Reset form data on change
    setAttachedFiles([]);
    setSubmittedData(null); // Clear previous submission
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);
    setAttachedFiles((prevFiles) => [...prevFiles, ...newFiles])
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedOption) {
      alert('Please select a document type first.');
      return;
    }

    // Capture or send the data here
    console.log('Submitted:', {
      type: selectedOption,
      data: formData,
      isInteral: isInteral,
      attachedFiles: attachedFiles,
      files: attachedFiles.map((file) => file.name) // Just showing file names here
    });

    // Store submitted data for UI (optional)
    setSubmittedData({
      type: selectedOption,
      data: formData,
      isInteral: isInteral,
      attachedFiles: attachedFiles.map((file) => file.name) // Just showing file names here
    });

    // Optionally reset form
    // setFormData({});
    // setSelectedOption('');
  };

  const predefinedFields = ['Prepared By', 'Entry Date', 'Document Date', 'Email', 'Description']
   
  // Define fields based on selection
   const getFieldsForSelection = () => {
    switch (selectedOption) {
      case 'Correspondence-Sent':
        return [...predefinedFields, 'Document Subtype', 'Agency Interest', 'Media'];
      case 'HR Employee File':
        return [...predefinedFields, 'HR Employee Number'];
      case 'Deposit':
        return [...predefinedFields, 'Fee Type', 'Document Subtype'];
      default:
        return [];
    }
  };

  const fields = getFieldsForSelection();

  return (
    <div>
      <h2>Select Document Type</h2>

      <select value={selectedOption} onChange={handleSelectChange}>
        <option value="">-- Select an option --</option>
        <option value="Correspondence-Sent">Correspondence-sent</option>
        <option value="HR Employee File">HR Employee File</option>
        <option value="Deposit">Deposit</option>
      </select>

      {selectedOption && (
        <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
          <h3>Enter details for: {selectedOption}</h3>

          {fields.map((field) => (
            <div key={field} style={{ marginBottom: '10px' }}>
              <label>
                {field}:
                <input
                  type="text"
                  name={field}
                  value={formData[field] || ''}
                  onChange={handleInputChange}
                  style={{ marginLeft: '10px' }}
                />
              </label>
            </div>
          ))}


          <div style={{ marginTop: '10px' }}>
            <label>
              Attach files:
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                style={{ marginLeft: '10px' }}
              />
            </label>
            {attachedFiles.length > 0 && (
              <ul style={{ marginTop: '10px' }}>
                {attachedFiles.map((file, index) => (
                  <li key={index}>{file.name}</li>
                ))}
              </ul>
            )}
          </div>


          <button type="submit" style={{ marginTop: '10px' }}>
            Submit
          </button>
        </form>
      )}

      {submittedData && (
        <div style={{ marginTop: '30px' }}>
          <h4>✅ Submitted Data:</h4>
          <pre>{JSON.stringify(submittedData, null, 2)}</pre>
        </div>
      )}

    <br/>

    <div>
      <label>
        <input
          type="checkbox"
          checked={isInteral} // Controlled component: value determined by state
          onChange={handleCheckboxChange} // Attach the event handler
        />
        Check if this document is internal
      </label>
      <p>Document is {isInteral ? 'internal' : 'public'}.</p>
    </div>

    </div>
  );
};

export default App;

