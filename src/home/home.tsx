import aboutUsPhoto from '../assets/about-us-photo.jpg';
import carousel1 from '../assets/carousel-1.jpg';
import carousel2 from '../assets/carousel-2.jpg';
import service1 from '../assets/service-1.jpg';
import service2 from '../assets/service-2.jpg';
import service3 from '../assets/service-3.jpg';
import { Carousel } from '../components/Carousel';
import './home.css';

export function Home(){
    const carouselImages = [carousel1, carousel2];

    return(
        <>
        <div className='about-us'>
            <div className="text-and-photo">
                <img src={aboutUsPhoto} className='about-us-photo'/>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, 
                    sed do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum.
                    Sed ut perspiciatis unde omnis iste natus 
                    error sit voluptatem accusantium doloremque laudantium, 
                    totam rem aperiam, eaque ipsa quae ab illo inventore 
                    veritatis et quasi architecto beatae vitae dicta sunt 
                    explicabo. Nemo enim ipsam voluptatem quia voluptas sit 
                    aspernatur aut odit aut fugit, sed quia consequuntur magni 
                    dolores eos qui ratione voluptatem sequi nesciunt. Neque 
                    porro quisquam est, qui dolorem ipsum quia dolor sit amet, 
                    consectetur, adipisci velit, sed quia non numquam eius modi 
                    tempora incidunt ut labore et dolore magnam aliquam quaerat 
                    voluptatem.
                </p>
            </div>

            {/* Carousel Section */}
            <Carousel images={carouselImages} autoPlay={true} interval={5000} />

            {/* Company Statistics Section */}
            <div className="stats-section">
                <h2>Şirketimizin Başarıları</h2>
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-number">15+</div>
                        <div className="stat-label">Yılların Deneyimi</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">500+</div>
                        <div className="stat-label">Tamamlanan Proje</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">1000+</div>
                        <div className="stat-label">Mutlu Müşteri</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">24/7</div>
                        <div className="stat-label">Destek Hizmeti</div>
                    </div>
                </div>
            </div>

            {/* Services Section */}
            <div className="services-section">
                <h2>Sunduğumuz Hizmetler</h2>
                <div className="services-grid">
                    <div className="service-card">
                        <div className="service-image-wrapper">
                            <img src={service1} alt="Proje Tasarımı" className="service-image" />
                        </div>
                        <h3>Proje Tasarımı</h3>
                        <p>Elektrik proje tasarımı ve danışmanlık hizmetleri sunuyoruz.</p>
                    </div>
                    <div className="service-card">
                        <div className="service-image-wrapper">
                            <img src={service2} alt="Aydınlatma Çözümleri" className="service-image" />
                        </div>
                        <h3>Aydınlatma Çözümleri</h3>
                        <p>Modern ve verimli aydınlatma sistemleri kurulumu.</p>
                    </div>
                    <div className="service-card">
                        <div className="service-image-wrapper">
                            <img src={service3} alt="Bakım Onarım" className="service-image" />
                        </div>
                        <h3>Bakım Onarım</h3>
                        <p>Arıza tespit ve hızlı onarım hizmetleri.</p>
                    </div>
                </div>
            </div>

            <h3>
                Jobs you may be interested
                <div>
                    ...
                </div>
            </h3>
        </div>
        </>
    );
}