import React, { useRef, useState } from "react";
import Continuous from "./Continuous/ContinuousDistributions.jsx";
import Discrete from "./Discrete/DiscreteDistributions.jsx";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "./App.css";

function App() {
    const pdfRef = useRef();
    const [mode, setMode] = useState("continuous");

    const handleDownloadPdf = async () => {
        const element = pdfRef.current;
        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = 210;
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save(`${mode}_distributions.pdf`);
    };

    return (
        <div className="App">
            <div className="top-controls" >
                <button className="butcon" onClick={() => setMode("continuous")}>Continuous</button>
                <button className="butdis" onClick={() => setMode("discrete")}>Discrete</button>
            </div>

            <div ref={pdfRef}>
                {mode === "continuous" ? <Continuous /> : <Discrete />}
            </div>

            <button className="but1" onClick={handleDownloadPdf}>
                Download
            </button>
        </div>
    );
}

export default App;
