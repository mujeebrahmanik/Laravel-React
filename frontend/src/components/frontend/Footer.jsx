import React from 'react'

const Footer = () => {
  return (
    <>
        <footer>
            <div className="container py-5">
                <div className="row">
                    <div className="col-md-3">
                        <h3>Mk Technologies</h3>
                        <p className='text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus quidem iusto nisi necessitatibus ea perferendis amet expedita provident ipsam ipsa mollitia fugiat vero, veritatis illo debitis deserunt consequatur doloremque modi.</p>
                    </div>
                    <div className="col-md-3">
                        <h3>Our Services</h3>
                        <ul>
                            <li><a href="">Service 1</a></li>
                            <li><a href="">Service 2</a></li>
                            <li><a href="">Service 3</a></li>
                            <li><a href="">Service 4</a></li>
                        </ul>
                    </div>
                    <div className="col-md-3">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="">About Us</a></li>
                            <li><a href="">Services</a></li>
                            <li><a href="">Projects</a></li>
                            <li><a href="">Blogs</a></li>
                            <li><a href="">Contact Us</a></li>
                        </ul>
                    </div>
                    <div className="col-md-3">
                        <h3>Contact Us</h3>
                        <ul>
                            <li><a href="">1234567890</a></li>
                            <li><a href="">info@mktechnologies.com</a></li>
                            <li><a href="">A1 villa,Washington,Newyork - 12356</a></li>
                            
                        </ul>
                    </div>
                </div>

                <hr className='py-2'/>
                <p className='text-center'>Copyright &copy; 2025 MK Technologies . All rights reserved</p>
            </div>
        </footer>
    </>
  )
}

export default Footer