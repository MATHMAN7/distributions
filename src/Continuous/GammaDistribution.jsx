import React from "react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import './GammaDistribution.css'

 function GammaDistribution() {
    const formulaE = "E(X) = k\\theta";
    const formulaD = "D(X) =  k\\theta^2";
    const formulaGamma = "f(x) = \\begin{cases} \\frac{x^{k-1} e^{-x/\\theta}}{\\Gamma(k) \\theta^k}, & x > 0 \\\\ 0, & \\text{otherwise} \\end{cases}";


     return (
        <div className="container-gamma" >
            <h2>Gamma Distribution</h2>
            <p><BlockMath math={formulaGamma}/></p>
            <p> <BlockMath math={formulaE} /></p>
            <p><BlockMath math={formulaD} /></p>
        </div>
    );
}
export default GammaDistribution;
