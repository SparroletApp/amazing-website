
"use client";

import { useState, useEffect } from "react";
import Enquiry from "../enquiry/page";
import "./certificates.css";

type Certificate = {
    icon: string;
    title: string;
    description: string;
    image: string;
    pdf: string;
};

function Certificates() {
    const [showEnquiry, setShowEnquiry] = useState(false);
    const [pendingCertificate, setPendingCertificate] =
        useState<Certificate | null>(null);

    const [selectedCertificate, setSelectedCertificate] =
        useState<Certificate | null>(null);

    const certificates: Certificate[] = [
        {
            icon: "/logo6.webp",
            title: "CE 2460 Certification",
            description:
                "Compliant with European Medical Device Regulation (MDR 2017/745) and EN 455 Parts 1, 2, 3, and 4 for freedom from holes and force at break.",
            image: "/ce-certificate.png",
            pdf: "/ce-certificate.pdf",
        },
        {
            icon: "/logo5.png",
            title: "ISO 13485:2016 Certified",
            description:
                "Specific Quality Management System for Medical Devices governing manufacturing process control and bio-compatibility testing.",
            image: "/iso-certificate.png",
            pdf: "/iso-certificate.pdf",
        },
        {
            icon: "/logo3.png",
            title: "US-FDA 510(k)",
            description:
                "Cleared by the United States Food and Drug Administration for medical diagnostic and surgical applications.",
            image: "/fda-certificate.png",
            pdf: "/fda-certificate.pdf",
        },
        {
            icon: "/logo4.png",
            title: "GMP Compliant",
            description:
                "Good Manufacturing Practice compliance ensuring cleanroom standards, automated continuous online leaching, and AQL 1.0 testing.",
            image: "/gmp-certificate.png",
            pdf: "/gmp-certificate.pdf",
        },
        {
            icon: "/logo1.webp",
            title: "CE 0598",
            description:
                "Complies with applicable European safety. Ensures product quality, safety, and reliability as per European requirements",
            image: "/gmp-certificate.png",
            pdf: "/gmp-certificate.pdf",
        },

         {
            icon: "/logo2.png",
            title: "BIS",
            description:"Complies with Indian quality. Ensures product durability, and conformity with applicable of Indian Standards requirements",
            image: "/gmp-certificate.png",
            pdf: "/gmp-certificate.pdf",
        },
    ];

    // Open enquiry form for the selected certificate
    const openEnquiry = (certificate: Certificate) => {
        setPendingCertificate(certificate);
        setShowEnquiry(true);
    };

    // Called only after successful enquiry submission
    const handleEnquirySuccess = () => {
        setShowEnquiry(false);

        if (pendingCertificate) {
            setSelectedCertificate(pendingCertificate);
            setPendingCertificate(null);
        }
    };

    const closeEnquiry = () => {
        setShowEnquiry(false);
        setPendingCertificate(null);
    };

    const closeCertificatePopup = () => {
        setSelectedCertificate(null);
    };

    // Escape key and background scroll handling
    useEffect(() => {
        if (!showEnquiry && !selectedCertificate) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setShowEnquiry(false);
                setPendingCertificate(null);
                setSelectedCertificate(null);
            }
        };

        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [showEnquiry, selectedCertificate]);

    return (
        <section className="certificates">

            <div className="aboutes-headers">
                <div className="container">

                    <div className="products-breadcrumb">
                        <span>Home</span>
                        <i className="bi bi-chevron-right"></i>
                        <span>Certificates</span>
                    </div>

                    <div className="products-eyebrow">
                        QUALITY COMPLIANCE
                    </div>

                    <h1>
                        Committed to Excellence in Medical Glove Manufacturing
                    </h1>

                    <p>
                        Our gloves are CE, US-FDA, ISO 13485:2016, PPE, BIS and GMP
                        certified, ensuring world-class safety and protection.
                    </p>

                </div>
            </div>

            <div className="container">
                <div className="row">

                    {certificates.map((certificate, index) => (
                        <div
                            className="col-lg-6 col-md-6 col-12"
                            key={index}
                        >
                            <div className="certificate-card">

                                <div className="certificate-icon">
                                    <img
                                        src={certificate.icon}
                                        alt={`${certificate.title} icon`}
                                    />
                                </div>

                                <h3>{certificate.title}</h3>

                                <p>{certificate.description}</p>

                                <button
                                    type="button"
                                    onClick={() => openEnquiry(certificate)}
                                >
                                    View Certificate Details
                                    <i className="bi bi-arrow-up-right ms-2"></i>
                                </button>

                            </div>
                        </div>
                    ))}

                </div>
            </div>

            {/* ENQUIRY FORM POPUP */}
            {showEnquiry && (
                <div
                    className="enquiry-modal-overlay"
                    onClick={closeEnquiry}
                >
                    <div
                        className="enquiry-modal-content"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Request a Quote"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="enquiry-modal-close"
                            onClick={closeEnquiry}
                            aria-label="Close enquiry form"
                        >
                            &times;
                        </button>

                        <Enquiry onSuccess={handleEnquirySuccess} />

                    </div>
                </div>
            )}

            {/* CERTIFICATE DOWNLOAD POPUP */}
            {selectedCertificate && (
                <div
                    className="certificate-modal-overlay"
                    onClick={closeCertificatePopup}
                >
                    <div
                        className="certificate-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="certificate-modal-title"
                        onClick={(event) => event.stopPropagation()}
                    >

                        <div className="certificate-modal-header">
                            <div>
                                <span className="certificate-modal-label">
                                    QUALITY CERTIFICATION
                                </span>

                                <h2 id="certificate-modal-title">
                                    {selectedCertificate.title}
                                </h2>
                            </div>

                            <button
                                type="button"
                                className="certificate-modal-close"
                                onClick={closeCertificatePopup}
                                aria-label="Close certificate details"
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="certificate-modal-image">
                            <img
                                src={selectedCertificate.image}
                                alt={`${selectedCertificate.title} certificate preview`}
                            />
                        </div>

                        <div className="certificate-modal-content">

                            <h3>
                                <i className="bi bi-patch-check-fill"></i>
                                {" "}{selectedCertificate.title}
                            </h3>

                            <p>{selectedCertificate.description}</p>

                            <div className="certificate-modal-footer">

                                <div className="certificate-pdf-info">
                                    <i className="bi bi-file-earmark-pdf-fill"></i>

                                    <div>
                                        <strong>Certificate Document</strong>
                                        <span>PDF Document</span>
                                    </div>
                                </div>

                                <a
                                    href={selectedCertificate.pdf}
                                    download
                                    className="certificate-download-btn"
                                >
                                    <i className="bi bi-download"></i>
                                    Download PDF
                                </a>

                            </div>
                        </div>

                    </div>
                </div>
            )}

        </section>
    );
}

export default Certificates;
