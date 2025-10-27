import React from "react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import './ExponentialDistribution.css'

export default function ExponentialDistribution() {
    const formulaE = "E(X) = \\frac{1}{\\lambda}";
    const formulaD = "D(X)  = \\frac{1}{\\lambda^2}";
    const formulaExponential = "f(x) = \\begin{cases} \\lambda e^{-\\lambda x}, & x \\ge 0 \\\\ 0, & \\text{otherwise} \\end{cases}";


    return (
        <div className="container-exponential">
            <h2>Exponential Distribution</h2>
            <p> <BlockMath math={formulaExponential}/></p>
            <p> <BlockMath math={formulaE} /></p>
            <p> <BlockMath math={formulaD} /></p>
        </div>
    );
}
