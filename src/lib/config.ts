export const config = {
	base: '/portfolio',
	site: 'https://suleymanmyradov.tkm-group.gitlab.io',
};

export function getPath(path: string): string {
	// Remove leading slash if present, then add base prefix
	const cleanPath = path.startsWith('/') ? path.slice(1) : path;
	return `${config.base}/${cleanPath}`;
}

export function getAssetPath(path: string): string {
	const cleanPath = path.startsWith('/') ? path.slice(1) : path;
	return `${config.base}/assets/${cleanPath}`;
}
