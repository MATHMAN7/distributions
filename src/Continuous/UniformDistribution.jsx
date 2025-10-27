import React from "react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import './UniformDistribution.css'

 function UniformDistribution() {
    const formulaE = "E(X) = \\frac{a+b}{2}";
    const formulaD = "D(X) = \\frac{(b - a)^2}{12}";
    const formulaUniform = "f(x) = \\begin{cases} \\frac{1}{b - a}, & a \\le x \\le b \\\\ 0, & \\text{otherwise} \\end{cases}";


    return (
        <div className="container-uniform" >
            <h2>Uniform Distribution</h2>
            <p><BlockMath math={formulaUniform}/></p>
            <p><BlockMath math={formulaE} /></p>
            <p> <BlockMath math={formulaD} /></p>
        </div>
    );
}

export default UniformDistribution;
