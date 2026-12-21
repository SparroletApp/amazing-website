
import { Suspense } from "react";
import CareerView from "./careerView";

export default function CareerViewPage() {
    return (
        <Suspense
            fallback={
                <main className="career-view-page">
                    <div className="career-view-container container">
                        <p>Loading career details...</p>
                    </div>
                </main>
            }
        >
            <CareerView />
        </Suspense>
    );
}
