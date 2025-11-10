import React from 'react'
import AboutImg from '../../assets/images/about-us.jpg'

const Home = () => {
  return (
    <>
        <main>
            <section className="section-1">
                <div className="hero">
                    <div className="container-fluid">
                        <div className="text-center">
                            <span>Welcome MK Technologies</span>
                            <h1>Crafting dreams with <br /> MK Technologies</h1>
                            <p>Your Dream starts from here</p>
                            <div className="mt-3">
                                <a href="" className="btn btn-primary">Contact Now</a>
                                <a href="" className="btn btn-secondary ms-2">View Projects</a>

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* about section */}

            <section className="section-2 py-5">
                <div className="container py-5">
                    <div className="row">
                        <div className="col-md-6">
                            <img src={AboutImg} alt="" className='w-100' />
                        </div>
                        <div className="col-md-6 d-flex flex-column gap-2">
                            <span>About us</span>
                            <h2>Crafting structures that last a lifetime</h2>
                            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Cupiditate nesciunt totam explicabo quisquam voluptates quaerat nulla quas sed, asperiores consequuntur non veniam, expedita perspiciatis ex incidunt animi porro numquam at!</p>
                            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sequi reiciendis beatae deleniti non quia quo maiores expedita earum ullam similique cupiditate rerum, modi dicta cumque dolores voluptates et consectetur sed?</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    </>
  )
}

export default Home