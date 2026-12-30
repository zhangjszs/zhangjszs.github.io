// The website and the printable resume use this same bilingual, reviewable data.
export interface Bilingual {
	zh: string;
	en: string;
}

export interface ResumeEntry {
	title: Bilingual;
	org: Bilingual;
	period: Bilingual;
	bullets: Bilingual[];
	projectId?: string;
}

export const RESUME = {
	name: 'Kerwin Zhang',
	nameLocal: '章崇文',
	title: { zh: '自动驾驶软件工程 · ROS / LiDAR', en: 'Autonomous Driving Software Engineering · ROS / LiDAR' },
	contact: {
		email: 'zhangjszs@foxmail.com',
		github: 'https://github.com/zhangjszs',
		website: 'https://zhangjszs.github.io',
	},
	summary: {
		zh: '计算机科学与技术背景，曾参与 FSAC 无人赛车的感知、规划、控制与系统集成。关注 LiDAR 点云处理、ROS 工程化和可复现验证，将算法落到能运行、可调试、可验证的软件系统。',
		en: 'Computer Science and Technology background with FSAC driverless racing experience in perception, planning, control and integration. Focused on LiDAR, ROS engineering and reproducible validation, turning algorithms into runnable, debuggable systems.',
	},
	education: [
		{
			title: { zh: '计算机科学与技术 · 本科', en: 'Computer Science and Technology · Undergraduate' },
			org: { zh: '湖北汽车工业学院', en: 'Hubei University of Automotive Technology' },
			period: { zh: '2022.09 入学', en: 'Entered Sep 2022' },
			bullets: [
				{
					zh: '核心课程：算法与数据结构、操作系统、计算机网络、编译原理、数据库系统。',
					en: 'Core coursework: algorithms, data structures, operating systems, networks, compilers and databases.',
				},
			],
		},
		{
			title: { zh: 'SKCC 国际交流项目', en: 'SKCC International Exchange' },
			org: { zh: '韩国大邱加图立大学', en: 'Daegu Catholic University, South Korea' },
			period: { zh: '2025.08', en: 'Aug 2025' },
			bullets: [
				{
					zh: '短期访学，参与中韩电动赛车赛事规则与技术规范交流。',
					en: 'Short-term program and exchange on Chinese-Korean electric racing rules and technical standards.',
				},
			],
		},
	],
	experience: [
		{
			title: { zh: '算法组负责人兼车队经理（2023–2024）', en: 'Algorithm Team Lead & Team Manager (2023–2024)' },
			org: { zh: '东风 HUAT 无人驾驶车队（FSAC）', en: 'Dongfeng HUAT Driverless Team (FSAC)' },
			period: { zh: '2022.09–2025.09', en: 'Sep 2022 – Sep 2025' },
			projectId: 'ros1-lts-final',
			bullets: [
				{
					zh: '架构：推动 ROS 1/C++ 算法核心与 ROS 适配层解耦，拆分感知、规划、控制接口，支持模块独立开发和调试。',
					en: 'Architecture: separated ROS 1/C++ algorithm cores from ROS adapters and defined interfaces for perception, planning and control.',
				},
				{
					zh: '感知：参与 LiDAR 地面分割、锥桶聚类与误检处理，以及 CUDA 视觉推理优化。',
					en: 'Perception: worked on LiDAR ground segmentation, cone clustering, false-detection handling and CUDA vision inference optimization.',
				},
				{
					zh: '联调：协同定位、规划和控制集成，参与实车测试与 rosbag 日志回放；协调算法组任务、进度及技术展示。',
					en: 'Integration: coordinated localization, planning and control integration, participated in vehicle testing and rosbag replay, and organized team tasks and technical demonstrations.',
				},
			],
		},
	],
	projects: [
		{
			projectId: 'ros2-lts-final',
			title: { zh: 'ROS 2 无人车迁移与离线验证', en: 'ROS 2 Driverless Migration & Offline Validation' },
			org: { zh: 'C++20 / ROS 2 Jazzy / PCL', en: 'C++20 / ROS 2 Jazzy / PCL' },
			period: { zh: '2026 · 持续维护', en: '2026 · Ongoing' },
			bullets: [
				{
					zh: '使用 Codex 协作实现 ROS 1/2 离线定位对照，按输入步检验位置、航向、速度；项目记录 7 项合成数据回归，真实 bag 与实车闭环验收尚待独立验证。',
					en: 'Collaborated with Codex on step-aligned ROS 1/2 localization comparisons (position, heading, velocity); 7 synthetic-data regression cases documented. Real bag and vehicle closed-loop acceptance remain separate, unverified work.',
				},
			],
		},
		{
			projectId: 'physvis',
			title: { zh: 'PhysVis 交互式物理仿真', en: 'PhysVis Interactive Physics Simulation' },
			org: { zh: 'TypeScript / React / Three.js', en: 'TypeScript / React / Three.js' },
			period: { zh: '2026 · 持续维护', en: '2026 · Ongoing' },
			bullets: [
				{
					zh: '分离物理计算内核与 2D/3D 可视化，让交互和曲线消费同一模型状态；项目包含物理自检与回归测试。',
					en: 'Separated physics computation from 2D/3D rendering so interactions and plots consume the same model state; includes physics checks and regression tests.',
				},
			],
		},
		{
			projectId: 'satellite-overpass',
			title: { zh: '卫星过境预报与可见性计算', en: 'Satellite Pass Prediction & Visibility' },
			org: { zh: 'C++20 / SGP4 / Google Test', en: 'C++20 / SGP4 / Google Test' },
			period: { zh: '2026.02 · 个人开源', en: 'Feb 2026 · Personal Open Source' },
			bullets: [
				{
					zh: '实现 SGP4/SDP4 轨道传播与 ECI、ECEF、地平坐标转换，输出预测过境窗口及仰角、方位角；配套 Google Test。',
					en: 'Implemented SGP4/SDP4 propagation and ECI/ECEF/local coordinate transforms for predicted pass windows, elevations and azimuths; tested with Google Test.',
				},
			],
		},
	],
	awards: [
		{
			zh: '海峡两岸暨港澳地区大学生计算机创新作品赛全国一等奖（团队负责人）',
			en: 'National First Prize, Cross-Strait, Hong Kong and Macao Collegiate Computer Innovation Competition (team lead)',
		},
		{
			zh: '大学生无人方程式大赛国家级二、三等奖；湖北省级赛事奖项',
			en: 'National Second and Third Prizes in collegiate driverless formula racing; provincial competition awards in Hubei',
		},
		{
			zh: '2026 年湖北本科毕业论文（设计）评审联盟优秀学位论文',
			en: '2026 Outstanding Undergraduate Thesis, Hubei Undergraduate Thesis Review Alliance',
		},
		{
			zh: '国家励志奖学金、东风-孟少农奖学金、人民奖学金',
			en: 'National Encouragement, Dongfeng–Meng Shaonong and People’s Scholarships',
		},
	],
	skills: {
		zh: ['C++17/20', 'Python', 'ROS 1/2', 'PCL / LiDAR', 'CUDA', 'Linux / WSL', 'CMake / Git / CI', 'Docker / Gazebo'],
		en: ['C++17/20', 'Python', 'ROS 1/2', 'PCL / LiDAR', 'CUDA', 'Linux / WSL', 'CMake / Git / CI', 'Docker / Gazebo'],
	},
} satisfies {
	name: string;
	nameLocal: string;
	title: Bilingual;
	contact: { email: string; github: string; website: string };
	summary: Bilingual;
	education: ResumeEntry[];
	experience: ResumeEntry[];
	projects: (ResumeEntry & { projectId: string })[];
	awards: Bilingual[];
	skills: { zh: string[]; en: string[] };
};
