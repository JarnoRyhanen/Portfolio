import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const ShowcaseSection = () => {
	const sectionRef = useRef(null);
	const project1Ref = useRef(null);
	const project2Ref = useRef(null);
	const project3Ref = useRef(null);

	useGSAP(() => {
		gsap.fromTo(
			sectionRef.current,
			{ opacity: 0 },
			{ opacity: 1, duration: 1.5 },
		);

		const projects = [
			project1Ref.current,
			project2Ref.current,
			project3Ref.current,
		];

		projects.forEach((card, index) => {
			gsap.fromTo(
				card,
				{ y: 50, opacity: 0 },
				{
					y: 0,
					opacity: 1,
					duration: 1,
					delay: 0.3 * (index + 1),
					scrollTrigger: {
						trigger: card,
						start: 'top bottom-=100',
					},
				},
			);
		});
	}, []);

	return (
		<section id='work' ref={sectionRef} className='app-showcase'>
			<div className='w-full'>
				<div className='showcaselayout'>
					<div className='first-project-wrapper' ref={project1Ref}>
						<div className='image-wrapper'>
							<img
								src={`${import.meta.env.BASE_URL}images/macroview.png`}
								alt='Macroview'
								className='object-contain'
							/>
						</div>
						<div className='text-content'>
							<h2>
								On-Demand Nutritinal Facts Made Simple with a Powerful,
								User-Friendly App called MacroView
							</h2>
							<p>
								An app built with React Native, Expo & TensorFlow Lite for a
								fast, user-friendly experience.
							</p>
						</div>
					</div>
					<div className='project-list-wrapper overflow-hidden'>
						<div className='project' ref={project2Ref}>
							<div className='image-wrapper bg-[#ffefdb]'>
								<img
									src={`${import.meta.env.BASE_URL}images/project2.png`}
									alt='University Library'
								/>
							</div>
							<h2>Library Management Platform</h2>
						</div>
						<div className='project' ref={project3Ref}>
							<div className='image-wrapper bg-[#ffe7eb]'>
								<img
									src={`${import.meta.env.BASE_URL}images/CulinaryNexus.png`}
									alt='YC Directory'
								/>
							</div>
							<h2>CulinaryNexus - A Recipe Sharing platform</h2>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default ShowcaseSection;
