import { readFileSync, writeFileSync } from 'node:fs';

const levels = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE'];
const fills = ['#141c15', '#263f20', '#46702c', '#7cb545', '#b6f36a'];
const query = `{ user(login: "${process.env.GITHUB_REPOSITORY_OWNER}") { contributionsCollection { contributionCalendar {
  totalContributions weeks { contributionDays { weekday contributionLevel } } } } } }`;

const response = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
  body: JSON.stringify({ query }),
});
const calendar = (await response.json()).data?.user?.contributionsCollection?.contributionCalendar;
if (!calendar?.weeks?.length) throw new Error(`No contribution data (HTTP ${response.status})`);

const paths = levels.map((level, i) => {
  const d = calendar.weeks.flatMap((week, x) => week.contributionDays
    .filter((day) => day.contributionLevel === level)
    .map((day) => `M${x * 15} ${day.weekday * 15}h12v12h-12z`)).join('');
  return `<path fill="${fills[i]}" d="${d}"/>`;
}).join('');

const update = (file, replacements) => {
  let content = readFileSync(file, 'utf8');
  for (const [pattern, value] of replacements) {
    if (!pattern.test(content)) throw new Error(`${pattern} not found in ${file}`);
    content = content.replace(pattern, value);
  }
  writeFileSync(file, content);
};
const label = [/\d+ contributions in the last year/g, `${calendar.totalContributions} contributions in the last year`];

update('assets/activity.svg', [
  [/viewBox="0 0 \d+ 102" shape-rendering="crispEdges">.*?<\/svg>/s, `viewBox="0 0 ${calendar.weeks.length * 15 - 3} 102" shape-rendering="crispEdges">${paths}</svg>`],
  label,
]);
update('README.md', [label]);
console.log(`${calendar.totalContributions} contributions, ${calendar.weeks.length} weeks`);
