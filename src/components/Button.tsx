interface Props {
	text: string;
	className: string;
	id: string;
}

const Button = ({ text, className, id }: Props) => {
	return (
		<a className={`${className ?? ''} cta-wrapper`}>
			<div className='cta-button group'>
				<div className='bg-circle' />
				<p className='text'>See my work</p>
				<div className='arrow-wrapper'>
					<img src='/images/arrow-down.svg' alt='arrow' />
				</div>
			</div>
		</a>
	);
};

export default Button;
