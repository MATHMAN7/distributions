import React from "react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import './BetaDistribution.css'

function BetaDistribution() {
    const formulaE = "E(X) = \\frac{\\alpha}{\\alpha + \\beta}";
    const formulaD = "D(X)  = \\frac{\\alpha\\beta}{(\\alpha + \\beta)^2 (\\alpha + \\beta + 1)}";
    const formulaBeta = "f(x) = \\frac{x^{\\alpha-1} (1-x)^{\\beta-1}}{B(\\alpha, \\beta)}, \\quad 0 < x < 1";


    return (
        <div className="container-beta">
            <h2>Beta Distribution</h2>
            <p><BlockMath math={formulaBeta}/></p>
            <p>
                 <BlockMath math={formulaE} />
            </p>
            <p>
                 <BlockMath math={formulaD} />
            </p>
        </div>
    );
}
export default BetaDistribution;
