import React from "react";
import Bernoulli from "./BernoulliDistribution.jsx";
import Binomial from "./BinomialDistribution.jsx";
import Geometric from "./GeometricDistribution.jsx";
import NegativeBinomial from "./NegativeBinomialDistribution.jsx";
import Poisson from "./PoissonDistribution.jsx";
import "./DiscreteDistributions.css";

function DiscreteDistributions() {
    return (
        <div className="container-discrete">
            <Bernoulli />
            <Binomial />
            <Geometric />
            <div className="end-discrete">
                <NegativeBinomial />
                <Poisson />
            </div>
        </div>
    );
}

export default DiscreteDistributions;
