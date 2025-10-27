import React from "react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import "./BernoulliDistribution.css";

function BernoulliDistribution() {
    const formulaPmf = "f(x) = p^x (1 - p)^{1 - x}, \\quad x \\in \\{0, 1\\}";
    const formulaE = "E(X) = p";
    const formulaD = "D(X) = p(1 - p)";

    return (
        <div className="container-bernoulli">
            <h2>Bernoulli Distribution</h2>

            <p><BlockMath math={formulaPmf} /></p>

            <p><BlockMath math={formulaE} /></p>

            <p><BlockMath math={formulaD} /></p>
        </div>
    );
}

export default BernoulliDistribution;
