import type { GithubLanguages, GithubRepo } from '../types';

// Snapshot público verificado em 11/12/2026. Usado apenas quando API e cache não estão disponíveis.
export const fallbackCapturedAt = '2026-12-11T12:00:00.000Z';

const repo = (
  id: number,
  name: string,
  created_at: string,
  updated_at: string,
  pushed_at: string,
  language: string | null,
  stargazers_count = 0,
  forks_count = 0,
  homepage: string | null = null,
  description: string | null = null,
  fork = false,
): GithubRepo => ({
  id,
  name,
  full_name: `felipinhobxd/${name}`,
  html_url: `https://github.com/felipinhobxd/${name}`,
  description,
  fork,
  created_at,
  updated_at,
  pushed_at,
  homepage,
  stargazers_count,
  forks_count,
  language,
  archived: false,
  default_branch: 'main',
  languages_url: `https://api.github.com/repos/felipinhobxd/${name}/languages`,
});

export const fallbackRepos: GithubRepo[] = [
  repo(1471157810, 'FreeChessAnalysis', '2026-11-25T03:20:47Z', '2026-11-25T03:42:17Z', '2026-12-05T05:48:10Z', 'JavaScript', 0, 0, 'https://freechessanalysis.vercel.app'),
  repo(1353870818, 'Sindrome-Chat-Overlay', '2026-09-01T17:55:31Z', '2026-11-10T00:00:47Z', '2026-12-07T11:33:55Z', 'Python', 3),
  repo(1367894890, 'leilao-Pokemon', '2026-09-13T01:44:33Z', '2026-10-28T20:17:03Z', '2026-12-02T17:02:05Z', 'PLpgSQL', 0, 0, 'https://leilaopokemon.vercel.app'),
  repo(1259981611, 'NoMeuBairro', '2026-06-05T03:39:10Z', '2026-10-07T19:41:20Z', '2026-10-07T19:41:16Z', 'TypeScript', 4, 3, 'https://nomeubairro.vercel.app'),
  repo(1382625388, 'OrganizaEstudo', '2026-09-23T02:47:41Z', '2026-09-29T20:51:19Z', '2026-09-29T20:50:19Z', 'Python'),
  repo(1196549727, 'SindromeSite', '2026-03-30T20:05:19Z', '2026-09-21T18:38:34Z', '2026-07-20T18:16:19Z', 'JavaScript', 1),
  repo(1374949757, 'ascendara', '2026-09-17T19:10:18Z', '2026-09-21T18:16:43Z', '2026-09-30T17:59:06Z', 'JavaScript', 0, 0, 'https://ascendara.app/contributors', 'Skip extracting files, navigating setup processes, or any unnecessary hassles.', true),
  repo(1370557916, 'ChatDeusApp', '2026-09-14T20:57:25Z', '2026-09-15T02:48:46Z', '2026-09-15T02:50:10Z', 'Python'),
  repo(1363111700, 'ChatPlays', '2026-09-09T19:04:05Z', '2026-09-14T22:47:25Z', '2026-09-14T22:48:20Z', 'Python', 2, 0, 'https://github.com/felipinhobxd/ChatPlays', 'Let Twitch and YouTube chat control emulators, Minecraft, or almost any keyboard-driven game — with fully customizable chat controls.'),
  repo(1343293656, 'felipinhobxd', '2026-08-23T01:51:54Z', '2026-08-23T01:54:31Z', '2026-12-11T08:45:09Z', null),
  repo(1265448885, 'Python-course', '2026-06-10T19:34:20Z', '2026-08-22T03:44:02Z', '2026-08-22T03:43:54Z', 'Python'),
  repo(1179345221, 'VisuALG-logic-course', '2026-03-11T23:59:27Z', '2026-05-27T18:39:49Z', '2026-05-27T00:17:45Z', null, 0, 0, null, "Programming logic exercises and challenges developed in Portugol (VisualG) during Nelio Alves's Algorithms course."),
];

export const fallbackLanguages: GithubLanguages = {
  ORIGAMI: { TypeScript: 135565, CSS: 23639, Python: 16907, HTML: 958, JavaScript: 553 },
  FreeChessAnalysis: { JavaScript: 457416, PLpgSQL: 77251, Java: 31884, Shell: 6551, Python: 2586, C: 286, TypeScript: 86 },
  'Sindrome-Chat-Overlay': { Python: 637740, Java: 255698, Batchfile: 3179, 'Inno Setup': 2783, PowerShell: 1515 },
  'leilao-Pokemon': { PLpgSQL: 713365, JavaScript: 553708, TypeScript: 422951, CSS: 40445, Python: 9787, PowerShell: 5760 },
  NoMeuBairro: { TypeScript: 919701, PLpgSQL: 133948, JavaScript: 84437, CSS: 38230, HTML: 4487 },
  OrganizaEstudo: { Python: 683179, TypeScript: 662156, PLpgSQL: 385385, JavaScript: 346611, CSS: 30265, PowerShell: 12749 },
  SindromeSite: { JavaScript: 5413, CSS: 4955, HTML: 4354 },
  ChatDeusApp: { Python: 111992, HTML: 3951, JavaScript: 2980 },
  ChatPlays: { Python: 130729, Batchfile: 343 },
  'Python-course': { Python: 11867 },
  'VisuALG-logic-course': {},
};
