
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import "./career-view.css";
import "../career.css"
const careerDetails = [
    {
        id: 1,
        title: "Export Sales Manager",
        department: "International Sales",
        location: "Kochi",
        type: "Full-time",
        experience: "4–8+ Years",
        reportsTo: "Zonal Head",
        baseLocation: "Kochi",

        rolePurpose:
            "Identify and prioritize high-volume export markets, appoint and manage overseas clients, and drive international sales and revenue growth.",

        responsibilities: [
            "Own international sales targets and revenue growth while expanding the overseas customer and distributor network.",
            "Generate export business leads through Alibaba, Global Sources, LinkedIn, WhatsApp, and direct email campaigns to importers.",
            "Maintain an updated international client database, manage follow-ups, and track enquiry and sales status.",
            "Coordinate with the factory and internal departments to ensure timely execution of customer requirements.",
            "Align production and packaging requirements with international customer specifications.",
            "Coordinate with the certifications team to support export documentation and country-specific certification requirements.",
            "Identify relevant international trade fairs, coordinate bookings, and manage company stall presence.",
            "Arrange buyer meetings during trade fairs and ensure effective post-event follow-ups."
        ],

        candidateProfile: [
            "4–8+ years of experience in international or export sales.",
            "Experience in medical devices, surgical consumables, PPE, or regulated healthcare products is preferred.",
            "Experience appointing and managing international distributors, agents, or business partners.",
            "Experience participating in international trade fairs and following up with potential buyers.",
            "Strong negotiation, communication, and relationship-management skills.",
            "Ability to work across different cultures and international time zones.",
            "Graduate qualification required; MBA is preferred.",
            "Knowledge of a second European language will be an advantage.",
            "Willingness to travel internationally as required."
        ]
    },

    {
        id: 2,
        title: "Territory Sales Officer (TSO)",
        department: "Sales",
        location: "Kochi, Kerala",
        type: "Full-time",
        experience: "2–5 Years",
        reportsTo: "Regional Head – Kerala",
        baseLocation: "Kochi",

        rolePurpose:
            "Act as the daily face of the company across hospitals and diagnostic centres in the assigned territory, generate orders through appointed distributors, and build a strong customer account base.",

        responsibilities: [
            "Conduct daily visits to hospitals, nursing homes, clinics, and diagnostic centres within the assigned territory.",
            "Generate orders through appointed distributors and ensure regular order follow-ups.",
            "Identify and onboard new customer accounts.",
            "Introduce the company's product range to procurement teams, doctors, and nursing staff.",
            "Coordinate product sampling and trials and collect customer feedback.",
            "Engage with surgeons and gynaecologists for orthopedic and gynaecology product lines.",
            "Monitor competitor activities, market developments, pricing, and customer requirements.",
            "Conduct joint customer visits with distributors and provide product and sales training to distributor teams.",
            "Maintain accurate CRM records of customer visits, enquiries, orders, and follow-up activities."
        ],

        candidateProfile: [
            "2–5 years of experience in field sales.",
            "Experience in surgical or medical consumables, pharmaceuticals, healthcare, FMCD, or FMCG is preferred.",
            "Exposure to hospitals, nursing homes, or diagnostic centres will be an advantage.",
            "Willingness to travel daily within the assigned territory.",
            "Good communication and relationship-building skills with doctors, nurses, and procurement teams.",
            "Strong follow-up, reporting, and CRM documentation discipline.",
            "Graduate qualification required.",
            "A background in life sciences or pharmacy will be an advantage."
        ]
    }
];

function CareerView() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const jobId = Number(searchParams.get("id") || 1);
    const job = careerDetails.find((item) => item.id === jobId);

    const [showPopup, setShowPopup] = useState(false);
    const [selectedPosition, setSelectedPosition] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState("");
    const [submitError, setSubmitError] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        email: "",
        experience: "",
        message: "",
    });

    const [resumeFile, setResumeFile] = useState<File | null>(null);
    const [resumeInputKey, setResumeInputKey] = useState(0);

    useEffect(() => {
        document.body.style.overflow = showPopup ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [showPopup]);

    const resetForm = () => {
        setFormData({
            fullName: "",
            phone: "",
            email: "",
            experience: "",
            message: "",
        });

        setResumeFile(null);
        setResumeInputKey((previous) => previous + 1);
    };

    const openApplication = () => {
        if (!job) return;

        setSelectedPosition(job.title);
        setSubmitMessage("");
        setSubmitError(false);
        resetForm();
        setShowPopup(true);
    };

    const closeApplication = () => {
        if (isSubmitting) return;

        setShowPopup(false);
        setSubmitMessage("");
        setSubmitError(false);
    };

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleResumeChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];

        if (!file) {
            setResumeFile(null);
            return;
        }

        const allowedTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ];

        const allowedExtensions = [".pdf", ".doc", ".docx"];

        const extension = file.name
            .substring(file.name.lastIndexOf("."))
            .toLowerCase();

        if (
            !allowedTypes.includes(file.type) &&
            !allowedExtensions.includes(extension)
        ) {
            setSubmitError(true);
            setSubmitMessage("Only PDF, DOC, and DOCX files are allowed.");
            e.target.value = "";
            setResumeFile(null);
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setSubmitError(true);
            setSubmitMessage("Resume file size must not exceed 5 MB.");
            e.target.value = "";
            setResumeFile(null);
            return;
        }

        setSubmitMessage("");
        setSubmitError(false);
        setResumeFile(file);
    };

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (isSubmitting) return;

        if (!resumeFile) {
            setSubmitError(true);
            setSubmitMessage("Please upload your resume.");
            return;
        }

        setIsSubmitting(true);
        setSubmitMessage("");
        setSubmitError(false);

        try {
            const formDataToSend = new FormData();

            formDataToSend.append("fullName", formData.fullName);
            formDataToSend.append("phone", formData.phone);
            formDataToSend.append("email", formData.email);
            formDataToSend.append("experience", formData.experience);
            formDataToSend.append("message", formData.message);
            formDataToSend.append("position", selectedPosition);
            formDataToSend.append("resume", resumeFile);

            const response = await fetch("/api/send-email", {
                method: "POST",
                body: formDataToSend,
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message ||
                    "Unable to submit your application. Please try again."
                );
            }

            setSubmitError(false);

            setSubmitMessage(
                result.message ||
                "Your application has been submitted successfully!"
            );

            resetForm();

            window.setTimeout(() => {
                setShowPopup(false);
                setSubmitMessage("");
            }, 2200);

        } catch (error) {
            setSubmitError(true);

            setSubmitMessage(
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again."
            );

        } finally {
            setIsSubmitting(false);
        }
    };

    if (!job) {
        return (
            <section className="career-view-page">
                <div className="career-view-container container">
                    <h2>Position Not Found</h2>

                    <p>
                        The selected job opening is not available.
                    </p>

                    <button
                        type="button"
                        onClick={() => router.push("/career")}
                    >
                        Back to Careers
                    </button>
                </div>
            </section>
        );
    }

    return (
        <main className="career-view-page">
            <div className="career-view-container container">

                <button
                    type="button"
                    className="career-back-button"
                    onClick={() => router.push("/career")}
                >
                    <i className="bi bi-arrow-left"></i>
                    Back to Careers
                </button>

                <header className="career-view-header">
                    <span className="career-view-eyebrow">
                        CAREER OPPORTUNITY
                    </span>

                    <h1>{job.title}</h1>

                    <p>
                        Join our team and become part of our journey
                        towards growth and excellence.
                    </p>

                    <div className="career-view-meta">
                        <span>
                            <i className="bi bi-building"></i>
                            {job.department}
                        </span>

                        <span>
                            <i className="bi bi-geo-alt"></i>
                            {job.location}
                        </span>

                        <span>
                            <i className="bi bi-briefcase"></i>
                            {job.type}
                        </span>

                        <span>
                            <i className="bi bi-clock"></i>
                            {job.experience}
                        </span>
                    </div>
                </header>

                <section className="career-view-content">

                    <div className="career-view-info-grid">
                        <div className="career-info-card">
                            <i className="bi bi-person-badge"></i>

                            <div>
                                <small>Reports To</small>
                                <strong>{job.reportsTo}</strong>
                            </div>
                        </div>

                        <div className="career-info-card">
                            <i className="bi bi-geo-alt"></i>

                            <div>
                                <small>Base Location</small>
                                <strong>{job.baseLocation}</strong>
                            </div>
                        </div>

                        <div className="career-info-card">
                            <i className="bi bi-calendar-check"></i>

                            <div>
                                <small>Experience</small>
                                <strong>{job.experience}</strong>
                            </div>
                        </div>
                    </div>

                    <section className="career-detail-section">
                        <h2>
                            <span className="career-section-icon">
                                <i className="bi bi-bullseye"></i>
                            </span>
                            Role Purpose
                        </h2>

                        <p>{job.rolePurpose}</p>
                    </section>

                    <section className="career-detail-section">
                        <h2>
                            <span className="career-section-icon">
                                <i className="bi bi-list-check"></i>
                            </span>
                            Key Responsibilities
                        </h2>

                        <ul className="career-detail-list">
                            {job.responsibilities.map((item, index) => (
                                <li key={index}>
                                    <i className="bi bi-check-circle-fill"></i>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="career-detail-section">
                        <h2>
                            <span className="career-section-icon">
                                <i className="bi bi-person-check"></i>
                            </span>
                            Candidate Profile
                        </h2>

                        <ul className="career-detail-list">
                            {job.candidateProfile.map((item, index) => (
                                <li key={index}>
                                    <i className="bi bi-check-circle-fill"></i>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <div className="career-view-apply">
                        <div>
                            <h3>Interested in this position?</h3>

                            <p>
                                Take the next step in your career.
                                We would love to hear from you.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={openApplication}
                        >
                            Apply Now
                            <i className="bi bi-arrow-right"></i>
                        </button>
                    </div>
                </section>
            </div>

            {showPopup && (
                <div
                    className="career-modal-overlay"
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) {
                            closeApplication();
                        }
                    }}
                >
                    <div
                        className="career-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="career-modal-title"
                    >
                        <div className="career-modal-header">
                            <div>
                                <span className="career-modal-label">
                                    CAREER ENQUIRY
                                </span>

                                <h2 id="career-modal-title">
                                    Apply for a Position
                                </h2>

                                <p>
                                    Share your details and take the next
                                    step in your career.
                                </p>
                            </div>

                            <button
                                type="button"
                                className="career-modal-close"
                                onClick={closeApplication}
                                aria-label="Close application form"
                                disabled={isSubmitting}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <form
                            className="career-form"
                            onSubmit={handleSubmit}
                        >
                            <div className="career-form-group career-form-full">
                                <label htmlFor="career-position">
                                    Position Applied For
                                </label>

                                <div className="career-input-wrapper career-position-input">
                                    <i className="bi bi-briefcase"></i>

                                    <input
                                        type="text"
                                        id="career-position"
                                        value={selectedPosition}
                                        readOnly
                                    />
                                </div>
                            </div>

                            <div className="career-form-row">
                                <div className="career-form-group">
                                    <label htmlFor="career-full-name">
                                        Full Name <span>*</span>
                                    </label>

                                    <div className="career-input-wrapper">
                                        <i className="bi bi-person"></i>

                                        <input
                                            type="text"
                                            id="career-full-name"
                                            name="fullName"
                                            placeholder="Enter your full name"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            autoComplete="name"
                                            maxLength={100}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="career-form-group">
                                    <label htmlFor="career-phone">
                                        Phone Number <span>*</span>
                                    </label>

                                    <div className="career-input-wrapper">
                                        <i className="bi bi-telephone"></i>

                                        <input
                                            type="tel"
                                            id="career-phone"
                                            name="phone"
                                            placeholder="Enter phone number"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            autoComplete="tel"
                                            pattern="[+]?[0-9 ()-]{7,20}"
                                            title="Enter a valid phone number"
                                            maxLength={20}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="career-form-row">
                                <div className="career-form-group">
                                    <label htmlFor="career-email">
                                        Email Address <span>*</span>
                                    </label>

                                    <div className="career-input-wrapper">
                                        <i className="bi bi-envelope"></i>

                                        <input
                                            type="email"
                                            id="career-email"
                                            name="email"
                                            placeholder="Enter email address"
                                            value={formData.email}
                                            onChange={handleChange}
                                            autoComplete="email"
                                            maxLength={254}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="career-form-group">
                                    <label htmlFor="career-experience">
                                        Years of Experience
                                    </label>

                                    <div className="career-input-wrapper">
                                        <i className="bi bi-person-workspace"></i>

                                        <select
                                            id="career-experience"
                                            name="experience"
                                            value={formData.experience}
                                            onChange={handleChange}
                                        >
                                            <option value="">
                                                Select experience
                                            </option>

                                            <option value="Fresher">
                                                Fresher
                                            </option>

                                            <option value="1–2 Years">
                                                1–2 Years
                                            </option>

                                            <option value="2–5 Years">
                                                2–5 Years
                                            </option>

                                            <option value="5–10 Years">
                                                5–10 Years
                                            </option>

                                            <option value="10+ Years">
                                                10+ Years
                                            </option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Resume Upload */}
                            <div className="career-form-group career-form-full">
                                <label htmlFor="career-resume">
                                    Upload Resume <span>*</span>
                                </label>

                                <div className="career-input-wrapper">
                                    <i className="bi bi-file-earmark-pdf"></i>

                                    <input
                                        key={resumeInputKey}
                                        type="file"
                                        id="career-resume"
                                        name="resume"
                                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                        onChange={handleResumeChange}
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>

                                <small className="career-resume-hint">
                                    Accepted formats: PDF, DOC, DOCX.
                                    Maximum file size: 5 MB.
                                </small>

                                {resumeFile && (
                                    <p className="career-resume-selected">
                                        <i className="bi bi-file-earmark-check"></i>
                                        {resumeFile.name}
                                        <span>
                                            ({(resumeFile.size / 1024 / 1024).toFixed(2)} MB)
                                        </span>
                                    </p>
                                )}
                            </div>

                            <div className="career-form-group career-form-full">
                                <label htmlFor="career-message">
                                    Tell Us About Yourself
                                </label>

                                <textarea
                                    id="career-message"
                                    name="message"
                                    placeholder="Briefly describe your skills, experience, or why you'd like to join our team..."
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    maxLength={5000}
                                />
                            </div>

                            <p className="career-form-note">
                                <i className="bi bi-shield-check"></i>

                                Your information will be used for recruitment
                                purposes.
                            </p>

                            {submitMessage && (
                                <div
                                    className={`career-submit-message ${
                                        submitError
                                            ? "career-submit-error"
                                            : "career-submit-success"
                                    }`}
                                    role={submitError ? "alert" : "status"}
                                    aria-live="polite"
                                >
                                    <i
                                        className={`bi ${
                                            submitError
                                                ? "bi-exclamation-circle"
                                                : "bi-check-circle-fill"
                                        }`}
                                    ></i>

                                    <span>{submitMessage}</span>
                                </div>
                            )}

                            <div className="career-form-actions">
                                <button
                                    type="button"
                                    className="career-cancel-button"
                                    onClick={closeApplication}
                                    disabled={isSubmitting}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="career-submit-button"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting
                                        ? "Submitting..."
                                        : "Submit Application"}

                                    <i
                                        className={`bi ${
                                            isSubmitting
                                                ? "bi-arrow-repeat"
                                                : "bi-arrow-right"
                                        }`}
                                    ></i>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </main>
    );
}

export default CareerView;
