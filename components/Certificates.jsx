"use client";

import { useState, useEffect } from 'react';

export default function Certificates() {
    const [selectedCert, setSelectedCert] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [filter, setFilter] = useState('all');

    const certificates = [
        {
            id: 1,
            name: 'UiPath Automation Explorer Training',
            issuer: 'UiPath',
            icon: '/assets/UiPath Automation Explorer Training.png',
            issueDate: 'June 2025',
            expiryDate: 'May 2027',
            credentialId: '',
            credentialLink: 'https://credentials.uipath.com/6b66425d-4ef2-44a8-a38e-88569d0e0356#acc.urBShDOt',
            filePath: '/assets/cet.jpg',
            skills: ['UiPath', 'RPA', 'Automation', 'Process Automation'],
            category: 'rpa'
        },
        {
            id: 2,
            name: 'Essentials AA Certification',
            issuer: 'Automation Anywhere',
            icon: '/assets/Essentials AA Certification.png',
            issueDate: 'May 2025',
            expiryDate: 'May 2027',
            credentialId: '143986826',
            credentialLink: 'https://certificates.automationanywhere.com/eb07d271-e654-4d7b-a3a5-4eebfd254dde#acc.WDof1KQX#',
            filePath: '/assets/cet.jpg',
            skills: ['Automation Anywhere', 'RPA', 'Process Automation'],
            category: 'rpa'
        },
        {
            id: 3,
            name: 'Introduction to C#',
            issuer: 'Sololearn',
            icon: '/assets/ctest1.png',
            issueDate: 'January 2024',
            expiryDate: null,
            credentialId: 'CC-VFKSKSHG',
            credentialLink: 'https://api2.sololearn.com/v2/certificates/CC-VFKSKSHG/image/jpg',
            filePath: '/assets/cet.jpg',
            skills: ['C#', '.NET', 'Programming'],
            category: 'programming'
        },
        {
            id: 4,
            name: 'Introduction to PHP',
            issuer: 'Simplilearn',
            icon: '/assets/sm.png',
            issueDate: 'January 2024',
            expiryDate: null,
            credentialId: '4814876',
            credentialLink: 'https://certificates.simplicdn.net/share/4814876_1706332539.pdf',
            filePath: '/assets/cet.jpg',
            skills: ['PHP', 'Web Development', 'Backend'],
            category: 'web'
        },
        {
            id: 5,
            name: 'JavaScript for Beginners',
            issuer: 'Simplilearn',
            icon: '/assets/sm.png',
            issueDate: 'January 2024',
            expiryDate: null,
            credentialId: '4820472',
            credentialLink: 'https://certificates.simplicdn.net/share/4820472_1706510929.pdf',
            filePath: '/assets/cet.jpg',
            skills: ['JavaScript', 'Web Development', 'Frontend'],
            category: 'web'
        },
        {
            id: 6,
            name: 'Python for Beginners',
            issuer: 'University of Moratuwa',
            icon: '/assets/uom-icon.png',
            issueDate: 'January 2024',
            expiryDate: null,
            credentialId: 'eWsGPikekU',
            credentialLink: 'https://open.uom.lk/lms/mod/customcert/verify_certificate.php',
            filePath: '/assets/cet.jpg',
            skills: ['Python', 'Programming', 'AI/ML'],
            category: 'programming'
        },
        {
            id: 7,
            name: 'Introduction to HTML',
            issuer: 'Simplilearn',
            icon: '/assets/sm.png',
            issueDate: 'October 2023',
            expiryDate: null,
            credentialId: '4576442',
            credentialLink: 'https://simpli-web.app.link/e/F5t7Z05qRDb',
            filePath: '/assets/cet.jpg',
            skills: ['HTML', 'Web Development', 'Frontend'],
            category: 'web'
        },
        {
            id: 8,
            name: 'Diploma in English (DIE)',
            issuer: 'ESOFT Metro Campus',
            icon: '/assets/images.png',
            issueDate: 'May 2023',
            expiryDate: null,
            credentialId: '',
            credentialLink: '#',
            filePath: '/assets/cet.jpg',
            skills: ['English', 'Communication', 'Professional Skills'],
            category: 'soft-skills'
        }
    ];

    const categories = [
        { id: 'all', name: 'All Certificates', count: certificates.length },
        { id: 'rpa', name: 'RPA & Automation', count: certificates.filter(c => c.category === 'rpa').length },
        { id: 'programming', name: 'Programming', count: certificates.filter(c => c.category === 'programming').length },
        { id: 'web', name: 'Web Development', count: certificates.filter(c => c.category === 'web').length },
        { id: 'soft-skills', name: 'Soft Skills', count: certificates.filter(c => c.category === 'soft-skills').length }
    ];

    const filteredCertificates = filter === 'all' 
        ? certificates 
        : certificates.filter(cert => cert.category === filter);

    const handleViewCertificate = (cert) => {
        setSelectedCert(cert);
        setShowModal(true);
        document.body.style.overflow = 'hidden';
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedCert(null);
        document.body.style.overflow = 'auto';
    };

    const downloadCertificate = (cert) => {
        const link = document.createElement('a');
        link.href = cert.filePath;
        link.download = cert.filePath.split('/').pop();
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const openExternalLink = (url) => {
        if (url && url !== '#') {
            window.open(url, '_blank');
        }
    };

    // Close modal on escape key press
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && showModal) {
                handleCloseModal();
            }
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [showModal]);

    return (
        <div id="certificates" className="w-full px-[12%] py-10 scroll-mt-20 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
            <h4 className="text-center mb-2 text-lg font-Ovo">Professional Validation</h4>
            <h2 className="text-center text-5xl font-Ovo">Licenses & Certifications</h2>
            <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">
                Formal recognition of my skills and expertise across various technologies and methodologies. These certifications validate my commitment to continuous learning and professional development.
            </p>

            {/* Filter Categories */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
                {categories.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => setFilter(category.id)}
                        className={`px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-300 ${filter === category.id 
                            ? 'bg-gradient-to-r from-[#6C63FF] to-[#FF6584] text-white shadow-lg' 
                            : 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-white/30 text-gray-700 dark:text-white/80 hover:border-[#6C63FF]/50 hover:text-[#6C63FF] dark:hover:text-[#6C63FF]'
                        }`}
                    >
                        <span className="font-medium">{category.name}</span>
                        <span className={`text-sm px-2 py-1 rounded-full ${filter === category.id 
                            ? 'bg-white/20' 
                            : 'bg-gray-100 dark:bg-gray-700'
                        }`}>
                            {category.count}
                        </span>
                    </button>
                ))}
            </div>

            {/* Certificates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-10">
                {filteredCertificates.map((cert) => (
                    <div key={cert.id} className="group">
                        <div className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-white/30 rounded-xl overflow-hidden hover:border-[#6C63FF]/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                            {/* Certificate Header */}
                            <div className="p-6 border-b border-gray-200 dark:border-white/20">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-[#6C63FF]/10 to-[#FF6584]/10 flex items-center justify-center">
                                        <img src={cert.icon} alt={cert.issuer} className="w-8" />
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${cert.category === 'rpa' 
                                        ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' 
                                        : cert.category === 'programming'
                                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                                        : cert.category === 'web'
                                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                                    }`}>
                                        {cert.category === 'rpa' ? 'RPA' : 
                                         cert.category === 'programming' ? 'Programming' :
                                         cert.category === 'web' ? 'Web Dev' : 'Soft Skills'}
                                    </span>
                                </div>
                                
                                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2 line-clamp-2">
                                    {cert.name}
                                </h3>
                                <p className="text-gray-600 dark:text-white/70 text-sm">{cert.issuer}</p>
                            </div>
                            
                            {/* Certificate Details */}
                            <div className="p-6">
                                <div className="space-y-4 mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                                            <img src="/assets/calendar-icon.png" alt="Date" className="w-4" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500 dark:text-white/60">Issued</p>
                                            <p className="font-medium">{cert.issueDate}</p>
                                        </div>
                                    </div>
                                    
                                    {cert.expiryDate && (
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                                                <img src="/assets/expiry-icon.png" alt="Expiry" className="w-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500 dark:text-white/60">Expires</p>
                                                <p className="font-medium">{cert.expiryDate}</p>
                                            </div>
                                        </div>
                                    )}
                                    
                                    {cert.credentialId && (
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                                                <img src="/assets/id-icon.png" alt="ID" className="w-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500 dark:text-white/60">Credential ID</p>
                                                <p className="font-mono text-sm font-medium">{cert.credentialId}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                
                                {/* Skills Tags */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {cert.skills.map((skill, index) => (
                                        <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white/90 rounded text-xs">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                                
                                {/* Action Buttons */}
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => handleViewCertificate(cert)}
                                        className="flex-1 py-2.5 bg-gradient-to-r from-[#6C63FF] to-[#FF6584] text-white rounded-lg hover:from-[#5248DB] hover:to-[#FF3D71] transition-all duration-300 text-sm font-medium"
                                    >
                                        View Details
                                    </button>
                                    {cert.filePath && (
                                        <button
                                            onClick={() => downloadCertificate(cert)}
                                            className="px-4 py-2.5 border border-gray-300 dark:border-white/30 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                            title="Download PDF"
                                        >
                                            <img src="/assets/download-icon.png" alt="Download" className="w-4 dark:invert" />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            {/* Stats Section */}
            <div className="mt-20 p-8 rounded-2xl bg-gradient-to-r from-[#6C63FF]/5 to-[#FF6584]/5 border border-gray-300 dark:border-white/20">
                <h3 className="text-2xl font-Ovo text-center mb-8">Certification Summary</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-white/20">
                        <div className="text-4xl font-bold text-[#6C63FF] mb-2">{certificates.length}</div>
                        <p className="text-gray-600 dark:text-white/70">Total Certifications</p>
                    </div>
                    <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-white/20">
                        <div className="text-4xl font-bold text-[#FF6584] mb-2">{categories.find(c => c.id === 'rpa').count}</div>
                        <p className="text-gray-600 dark:text-white/70">RPA Certifications</p>
                    </div>
                    <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-white/20">
                        <div className="text-4xl font-bold text-[#00D4AA] mb-2">
                            {categories.find(c => c.id === 'programming').count + categories.find(c => c.id === 'web').count}
                        </div>
                        <p className="text-gray-600 dark:text-white/70">Technical Certifications</p>
                    </div>
                    <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-white/20">
                        <div className="text-4xl font-bold text-[#FFD700] mb-2">1</div>
                        <p className="text-gray-600 dark:text-white/70">Distinction Grade</p>
                    </div>
                </div>
            </div>
            
            {/* Certificate Details Modal */}
            {showModal && selectedCert && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
                        <div className="p-6 border-b border-gray-300 dark:border-white/20 flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{selectedCert.name}</h3>
                                <p className="text-gray-600 dark:text-white/70">{selectedCert.issuer}</p>
                            </div>
                            <button
                                onClick={handleCloseModal}
                                className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                            >
                                <img src="/assets/close-icon.png" alt="Close" className="w-5 dark:invert" />
                            </button>
                        </div>
                        
                        <div className="p-6 overflow-y-auto max-h-[60vh]">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                                {/* Certificate Preview */}
                                <div className="lg:col-span-2">
                                    <div className="aspect-video bg-gradient-to-br from-[#6C63FF]/10 to-[#FF6584]/10 rounded-xl border border-gray-300 dark:border-white/20 flex items-center justify-center p-8">
                                        <div className="text-center">
                                            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#6C63FF] to-[#FF6584] flex items-center justify-center mx-auto mb-6">
                                                <img src={selectedCert.icon} alt={selectedCert.issuer} className="w-12" />
                                            </div>
                                            <h4 className="text-xl font-bold mb-2">{selectedCert.name}</h4>
                                            <p className="text-gray-600 dark:text-white/70 mb-4">Issued by {selectedCert.issuer}</p>
                                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-full border border-gray-300 dark:border-white/20">
                                                <img src="/assets/verified-icon.png" alt="Verified" className="w-4" />
                                                <span className="text-sm">Verified Certificate</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Certificate Details */}
                                <div className="space-y-6">
                                    <div>
                                        <h5 className="text-sm text-gray-500 dark:text-white/60 mb-2">Issue Date</h5>
                                        <p className="font-medium">{selectedCert.issueDate}</p>
                                    </div>
                                    
                                    {selectedCert.expiryDate && (
                                        <div>
                                            <h5 className="text-sm text-gray-500 dark:text-white/60 mb-2">Expiry Date</h5>
                                            <p className="font-medium">{selectedCert.expiryDate}</p>
                                        </div>
                                    )}
                                    
                                    {selectedCert.credentialId && (
                                        <div>
                                            <h5 className="text-sm text-gray-500 dark:text-white/60 mb-2">Credential ID</h5>
                                            <p className="font-mono font-medium">{selectedCert.credentialId}</p>
                                        </div>
                                    )}
                                    
                                    <div>
                                        <h5 className="text-sm text-gray-500 dark:text-white/60 mb-2">File Name</h5>
                                        <p className="font-medium">{selectedCert.filePath.split('/').pop()}</p>
                                    </div>
                                    
                                    <div>
                                        <h5 className="text-sm text-gray-500 dark:text-white/60 mb-2">Skills Validated</h5>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedCert.skills.map((skill, index) => (
                                                <span key={index} className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-white/90 rounded-lg text-sm">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex gap-4">
                                <button
                                    onClick={() => openExternalLink(selectedCert.credentialLink)}
                                    className="flex-1 py-3 bg-gradient-to-r from-[#6C63FF] to-[#FF6584] text-white rounded-lg hover:from-[#5248DB] hover:to-[#FF3D71] transition-all duration-300 font-medium"
                                    disabled={!selectedCert.credentialLink || selectedCert.credentialLink === '#'}
                                >
                                    Verify Online
                                </button>
                                
                                {selectedCert.filePath && (
                                    <button
                                        onClick={() => downloadCertificate(selectedCert)}
                                        className="px-8 py-3 border border-gray-300 dark:border-white/30 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors font-medium"
                                    >
                                        Download PDF
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}