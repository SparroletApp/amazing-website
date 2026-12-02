"use client";

import { useRouter } from "next/navigation";
import "./explore-about.css";

function ExploreAbout() {

    const router = useRouter();
    
    return (
        <>
            <section className="explore-about">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 col-md-6 col-12">
                            <div className="about-img">
                                <img src="/clinic.webp" />
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6 col-12 about-last">
                            <div className="about-right">
                                <h1>Get to Know the Top Manufacturer of Surgical Gloves in India</h1>
                                <p>We are a leading manufacturer and exporter of latex gloves in India, supplying high quality gloves to hospitals, clinics, diagnostic centers, and healthcare setups globally. With a commitment to safety, innovation, and supreme quality standards, we ensure complete hand protection for doctors, surgeons, and nurses everywhere. </p>
                                <div className="explore-btn">
                                    <button  onClick={() => router.push("/aboutus")}>Explore About Us</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default ExploreAbout;