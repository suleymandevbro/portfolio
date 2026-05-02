export const config = {
	base: '/portfolio',
	site: 'https://suleymanmyradov.tkm-group.gitlab.io',
};

export function getPath(path: string): string {
	// Add base prefix for navigation links
	const cleanPath = path.startsWith('/') ? path.slice(1) : path;
	return `${config.base}/${cleanPath}`;
}

export function getAssetPath(path: string): string {
	// Return path as-is since Astro's base path will handle assets
	return `/assets/${path}`;
}
