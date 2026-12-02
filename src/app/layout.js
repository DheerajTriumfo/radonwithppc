'use client';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import "../styles/common.css";
import "../styles/menumaker.css";
//import "../styles/header-footer.css";
import { Poppins, Roboto_Condensed } from "next/font/google"; 
import Script from "next/script";
import Navigation from '../components/navigation.js';
import Footer from '../components/footer.js';
import { usePathname } from "next/navigation";
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});
const roboto = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["100", "400", "700", "900"],
  display: "swap",
});


export default function RootLayout({ children }) {
  const pathname = usePathname();
  const noHeaderFooterRoutes = ["/trade-show-booth-rentals-quotation/"];
  const hideHeaderFooter = noHeaderFooterRoutes.includes(pathname);
  
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Radon Exhibition LLC",
              "url": "https://radonexhibition.com/",
              "logo": "https://radonexhibition.com/images/logo.webp",
              "telephone": "+1 917 463 3566",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "6355 E Tropical Parkway Suite 100",
                "addressRegion": "Nevada",
                "postalCode": "89115",
                "addressCountry": "US"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+1 917 463 3566",
                "contactType": "customer service",
                "areaServed": "US",
                "availableLanguage": "en"
              },
              "sameAs": [
                "https://www.facebook.com/radonexhibitionllc",
                "https://x.com/ExhibitionLlc",
                "https://www.instagram.com/radonexhibitionllc/",
                "https://www.youtube.com/@radonexhibition",
                "https://www.linkedin.com/company/radon-exhibition-llc/",
                "https://www.pinterest.com/radonexhibitionllc/"
              ]
            })
          }}
        />
        <Script
          id="gtm-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-WTBJPRN');
            `,
          }}
        />
       
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"
        />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@100;200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.carousel.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.theme.default.min.css"
        />
        <Script 
          src="https://code.jquery.com/jquery-3.6.0.min.js" 
          strategy="beforeInteractive"
          onLoad={() => console.log('jQuery loaded globally')}
        />
        <Script 
          src="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/owl.carousel.min.js" 
          strategy="afterInteractive"
          onLoad={() => console.log('Owl Carousel loaded')}
        />
        {/* <Script src="../styles/menumaker.js" strategy="lazyOnload" /> */}
        
      </head>
      <body className={poppins.className}>
        <noscript>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=GTM-WTBJPRN`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            ></iframe>
          </noscript>
        </noscript>
        {!hideHeaderFooter && <Navigation />}
        {children}
        <SpeedInsights url="https://radonexhibition.com/" />
         {!hideHeaderFooter && <Footer />}
         <Script id="load-gtm" strategy="afterInteractive">
          {`
            function loadGTM() {
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-WTBJPRN');
            }
            window.addEventListener('scroll', loadGTM, { once: true });
            setTimeout(loadGTM, 3000);
          `}
        </Script>

        <Script id="delayed-ga" strategy="afterInteractive">
          {`
            function loadGA(){
              var gtagScript = document.createElement('script');
              gtagScript.src = "https://www.googletagmanager.com/gtag/js?id=G-MS6SBPYH3X";
              gtagScript.async = true;
              document.head.appendChild(gtagScript);

              gtagScript.onload = function() {
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-MS6SBPYH3X');
              }
            }
            window.addEventListener('scroll', loadGA, { once: true });
            setTimeout(loadGA, 4000);
          `}
        </Script>

        <Script id="owl-carousel-init" strategy="afterInteractive">
          {`
            function carouselLibrariesReady() {
              return window.jQuery && window.jQuery.fn && window.jQuery.fn.owlCarousel;
            }

            function setupCarousel(selector, options) {
              var $ = window.jQuery;
              var $el = $(selector);
              if (!$el.length || $el.hasClass('owl-loaded')) return;
              $el.owlCarousel(options);
            }

            function initAllCarousels() {
              if (!carouselLibrariesReady()) return false;

              setupCarousel('#clientslider', {
                loop: true,
                margin: 15,
                autoplay: true,
                autoplayTimeout: 2000,
                autoplayHoverPause: true,
                dots: true,
                nav: false,
                responsiveClass: true,
                responsive: {
                  0: { items: 2, margin: 15 },
                  768: { items: 5 },
                  1024: { items: 7 }
                }
              });

              setupCarousel('#rentalbooth', {
                loop: true,
                margin: 15,
                autoplay: true,
                autoplayTimeout: 5000,
                autoplayHoverPause: true,
                dots: true,
                nav: false,
                responsiveClass: true,
                responsive: {
                  0: { items: 1, margin: 0 },
                  768: { items: 2 },
                  1024: { items: 3 }
                }
              });

              setupCarousel('#testimonial', {
                loop: true,
                margin: 15,
                autoplay: false,
                autoplayTimeout: 5000,
                autoplayHoverPause: true,
                dots: true,
                nav: false,
                responsiveClass: true,
                responsive: {
                  0: { items: 1, margin: 0 },
                  768: { items: 2 },
                  1024: { items: 3 }
                }
              });

              return true;
            }

            function refreshCarousels() {
              if (!carouselLibrariesReady()) return;
              window.jQuery('#clientslider, #rentalbooth, #testimonial').each(function () {
                if (window.jQuery(this).hasClass('owl-loaded')) {
                  window.jQuery(this).trigger('refresh.owl.carousel');
                }
              });
            }

            function initFaq() {
              if (!window.jQuery) return;
              var $ = window.jQuery;
              $('.faqbg').each(function () {
                var $this = $(this);
                if ($this.data('faq-ready')) return;
                $this.data('faq-ready', true);

                $this.find('.tab-button').click(function () {
                  $this.find('.tab-button').removeClass('on');
                  $this.find('.tab-caption').slideUp('normal');

                  if ($(this).next().is(':hidden') == true) {
                    $(this).addClass('on');
                    $(this).next().slideDown('normal');
                  }
                });

                $this.find('.tab-caption').hide();
                $this.find('.tab-caption:first').show();
                $this.find('.tab-button:first').addClass('on');
              });
            }

            var carouselAttempts = 0;
            var carouselTimer = setInterval(function () {
              carouselAttempts += 1;
              initFaq();
              var started = initAllCarousels();
              if (started || carouselAttempts > 40) {
                clearInterval(carouselTimer);
                refreshCarousels();
              }
            }, 250);

            window.addEventListener('load', function () {
              initAllCarousels();
              initFaq();
              refreshCarousels();
            });

            window.initCarousels = function () {
              if (!carouselLibrariesReady()) return;
              window.jQuery('#clientslider, #rentalbooth, #testimonial').each(function () {
                if (window.jQuery(this).hasClass('owl-loaded')) {
                  window.jQuery(this).trigger('destroy.owl.carousel');
                  window.jQuery(this).removeClass('owl-loaded');
                }
              });
              initAllCarousels();
            };
          `}
        </Script>
      </body>
    </html>
  );
}
