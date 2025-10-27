import React from "react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import "./PoissonDistribution.css";

function PoissonDistribution() {
    const formulaPmf = "f(x) = \\frac{\\lambda^x e^{-\\lambda}}{x!}, \\quad x = 0, 1, 2, \\ldots";
    const formulaE = "E(X) = \\lambda";
    const formulaD = "D(X) = \\lambda";

    return (
        <div className="container-poisson">
            <h2>Poisson Distribution</h2>

            <p><BlockMath math={formulaPmf} /></p>

            <p><BlockMath math={formulaE} /></p>

            <p><BlockMath math={formulaD} /></p>
        </div>
    );
}

export default PoissonDistribution;
