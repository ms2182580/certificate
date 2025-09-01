import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const DynamicCertificateWithPDF = ({
  recipient = "Falak Mushtaque",
  course = "Web-Based Digital Management",
  dateIssued = "July 28, 2025",
  certificateId = "IDH-28D59728",
  director = "Dr. Arif Husen",
  organization = "Virtual University Of Pakistan"
}) => {
  const certRef = useRef();
  const [isGenerating, setIsGenerating] = useState(false);

  const downloadPDF = async () => {
    setIsGenerating(true);
    try {
      const canvas = await html2canvas(certRef.current, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('landscape', 'pt', [canvas.width, canvas.height]);
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save('certificate.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Preview Certificate
          </h1>
          <p className="text-blue-100 text-lg">Review and download your digital certificate</p>
        </div>

        {/* Certificate Preview Container */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 shadow-2xl mb-8">
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-white mb-2">Certificate Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="bg-white/10 p-4 rounded-xl">
                <p className="text-blue-200 text-sm">Recipient</p>
                <p className="text-white font-semibold">{recipient}</p>
              </div>
              <div className="bg-white/10 p-4 rounded-xl">
                <p className="text-blue-200 text-sm">Course</p>
                <p className="text-white font-semibold">{course}</p>
              </div>
              <div className="bg-white/10 p-4 rounded-xl">
                <p className="text-blue-200 text-sm">Date Issued</p>
                <p className="text-white font-semibold">{dateIssued}</p>
              </div>
              <div className="bg-white/10 p-4 rounded-xl">
                <p className="text-blue-200 text-sm">Certificate ID</p>
                <p className="text-white font-semibold font-mono">{certificateId}</p>
              </div>
            </div>
          </div>

          {/* Certificate Preview */}
          <div className="flex justify-center">
            <div
              ref={certRef}
              className="bg-white p-8 w-full max-w-4xl shadow-2xl border-4 border-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
              }}
            >
              {/* Gradient Border Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 p-1">
                <div className="bg-white rounded-2xl h-full w-full"></div>
              </div>

              {/* Certificate Content */}
              <div className="relative z-10 p-8 text-center">
                {/* Header Pattern */}
                <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500"></div>
                
                {/* Watermark */}
                <div className="absolute bottom-20 right-10 opacity-5 z-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-40 h-40 text-emerald-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14v7" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 9v6a9 9 0 009 9" />
                  </svg>
                </div>

                {/* Certificate Title */}
                <div className="mb-8">
                  <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 uppercase mb-2">
                    Certificate of Completion
                  </h1>
                  <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full"></div>
                </div>

                {/* Main Content */}
                <div className="mb-8">
                  <p className="text-gray-600 text-lg mb-4">This certifies that</p>
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">{recipient}</h2>
                  <p className="text-gray-600 text-lg mb-4">
                    has successfully completed the professional certification in
                  </p>
                  <p className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 mb-6">
                    {course}
                  </p>
                </div>

                {/* Decorative Divider */}
                <div className="flex items-center justify-center mb-8">
                  <div className="w-16 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>
                  <div className="w-4 h-4 bg-emerald-500 rounded-full mx-4"></div>
                  <div className="w-16 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>
                </div>

                {/* Footer Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                  <div className="text-left">
                    <p className="font-bold text-gray-800 text-lg">{director}</p>
                    <p className="text-gray-600">Director of Training</p>
                    <p className="text-gray-700 font-medium">{organization}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-600">Date Issued: <span className="font-semibold text-gray-800">{dateIssued}</span></p>
                    <p className="text-gray-600">Certificate ID: <span className="font-mono font-semibold text-gray-800">#{certificateId}</span></p>
                  </div>
                </div>

                {/* Bottom Pattern */}
                <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={downloadPDF}
            disabled={isGenerating}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:from-gray-500 disabled:to-gray-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:transform-none disabled:cursor-not-allowed flex items-center gap-3"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating PDF...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Certificate (PDF)
              </>
            )}
          </button>
          
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center gap-3">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Preview Full Size
          </button>
        </div>
      </div>
    </div>
  );
};

export default DynamicCertificateWithPDF;
