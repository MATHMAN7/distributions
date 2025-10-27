import React from "react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import './NormalDistribution.css'

 function NormalDistribution() {
    const formulaD = "f(x) = \\frac{1}{\\sqrt{2\\pi\\sigma^2}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}";
     const formulaStandard = "f(x) = \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{x^2}{2}}";
     const formulaE = "E(X) = \\mu";
     const formulaVar = "D(X) = \\sigma^2";




    return (
        <div className="container-normal">
            <h2>Normal Distribution</h2>
                    <div className="full">
                    <div className="formula">
                    <p>General Case: <BlockMath math={formulaD} /></p>
                    <p>Standard Case: <BlockMath math={formulaStandard} /></p>
                    </div>

                    <div className="other">
                    <p><BlockMath math={formulaE} /></p>
                    <p><BlockMath math={formulaVar} /></p>
                    </div>
                    </div>


        </div>

    );
}
export default NormalDistribution;
