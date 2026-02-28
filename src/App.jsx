import React, { useState } from 'react';

function App() {
    const [activeTab, setActiveTab] = useState('auto'); // 'auto' or 'direct'
    const [formData, setFormData] = useState({
        fullName: '',
        fatherName: '',
        motherName: '',
        dob: '',
        sect: '',
        registrationNumber: '',
        filePath: '',
        pageNumber: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const generateLink = () => {
        const baseUrl = 'myprinter://print';
        const params = new URLSearchParams();

        // Core file param
        if (formData.filePath) params.append('file', formData.filePath);

        if (activeTab === 'auto') {
            // Adding the fields as parameters for Auto Find
            if (formData.fullName) params.append('الاسم والشهرة', formData.fullName);
            if (formData.fatherName) params.append('إسم الاب', formData.fatherName);
            if (formData.motherName) params.append('إسم الام وشهرتها', formData.motherName);
            if (formData.dob) params.append('تاريخ الولادة', formData.dob);
            if (formData.sect) params.append('المذهب', formData.sect);
            if (formData.registrationNumber) params.append('رقم القيد', formData.registrationNumber);
        } else {
            // Direct Page Print params
            if (formData.pageNumber) params.append('pages', formData.pageNumber);
        }

        // The URLSearchParams will automatically handle the encoding
        return `${baseUrl}?${params.toString()}`;
    };

    const handlePrint = (e) => {
        e.preventDefault();
        const link = generateLink();
        console.log('Opening printer link:', link);
        window.location.href = link;
    };

    return (
        <div className="glass-card">
            <h1 className="title">نظام الطباعة الذكي</h1>

            <div className="tabs-nav">
                <div
                    className={`tab-item ${activeTab === 'auto' ? 'active' : ''}`}
                    onClick={() => setActiveTab('auto')}
                >
                    البحث التلقائي
                </div>
                <div
                    className={`tab-item ${activeTab === 'direct' ? 'active' : ''}`}
                    onClick={() => setActiveTab('direct')}
                >
                    تحديد الصفحة
                </div>
            </div>

            <form onSubmit={handlePrint}>
                <div className="input-group">
                    <label>مسار الملف (File Path)</label>
                    <input
                        type="text"
                        name="filePath"
                        placeholder="C:\Documents\file.pdf"
                        value={formData.filePath}
                        onChange={handleChange}
                        required
                    />
                </div>

                {activeTab === 'auto' ? (
                    <>
                        <div className="input-group">
                            <label>الاسم والشهرة</label>
                            <input
                                type="text"
                                name="fullName"
                                placeholder="الاسم والشهرة"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>إسم الاب</label>
                            <input
                                type="text"
                                name="fatherName"
                                placeholder="إسم الاب"
                                value={formData.fatherName}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="input-group">
                            <label>إسم الام وشهرتها</label>
                            <input
                                type="text"
                                name="motherName"
                                placeholder="إسم الام وشهرتها"
                                value={formData.motherName}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="input-group">
                            <label>تاريخ الولادة</label>
                            <input
                                type="text"
                                name="dob"
                                placeholder="تاريخ الولادة"
                                value={formData.dob}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="input-group">
                            <label>المذهب</label>
                            <input
                                type="text"
                                name="sect"
                                placeholder="المذهب"
                                value={formData.sect}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="input-group">
                            <label>رقم القيد</label>
                            <input
                                type="text"
                                name="registrationNumber"
                                placeholder="رقم القيد"
                                value={formData.registrationNumber}
                                onChange={handleChange}
                            />
                        </div>
                    </>
                ) : (
                    <div className="input-group">
                        <label>رقم الصفحة</label>
                        <input
                            type="number"
                            name="pageNumber"
                            placeholder="مثلاً: 1"
                            value={formData.pageNumber}
                            onChange={handleChange}
                            required
                        />
                    </div>
                )}

                <button type="submit" className="print-btn">
                    <span>طباعة المستند</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="6 9 6 2 18 2 18 9"></polyline>
                        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                        <rect x="6" y="14" width="12" height="8"></rect>
                    </svg>
                </button>
            </form>

            <div className="url-preview" title="معاينة الرابط">
                <strong>رابط الطلب:</strong><br />
                <div dir="ltr" style={{ marginTop: '10px' }}>
                    {decodeURIComponent(generateLink())}
                </div>
            </div>
        </div>
    );
}


export default App;
