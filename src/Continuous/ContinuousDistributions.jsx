import Normal from './NormalDistribution.jsx'
import Uniform from './UniformDistribution.jsx'
import Exponential from './ExponentialDistribution.jsx'
import Gamma from './GammaDistribution.jsx'
import Beta from './BetaDistribution.jsx'
import './ContinuousDistributions.css'



 function Continuous(){




     return (
        <div className="container"  >

            <Normal/>
            <Uniform/>
            <Exponential/>
            <div className="end">
                <Gamma/>
                <Beta/>
            </div>







        </div>
    );

 }
 export default Continuous;