import styles from './Logo.module.css';

function Logo() {
	return (
		<div className={styles.logo}>
			<svg className={styles.icon} viewBox="0 0 36 36" width="36" height="36" aria-hidden="true">
				<rect x="2" y="2" width="32" height="32" rx="8" fill="#7B6EF6" />
				<path d="M14.5 11.5v13l11-6.5-11-6.5z" fill="#fff" />
			</svg>
			<span className={styles.text}>Кино<span className={styles.accent}>театр</span></span>
		</div>
	);
}

export default Logo;
