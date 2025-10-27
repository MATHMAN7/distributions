import React from "react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import "./NegativeBinomialDistribution.css";

function NegativeBinomialDistribution() {
    const formulaPmf =
        "f(x) = \\binom{x-1}{r-1} p^r (1 - p)^{x-r}, \\quad x = r, r+1, r+2, \\ldots";
    const formulaE = "E(X) = \\frac{r}{p}";
    const formulaD = "D(X) = \\frac{r(1-p)}{p^2}";

    return (
        <div className="container-negative-binomial">
            <h2>Negative Binomial Distribution</h2>

            <p><BlockMath math={formulaPmf} /></p>

            <p><BlockMath math={formulaE} /></p>

            <p><BlockMath math={formulaD} /></p>
        </div>
    );
}

export default NegativeBinomialDistribution;
