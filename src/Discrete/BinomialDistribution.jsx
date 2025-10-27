import React from "react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import "./BinomialDistribution.css";

function BinomialDistribution() {
    const formulaPmf =
        "f(x) = \\binom{n}{x} p^x (1 - p)^{n - x}, \\quad x = 0, 1, 2, \\ldots, n";
    const formulaE = "E(X) = np";
    const formulaD = "D(X) = np(1 - p)";

    return (
        <div className="container-binomial">
            <h2>Binomial Distribution</h2>

            <p><BlockMath math={formulaPmf} /></p>

            <p><BlockMath math={formulaE} /></p>

            <p><BlockMath math={formulaD} /></p>
        </div>
    );
}

export default BinomialDistribution;
