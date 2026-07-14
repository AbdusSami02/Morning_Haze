import React from 'react';

export default function Hero() {
	return (
		<div className="  p-20 bg-linear-to-r  from-[#f7f3e9]  to-[#558467] min-h-162.5">
			<section className="hero">
				
				<div className="hero__media" aria-hidden="true">
					<img
						src="./public/coffee2.jpg"
						alt="Cup of coffee"
						className="hero__image"
					/>
				</div>
				<div className="hero__content">
					<h1 className="hero__title">Welcome to  <br /> </h1>
					<h1 className="hero__title1"> Morning haze!	</h1>
					<p className="hero__subtitle">
						We serve the best coffee in town. Our beans are sourced from  the <br /> finest  farms and roasted to perfection to bring you a rich and  <br /> flavorful experience with every cup.
					</p>
				</div>
				<style>{`
					.hero{
						display:flex;
						align-items:center;
						justify-content:space-between;
						gap:32px;
						padding:48px 24px;
						max-width:1200px;
						margin:0 auto;
						height:650px;
						box-sizing:border-box;
						padding-bottom:24px;
					}
				.hero__content{
					flex:;
					min-width:0;
				}
				.hero__title{
					margin:0 0 12px 0;
					font-size:clamp(28px,4.5vw,50px);
					line-height:1.05;
					font-weight:700;
					color:black;
					font-size:clamp(30px,4.5vw,50px);
				}
				.hero__title1{
				margin:0 0 12px 0;
					font-size:clamp(28px,4.5vw,100px);
					line-height:1.05;
					font-weight:700;
					color:#558467;
					animation: bounce 2s infinite;
				}
				.hero__subtitle{
					font-family: Arial, Helvetica, Verdana, sans-serif;
					font-style: italic;	
					margin:0 0 20px 0;
					color:black;
					font-size:20px;
					max-width:60ch;
					background-color: rgba(245,245,245,0.2);
					border-radius:50%;
				}	
				/* removed unused .herome */
				.hero__media{flex:1 1 420px;display:flex;align-items:center;justify-content:center}
				.hero__image{ width:100%;height:400px;border-radius:14px;object-fit:cover;box-shadow:0 10px 30px rgba(2,6,23,0.08);border:1px solid rgba(2,6,23,0.04);overflow:hidden}
				/* Responsive: stack on smaller screens */
				@media (max-width:880px){
					.hero{flex-direction:column;padding:32px 18px}
					.hero__media{order:2;width:100%}
					.hero__content{order:1;text-align:center}
					.hero__image{height:220px}
					.hero__subtitle{max-width:100%}
				}

				@media (max-width:420px){
					.hero{padding:24px 12px}
					.hero__title{font-size:24px}
				}
			`}</style>
		</section>
		</div>
	);
}
