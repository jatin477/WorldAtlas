import { FaArrowRight } from 'react-icons/fa';

const HeroSection = () =>{
 return (
    <main className="hero-section main">
      <div className="container grid grid-two-cols">
        <div className="hero-content">
          <h1 className="heading-xl">
            Explore the World , one Country at a Time.
          </h1>
          <p className="paragraph">
            Discover the history, culture, and beauty of every nation. sort
            search, and filter through countries to find the details you need.
          </p>
          <button className="btn btn-darker btn-inline bg-white-box">
            Start Exploring
            <FaArrowRight/>
          </button>
        </div>
        <div className="hero-image">ima
          <img src="/images/world.png" alt="world beauty" className='banner-image' />
        </div>
      </div>
    </main>
  );
  
}

export default HeroSection