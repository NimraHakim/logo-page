const Hero = () =>{
    return ( 
    <main className="hero">
        <div className="hero-content">
            <h1>YOUR FEET DESERVE THE BEST</h1>
             <p>YOUR FEET DESERVE THE BEST AN WE'RE HERE TO HELP YOU WITH OUR 
                SHOES. YOU FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH
                 OUR SHOES</p>
                 <div className="hero-btn">
            <button>shop Now</button>
             <button className="secondary-btn">category</button>
             </div>
             <div className="shopping">
                <p>Also available on :</p>
             </div>
             <div className="brand-icons">
                <img src="/images/amazon.png" alt="Amazon logo" />
                <img src="/images/flipkart.png" alt="flipkart logo" />
             </div>
        </div>
        <div className="hero-image">
        <img src="/images/shoe_image.png" alt="shoe image logo" />
        </div>

    </main>
   
    );  
};
export default Hero;