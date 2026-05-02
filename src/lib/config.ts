export const config = {
	base: '/portfolio',
	site: 'https://suleymanmyradov.tkm-group.gitlab.io',
};

export function getPath(path: string): string {
	// Return path as-is since Astro's base path will handle it
	return path;
}

export function getAssetPath(path: string): string {
	// Return path as-is since Astro's base path will handle it
	return `/assets/${path}`;
}
