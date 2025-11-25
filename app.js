const { useState } = React;

function SRSGenerator() {
  const [systemType, setSystemType] = useState('Student Management System');
  const [functionalReqs, setFunctionalReqs] = useState([
    'The system shall allow users to log in with username and password',
    'The system shall allow admin to add, update, and delete student records',
    'The system shall allow searching students by ID or name',
    'The system shall display all student records in a table format',
    'The system shall validate input data before saving',
    'The system shall allow admin to generate student reports',
    'The system shall provide logout functionality',
    'The system shall display confirmation messages for all operations'
  ]);

  const [nonFunctionalReqs, setNonFunctionalReqs] = useState([
    'Performance: System should respond within 2 seconds for any operation',
    'Security: User passwords must be encrypted and stored securely',
    'Usability: Interface should be intuitive with clear navigation',
    'Reliability: System should work without crashes or data loss',
    'Maintainability: Code should be well-documented and modular'
  ]);

  const [testCases, setTestCases] = useState([
    { id: 'TC1', desc: 'Verify login with correct credentials', expected: 'User successfully logged in' },
    { id: 'TC2', desc: 'Verify login with incorrect credentials', expected: 'Error message displayed' },
    { id: 'TC3', desc: 'Verify adding new student record', expected: 'Student record added successfully' },
    { id: 'TC4', desc: 'Verify validation for empty fields', expected: 'Validation error displayed' },
    { id: 'TC5', desc: 'Verify search functionality', expected: 'Correct student record displayed' }
  ]);

  const [newFR, setNewFR] = useState('');
  const [newNFR, setNewNFR] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const addFR = () => {
    if (newFR.trim()) {
      setFunctionalReqs([...functionalReqs, newFR.trim()]);
      setNewFR('');
    }
  };

  const addNFR = () => {
    if (newNFR.trim()) {
      setNonFunctionalReqs([...nonFunctionalReqs, newNFR.trim()]);
      setNewNFR('');
    }
  };

  // Dark mode toggle
  React.useEffect(() => {
    const saved = localStorage.getItem('srs-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
      setDarkMode(true);
    } else if (saved === 'light') {
      document.documentElement.classList.remove('dark');
      setDarkMode(false);
    } else {
      // follow system preference by default
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        document.documentElement.classList.add('dark');
        setDarkMode(true);
      }
    }
  }, []);

  const toggleDark = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('srs-theme', nextDark ? 'dark' : 'light');
  };

  const removeFR = (index) => {
    setFunctionalReqs(functionalReqs.filter((_, i) => i !== index));
  };

  const removeNFR = (index) => {
    setNonFunctionalReqs(nonFunctionalReqs.filter((_, i) => i !== index));
  };

  const generateDocument = async () => {
    try {
      // fetch template file
      const res = await fetch('srs_template.txt');
      let template = await res.text();

      // Build functional requirements string
      const frsText = functionalReqs
        .map((req, i) => `FR${i + 1}: ${req.replace(/^The system shall /i, '')}`)
        .join('\n\n');

      // Build non-functional requirements string
      const nfrsText = nonFunctionalReqs
        .map((req, i) => `NFR${i + 1}: ${req}`)
        .join('\n\n');

      // Build test cases string
      const testsText = testCases
        .map(tc => `${tc.id}: ${tc.desc}\nExpected Result: ${tc.expected}`)
        .join('\n\n');

      // Replace placeholders in template
      template = template.replace(/{{SYSTEM_TITLE}}/g, systemType);
      template = template.replace('{{FUNCTIONAL_REQUIREMENTS}}', frsText);
      template = template.replace('{{NON_FUNCTIONAL_REQUIREMENTS}}', nfrsText);
      template = template.replace('{{TEST_CASES}}', testsText);

      // Create a downloadable file from the final template
      const blob = new Blob([template], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `SRS_${systemType.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to generate SRS:', err);
      alert('Could not generate the SRS document. Please check console for details.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="container mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <span className="text-indigo-600 text-3xl">📄</span>
              <h1 className="text-3xl font-bold text-gray-800">SRS Document Generator</h1>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={toggleDark}
                className="px-3 py-1 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100"
                aria-label="Toggle dark mode"
                title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {darkMode ? '🌞 Light' : '🌙 Dark'}
              </button>
            </div>
          </div>

          {/* System Type */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              System Name
            </label>
            <input
              type="text"
              value={systemType}
              onChange={(e) => setSystemType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Enter your system name"
            />
          </div>

          {/* Functional Requirements */}
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3">Functional Requirements</h2>
            <div className="space-y-2 mb-3">
              {functionalReqs.map((req, index) => (
                <div key={index} className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg">
                  <span className="font-semibold text-blue-600 min-w-[60px]">FR{index + 1}:</span>
                  <span className="flex-1 text-gray-700">{req}</span>
                  <button onClick={() => removeFR(index)} className="text-red-500 hover:text-red-700">🗑️</button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newFR}
                onChange={(e) => setNewFR(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                placeholder="Add new functional requirement"
                onKeyPress={(e) => e.key === 'Enter' && addFR()}
              />
              <button
                onClick={addFR}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2"
              >
                ➕ Add
              </button>
            </div>
          </div>

          {/* Non-Functional Requirements */}
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3">Non-Functional Requirements</h2>
            <div className="space-y-2 mb-3">
              {nonFunctionalReqs.map((req, index) => (
                <div key={index} className="flex items-start gap-2 p-3 bg-green-50 rounded-lg">
                  <span className="font-semibold text-green-600 min-w-[60px]">NFR{index + 1}:</span>
                  <span className="flex-1 text-gray-700">{req}</span>
                  <button onClick={() => removeNFR(index)} className="text-red-500 hover:text-red-700">🗑️</button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newNFR}
                onChange={(e) => setNewNFR(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                placeholder="Add new non-functional requirement"
                onKeyPress={(e) => e.key === 'Enter' && addNFR()}
              />
              <button
                onClick={addNFR}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2"
              >
                ➕ Add
              </button>
            </div>
          </div>

          {/* Test Cases Preview */}
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3">Test Cases</h2>
            <div className="space-y-2">
              {testCases.map((tc) => (
                <div key={tc.id} className="p-3 bg-yellow-50 rounded-lg">
                  <span className="font-semibold text-yellow-700">{tc.id}:</span>
                  <span className="text-gray-700"> {tc.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={generateDocument}
            className="w-full py-3 btn hover:opacity-95 flex items-center justify-center gap-2 font-semibold text-lg shadow-lg"
          >
            ⬇️ Generate SRS Document
          </button>

          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-sm text-amber-800">
              <strong>Note:</strong> This generator creates the text content for your SRS. You'll need to:
              <br />• Copy the content to a Word document
              <br />• Add diagrams (Context Diagram, DFD, ER Diagram)
              <br />• Format properly and export as PDF
              <br />• Name as: SRS_SystemName_YourIndex.pdf
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Render to the DOM
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<SRSGenerator />);
