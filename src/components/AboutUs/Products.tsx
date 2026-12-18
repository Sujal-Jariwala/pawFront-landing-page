import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';
import { css } from '../../lib/jsx';

interface Props {
  images: { phoneMockup: Pic; tabLogo: Pic };
}

/** "One marketplace, three products." */
export default function Products({ images }: Props) {
  const { phoneMockup, tabLogo } = images;
  return (
    <section className="au-products">
      <div className="au-section-header rv-up" data-reveal="">
        <h2>One marketplace, three products.</h2>
        <p>WHAT WE BUILD</p>
      </div>
      <div className="au-products-row" data-reveal="">
        <article className="au-product-card" style={css('--i: 0')}>
          <p className="au-product-platform">iOS &amp; Android</p>
          <h3 className="au-product-name">Pawfront</h3>
          <p className="au-product-desc">
            For pet parents and aspiring pet parents: book services, find pets for adoption or sale, join exclusive events and meet other
            pet people.
          </p>
          <div className="au-product-mock">
            <Img src={phoneMockup} alt="Pawfront app on a phone" className="au-product-phone" />
          </div>
        </article>

        <article className="au-product-card" style={css('--i: 1')}>
          <p className="au-product-platform">iOS &amp; Android</p>
          <h3 className="au-product-name">Pawfront Provider</h3>
          <p className="au-product-desc">
            For providers, freelance or registered: marketplace jobs, agenda, earnings, chats and management platforms for every kind of pet
            business.
          </p>
          <div className="au-product-mock">
            <Img src={phoneMockup} alt="Pawfront Provider app on a phone" className="au-product-phone" />
          </div>
        </article>

        <article className="au-product-card au-product-card--pro" style={css('--i: 2')}>
          <div className="au-product-pro-top">
            <p className="au-product-platform au-product-platform--dark">Web</p>
            <p className="au-product-platform au-product-platform--dark">Coming Soon!</p>
          </div>
          <h3 className="au-product-name">Pawfront Professional</h3>
          <p className="au-product-desc au-product-desc--pro">
            For larger operations: everything in Partner, plus employee management, reception, pet inventory and analytics - built for the
            front desk.
          </p>
          <div className="au-browser-clip">
            <div className="au-browser">
              <div className="au-browser-tabbar">
                <span className="au-browser-chevron" aria-hidden="true">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2.5 3.75L5 6.25L7.5 3.75" stroke="#BDBDBD" strokeWidth="2" strokeLinecap="round"></path>
                  </svg>
                </span>
                <div className="au-browser-tab">
                  <Img src={tabLogo} alt="" className="au-browser-favicon" />
                  <span>Pawfront Professional</span>
                </div>
              </div>
              <div className="au-browser-navbar">
                <span className="au-browser-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 4.166L4.166 10L10 15.834M4.166 10H15.834" stroke="#49454F" strokeWidth="2" strokeLinecap="round"></path>
                  </svg>
                </span>
                <span className="au-browser-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4.166 10H15.834M10 15.834L15.834 10L10 4.166" stroke="#49454F" strokeWidth="2" strokeLinecap="round"></path>
                  </svg>
                </span>
                <span className="au-browser-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M2.5 10C2.5 8.01088 3.29018 6.10322 4.6967 4.6967C6.10322 3.29018 8.01088 2.5 10 2.5C12.0967 2.50789 14.1092 3.32602 15.6167 4.78333L17.5 6.66667M13.3333 6.66667H17.5V2.5M17.5 10C17.5 11.9891 16.7098 13.8968 15.3033 15.3033C13.8968 16.7098 11.9891 17.5 10 17.5C7.90329 17.4921 5.89081 16.674 4.38333 15.2167L2.5 13.3333M2.5 17.5V13.3333H6.66667"
                      stroke="#49454F"
                      strokeWidth="2"
                      strokeLinecap="round"
                    ></path>
                  </svg>
                </span>
                <div className="au-browser-address">pawfront.com</div>
                <span className="au-browser-spacer" aria-hidden="true"></span>
              </div>
              <div className="au-browser-viewport"></div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
