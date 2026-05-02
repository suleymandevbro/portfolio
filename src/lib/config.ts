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
	// Static assets need manual base path prefix
	return `${config.base}/assets/${path}`;
}
