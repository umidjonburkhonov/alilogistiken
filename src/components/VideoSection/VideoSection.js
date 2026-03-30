import React from 'react';
// import VideoModal from '../ModalVideo/VideoModal';

const VideoSection = () => {
    return (
        <section className="wpo-video-section">
            <div className="container">
                <div className="wpo-video-item">
                    <div className="row">
                        <div className="col-lg-6 col-md-8 col-12">
                            <div className="video-text-wrap">
                                <div className="wpo-viedo-text">
                                    <h2>Our company offers fast delivery services.</h2>
                                    <p>We understand how important it is to receive and send cargo on time, so we have developed special offers for express delivery. Regardless of the distance and complexity of the route, we guarantee the shortest delivery times without compromising safety and quality

                                        Our logisticians carefully plan each stage of transportation, using optimal routes and modern tracking technologies to ensure that your cargo is delivered on time.

                                        Our logisticians carefully plan each stage of transportation, using optimal routes and modern tracking technologies to ensure that your cargo is delivered on time.</p>
                                </div>
                            </div>
                        </div>
                        {/* <div className="col-lg-6 col-md-4 col-12">
                            <div className="wpo-video-icon">
                                <VideoModal />
                            </div>
                        </div> */}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VideoSection;