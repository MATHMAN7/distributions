import React from "react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import "./GeometricDistribution.css";

function GeometricDistribution() {
    const formulaPmf = "f(x) = (1 - p)^{x - 1} p, \\quad x = 1, 2, 3, \\ldots";
    const formulaE = "E(X) = \\frac{1}{p}";
    const formulaD = "D(X) = \\frac{1 - p}{p^2}";

    return (
        <div className="container-geometric">
            <h2>Geometric Distribution</h2>

            <p><BlockMath math={formulaPmf} /></p>

            <p><BlockMath math={formulaE} /></p>

            <p><BlockMath math={formulaD} /></p>
        </div>
    );
}

export default GeometricDistribution;
