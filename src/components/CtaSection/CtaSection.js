import React from "react";
import { Link } from "react-router-dom";


const ClickHandler = () => {
    window.scrollTo(10, 0);
}

const CtaSection = (props) => {
    return (
        <section className="wpo-cta-section">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-6 col-12">
                        <div className="wpo-cta-text">
                            <span> ORDER VIA SOCIAL NETWORKS</span>
                            <p>We keep up with the times and offer you a convenient way to order our services through social networks.
                                Now you can easily and quickly place an order for delivery, storage or any other service by simply writing to us in messengers
                                of popular social networks. Our managers will promptly respond to your requests, help you choose the best solution and provide
                                all the necessary information. Thanks to this, you can solve all transport problems without leaving your home or office.
                                Subscribe to our pages on social networks to stay up to date with all the news and promotions! </p>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-12">
                        <div className="wpo-cta-btn">
                            <Link onClick={ClickHandler} className="theme-btn-s2" to="/contact">JOIN US</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default CtaSection;


