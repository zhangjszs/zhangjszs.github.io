// The course archive owns long-form coursework; legacy portfolio routes remain reachable.
export const LAB_OS_URL = 'https://zhangjszs.github.io/kerwin-lab-os/';
export const LABWORK_INDEX_URL = 'https://huat-kerwin-labwork.pages.dev/projects/';
export const TEAM_SITE_URL = 'https://huat-fsac.eu.org/';
export const FEATURED_COURSE_IDS = ['maze-solver', 'algorithm-design-analysis', 'company-android'];

const courseSlugs = new Map([
	['algorithm-design-analysis', 'algorithm-design-analysis'],
	['company-android', 'android-mobile-development'],
	['data-structures-lab', 'data-structures'],
	['forest-blog', 'forestblog-master'],
	['java-swing-games', 'java-course-design'],
	['maze-solver', 'data-structures-course-design'],
	['titanic-survival', 'ml-practice'],
	['vehicle-claim', 'c-course-design'],
]);

export function getCourseArchiveUrl(projectId: string) {
	const slug = courseSlugs.get(projectId);
	return slug ? new URL(slug + '/', LABWORK_INDEX_URL).href : undefined;
}
