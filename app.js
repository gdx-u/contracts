const HEROES = [
    ['D.Mon', 'Tank'], ['D.Va', 'Tank'], ['Domina', 'Tank'], ['Doomfist', 'Tank'], ['Hazard', 'Tank'], ['Junker Queen', 'Tank'], ['Mauga', 'Tank'], ['Orisa', 'Tank'], ['Ramattra', 'Tank'], ['Reinhardt', 'Tank'], ['Roadhog', 'Tank'], ['Sigma', 'Tank'], ['Winston', 'Tank'], ['Wrecking Ball', 'Tank'], ['Zarya', 'Tank'],
    ['Anran', 'Damage'], ['Ashe', 'Damage'], ['Bastion', 'Damage'], ['Cassidy', 'Damage'], ['Echo', 'Damage'], ['Emre', 'Damage'], ['Freja', 'Damage'], ['Genji', 'Damage'], ['Hanzo', 'Damage'], ['Junkrat', 'Damage'], ['Mei', 'Damage'], ['Pharah', 'Damage'], ['Reaper', 'Damage'], ['Shion', 'Damage'], ['Sierra', 'Damage'], ['Sojourn', 'Damage'], ['Soldier: 76', 'Damage'], ['Sombra', 'Damage'], ['Symmetra', 'Damage'], ['Torbjörn', 'Damage'], ['Tracer', 'Damage'], ['Vendetta', 'Damage'], ['Venture', 'Damage'], ['Widowmaker', 'Damage'],
    ['Ana', 'Support'], ['Baptiste', 'Support'], ['Brigitte', 'Support'], ['Doctrine', 'Support'], ['Illari', 'Support'], ['Jetpack Cat', 'Support'], ['Juno', 'Support'], ['Kiriko', 'Support'], ['Lifeweaver', 'Support'], ['Lúcio', 'Support'], ['Mercy', 'Support'], ['Mizuki', 'Support'], ['Moira', 'Support'], ['Wuyang', 'Support'], ['Zenyatta', 'Support']
].map(([name, role]) => ({ name, role }));
const STORAGE_KEY = 'ow-contract-board-v1';
const SAVE_VERSION = 24;
const SAVE_VERSIONS = Array.from({ length: SAVE_VERSION }, (_, i) => i + 1);
const ROLES = ['Tank', 'Damage', 'Support'];
const RANKS = [
    { name: 'Recruit', min: 0, max: 15 },
    { name: 'Agent', min: 15, max: 40 },
    { name: 'Specialist', min: 40, max: 75 },
    { name: 'Veteran', min: 75, max: 120 },
    { name: 'Elite', min: 120, max: 180 },
    { name: 'Legend', min: 180, max: 260 },
    { name: 'Commander', min: 260, max: 360 },
    { name: 'Director', min: 360, max: 500 },
    { name: 'Vanguard', min: 500, max: 700 },
    { name: 'Overwatch', min: 700, max: 950 },
    { name: 'Operative', min: 950, max: 1250 },
    { name: 'Enforcer', min: 1250, max: 1600 },
    { name: 'Sentinel', min: 1600, max: 2000 },
    { name: 'Pathfinder', min: 2000, max: 2450 },
    { name: 'Strategist', min: 2450, max: 2950 },
    { name: 'Warden', min: 2950, max: 3500 },
    { name: 'Architect', min: 3500, max: 4100 },
    { name: 'Sovereign', min: 4100, max: 4750 },
    { name: 'Paragon', min: 4750, max: 5450 },
    { name: 'Grandmaster', min: 5450, max: 6200 },
    { name: 'Apex', min: 6200, max: 7000 },
    { name: 'Ascendant', min: 7000, max: 7850 },
    { name: 'Immortal', min: 7850, max: 8750 },
    { name: 'Eternal', min: 8750, max: 9700 },
    { name: 'Citadel', min: 9700, max: 10700 },
    { name: 'Nemesis', min: 10700, max: 11750 },
    { name: 'Celestial', min: 11750, max: 12850 },
    { name: 'Overlord', min: 12850, max: 14000 },
    { name: 'Transcendent', min: 14000, max: 15200 },
    { name: 'Exemplar', min: 15200, max: 16450 },
    { name: 'Titan', min: 16450, max: 17750 },
    { name: 'Conqueror', min: 17750, max: 19100 },
    { name: 'Luminary', min: 19100, max: 20500 },
    { name: 'Imperator', min: 20500, max: 21950 },
    { name: 'Zenith', min: 21950, max: 23450 },
    { name: 'Arcadian', min: 23450, max: 25000 },
    { name: 'Olympian', min: 25000, max: 26600 },
    { name: 'Champion', min: 26600, max: 28250 },
    { name: 'Grand Marshal', min: 28250, max: 29950 },
    { name: 'Paragon Prime', min: 29950, max: 31700 },
    { name: 'Arbiter', min: 31700, max: 33500 },
    { name: 'High Command', min: 33500, max: 35350 },
    { name: 'Starwarden', min: 35350, max: 37250 },
    { name: 'Omniguard', min: 37250, max: 39200 },
    { name: 'Prime', min: 39200, max: 41200 },
    { name: 'Ascendant Prime', min: 41200, max: 43300 },
    { name: 'Mythic Vanguard', min: 43300, max: 45500 },
    { name: 'Aegis', min: 45500, max: 47800 },
    { name: 'Apex Commander', min: 47800, max: 50200 },
    { name: 'Eternal Apex', min: 50200, max: null },
    ...(() => {
        const themes = [
            'Obsidian', 'Radiant', 'Astral', 'Solar', 'Lunar', 'Nova', 'Nebula', 'Quantum', 'Voidborn', 'Aetheric',
            'Arcane', 'Imperial', 'Primordial', 'Infinite', 'Cosmic', 'Omniversal', 'Chronal', 'Stellar', 'Zenithal', 'Absolute'
        ];
        const divisions = ['Initiate', 'Adept', 'Guardian', 'Marshal', 'Warden', 'Strategist', 'Paragon', 'Sovereign', 'Ascendant', 'Eternal'];
        const extended = [];
        let threshold = 50200;
        for (let index = 0; index < 200; index++) {
            threshold += 1800 + (index * 24);
            const theme = themes[Math.floor(index / 10)];
            const division = divisions[index % 10];
            extended.push({ name: `${theme} ${division}`, min: threshold, max: null, tier: theme, division: (index % 10) + 1 });
        }
        return extended;
    })()
];
const RANK_REWARDS = [
    { id: 'agent', rank: 'Agent', min: 15, credits: 4, title: 'Field Agent' },
    { id: 'specialist', rank: 'Specialist', min: 40, credits: 6, title: 'Contractor' },
    { id: 'veteran', rank: 'Veteran', min: 75, credits: 8, title: 'Veteran' },
    { id: 'elite', rank: 'Elite', min: 120, credits: 10, title: 'Ace' },
    { id: 'legend', rank: 'Legend', min: 180, credits: 12, title: 'Operator' },
    { id: 'commander', rank: 'Commander', min: 260, credits: 15, title: 'Commander' },
    { id: 'director', rank: 'Director', min: 360, credits: 18, title: 'Director' },
    { id: 'vanguard', rank: 'Vanguard', min: 500, credits: 22, title: 'Vanguard' },
    { id: 'overwatch', rank: 'Overwatch', min: 700, credits: 30, title: 'Overwatch' },
    ...RANKS.slice(10).map((rank, index) => {
        const rankNumber = RANKS.indexOf(rank) + 1;
        const credits = rankNumber <= 50 ? Math.min(20, 8 + Math.floor(index / 3)) : Math.min(18, 10 + Math.floor((rankNumber - 51) / 25));
        return {
            id: `rank-${rank.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
            rank: rank.name, min: rank.min, credits, title: rank.name
        };
    })
];
function metricAchievement(id, name, description, category, target, getter, reward = 10, title = null) {
    const item = { id, name, description, category, reward, progress: s => [Math.min(target, getter(s)), target], test: s => getter(s) >= target };
    if (title)
        item.title = title;
    return item;
}
const ACHIEVEMENTS = [
    { id: 'first-job', name: 'First Assignment', description: 'Complete your first contract.', reward: 5, test: s => s.contractsCompleted >= 1, title: 'Field Agent' },
    { id: 'five-jobs', name: 'Regular', description: 'Complete 5 contracts.', reward: 6, test: s => s.contractsCompleted >= 5 },
    { id: 'twenty-five-jobs', name: 'On the Books', description: 'Complete 25 contracts.', reward: 12, test: s => s.contractsCompleted >= 25, title: 'Contractor' },
    { id: 'hundred-jobs', name: 'Old Hand', description: 'Complete 100 contracts.', reward: 25, test: s => s.contractsCompleted >= 100, title: 'Veteran' },
    { id: 'first-win', name: 'First Victory', description: 'Record your first win.', reward: 5, test: s => s.wins >= 1 },
    { id: 'streak-three', name: 'Three in a Row', description: 'Reach a 3-match win streak.', reward: 8, test: s => s.bestStreak >= 3 },
    { id: 'streak-five', name: 'Unstoppable', description: 'Reach a 5-match win streak.', reward: 15, test: s => s.bestStreak >= 5, title: 'Ace' },
    { id: 'twenty-five-matches', name: 'Clocking In', description: 'Play 25 matches.', reward: 10, test: s => s.matches >= 25 },
    { id: 'ten-heroes', name: 'Wide Roster', description: 'Play 10 different heroes.', reward: 10, test: s => new Set(s.results.map(r => r.hero)).size >= 10, title: 'Collector' },
    { id: 'all-roles', name: 'All-Rounder', description: 'Win at least once in every role.', reward: 12, test: s => new Set(s.results.filter(r => r.won).map(r => r.role)).size === 3, title: 'All-Rounder' },
    { id: 'twenty-heroes', name: 'Roster Tourist', description: 'Play 20 different heroes.', reward: 18, test: s => new Set(s.results.map(r => r.hero)).size >= 20 },
    { id: 'first-operation', name: 'Mission Accomplished', description: 'Finish a special operation.', reward: 12, test: s => s.operationsCompleted >= 1, title: 'Operator' },
    { id: 'five-bounties', name: 'Bounty Hunter', description: 'Collect 5 wanted bounties.', reward: 12, test: s => s.bountiesCompleted >= 5 },
    { id: 'fifty-wins', name: 'Reliable', description: 'Record 50 wins.', reward: 20, test: s => s.wins >= 50 },
    { id: 'first-potg', name: 'The Highlight Reel', description: 'Record a Play of the Game.', reward: 8, test: s => s.results.some(r => r.performance?.potg) },
    { id: 'three-mvps', name: 'Player of the Match', description: 'Record 3 MVP performances.', reward: 15, test: s => s.results.filter(r => r.performance?.mvp).length >= 3 },
    { id: 'five-potgs', name: 'Roll the Credits', description: 'Record 5 Play of the Game awards.', reward: 16, test: s => s.results.filter(r => r.performance?.potg).length >= 5, title: 'Highlight Reel' },
    { id: 'first-teamkill', name: 'Team Eraser', description: 'Record your first team kill.', reward: 8, test: s => s.results.some(r => r.performance?.teamKill) },
    { id: 'ten-operations', name: 'Operations Veteran', description: 'Clear 10 special operations.', reward: 18, test: s => s.operationsCompleted >= 10, title: 'Veteran Operator' },
    { id: 'twenty-five-operations', name: 'Long Service', description: 'Clear 25 special operations.', reward: 30, test: s => s.operationsCompleted >= 25, title: 'Chief Operator' },
    { id: 'contract-streak-five', name: 'Paper Trail', description: 'Complete 5 contracts in a row without a miss.', reward: 15, test: s => s.bestContractStreak >= 5, title: 'Closer' },
    { id: 'ten-runs', name: 'Back on the Board', description: 'Start 10 separate runs.', reward: 15, test: s => s.runsStarted >= 10 },
    { id: 'full-campaign', name: 'Campaign Complete', description: 'Finish an eight-operation run campaign.', reward: 20, test: s => s.runHistory.some(r => r.operationsCompleted >= r.operationsTotal && r.operationsTotal >= 8) || !!s.run?.operationCampaignComplete, title: 'Campaigner' },
    { id: 'hundred-matches', name: 'A Familiar Face', description: 'Record 100 matches.', reward: 25, test: s => s.matches >= 100 },
    { id: 'thirty-heroes', name: 'Wide Deployment', description: 'Play 30 different heroes.', reward: 20, test: s => new Set(s.results.map(r => r.hero)).size >= 30, title: 'Pathfinder' },
    metricAchievement('wins-10', 'Ten on the Board', 'Record 10 wins.', 'Matches', 10, s => s.wins, 8),
    metricAchievement('wins-25', 'Quarter Century', 'Record 25 wins.', 'Matches', 25, s => s.wins, 12),
    metricAchievement('wins-100', 'Centurion', 'Record 100 wins.', 'Matches', 100, s => s.wins, 22, 'Centurion'),
    metricAchievement('wins-250', 'Winning Habit', 'Record 250 wins.', 'Matches', 250, s => s.wins, 35),
    metricAchievement('matches-50', 'Fifty Matches', 'Finish 50 matches.', 'Matches', 50, s => s.matches, 10),
    metricAchievement('matches-250', 'Regular Deployment', 'Finish 250 matches.', 'Matches', 250, s => s.matches, 20),
    metricAchievement('matches-500', 'Long Campaign', 'Finish 500 matches.', 'Matches', 500, s => s.matches, 35, 'Old Guard'),
    metricAchievement('contracts-10', 'Getting Established', 'Complete 10 contracts.', 'Contracts', 10, s => s.contractsCompleted, 8),
    metricAchievement('contracts-50', 'Reliable Contractor', 'Complete 50 contracts.', 'Contracts', 50, s => s.contractsCompleted, 15),
    metricAchievement('contracts-250', 'Office Fixture', 'Complete 250 contracts.', 'Contracts', 250, s => s.contractsCompleted, 30, 'Fixer'),
    metricAchievement('heroes-5', 'Try Something New', 'Play 5 different heroes.', 'Roster', 5, s => new Set(s.results.map(r => r.hero)).size, 7),
    metricAchievement('heroes-15', 'Roster Regular', 'Play 15 different heroes.', 'Roster', 15, s => new Set(s.results.map(r => r.hero)).size, 12),
    metricAchievement('heroes-40', 'Wide Experience', 'Play 40 different heroes.', 'Roster', 40, s => new Set(s.results.map(r => r.hero)).size, 25, 'Versatile'),
    metricAchievement('heroes-54', 'The Whole Roster', 'Play all 54 heroes.', 'Roster', 54, s => new Set(s.results.map(r => r.hero)).size, 45, 'Completionist'),
    metricAchievement('potgs-10', 'Highlight Regular', 'Record 10 POTGs.', 'Performance', 10, s => s.results.filter(r => r.performance?.potg).length, 14),
    metricAchievement('potgs-25', 'Made for the Replay', 'Record 25 POTGs.', 'Performance', 25, s => s.results.filter(r => r.performance?.potg).length, 25, 'Showstopper'),
    metricAchievement('mvps-1', 'Standout', 'Record your first MVP.', 'Performance', 1, s => s.results.filter(r => r.performance?.mvp).length, 7),
    metricAchievement('mvps-10', 'Most Valuable', 'Record 10 MVPs.', 'Performance', 10, s => s.results.filter(r => r.performance?.mvp).length, 20, 'Most Valuable'),
    metricAchievement('teamkills-5', 'Team Breaker', 'Record 5 team kills.', 'Performance', 5, s => s.results.filter(r => r.performance?.teamKill).length, 12),
    metricAchievement('teamkills-15', 'Wipeout', 'Record 15 team kills.', 'Performance', 15, s => s.results.filter(r => r.performance?.teamKill).length, 22),
    metricAchievement('environmental-10', 'Gravity Check', 'Record 10 environmental kills.', 'Performance', 10, s => s.results.reduce((n, r) => n + (r.performance?.environmentalKills || 0), 0), 12),
    metricAchievement('multikills-10', 'Combo Breaker', 'Record 10 multikills.', 'Performance', 10, s => s.results.reduce((n, r) => n + (r.performance?.multikills || 0), 0), 15),
    metricAchievement('s-grades-5', 'Top of the Class', 'Earn five S-grade match reports.', 'Performance', 5, s => s.results.filter(r => r.grade === 'S').length, 15),
    metricAchievement('s-grades-20', 'Consistently Excellent', 'Earn twenty S-grade match reports.', 'Performance', 20, s => s.results.filter(r => r.grade === 'S').length, 28, 'Ace Operator'),
    metricAchievement('operations-5', 'Getting Things Done', 'Clear 5 operations.', 'Operations', 5, s => s.operationsCompleted, 10),
    metricAchievement('operations-50', 'Operations Mainstay', 'Clear 50 operations.', 'Operations', 50, s => s.operationsCompleted, 25),
    metricAchievement('operations-100', 'The Specialist', 'Clear 100 operations.', 'Operations', 100, s => s.operationsCompleted, 40, 'Operations Chief'),
    metricAchievement('bounties-10', 'No Loose Ends', 'Collect 10 bounties.', 'Operations', 10, s => s.bountiesCompleted, 12),
    metricAchievement('bounties-25', 'Bounty Board Regular', 'Collect 25 bounties.', 'Operations', 25, s => s.bountiesCompleted, 22),
    metricAchievement('campaigns-5', 'Campaign Regular', 'Complete five full operation campaigns.', 'Operations', 5, s => s.runHistory.filter(r => r.operationsTotal > 0 && r.operationsCompleted >= r.operationsTotal).length + (s.run?.operationCampaignComplete ? 1 : 0), 25),
    metricAchievement('contract-streak-10', 'No Paperwork Left', 'Complete 10 contracts in a row.', 'Contracts', 10, s => s.bestContractStreak || 0, 18),
    metricAchievement('contract-streak-15', 'Perfect Filing', 'Complete 15 contracts in a row.', 'Contracts', 15, s => s.bestContractStreak || 0, 28, 'Closer'),
    metricAchievement('runs-25', 'Back Again', 'Start 25 runs.', 'Career', 25, s => s.runsStarted, 15),
    metricAchievement('runs-50', 'Always on Assignment', 'Start 50 runs.', 'Career', 50, s => s.runsStarted, 25),
    metricAchievement('eliminations-2500', 'Elimination Ledger', 'Record 2,500 eliminations.', 'Performance', 2500, s => s.results.reduce((n, r) => n + (r.performance?.eliminations || 0), 0), 20),
    metricAchievement('finalblows-500', 'Finisher', 'Record 500 final blows.', 'Performance', 500, s => s.results.reduce((n, r) => n + (r.performance?.finalBlows || 0), 0), 20),
    metricAchievement('assists-2500', 'Utility Specialist', 'Record 250 utility assists across your career.', 'Performance', 250, s => s.results.reduce((n, r) => n + (r.performance?.assists || 0), 0), 16)
];
ACHIEVEMENTS.push(metricAchievement('wins-500', 'Five Hundred Victories', 'Record 500 wins.', 'Matches', 500, s => s.wins, 45, 'Veteran Winner'), metricAchievement('matches-1000', 'The Regular', 'Finish 1,000 matches.', 'Matches', 1000, s => s.matches, 50, 'Fixture'), metricAchievement('contracts-500', 'The Office', 'Complete 500 contracts.', 'Contracts', 500, s => s.contractsCompleted, 50, 'Office Fixture'), metricAchievement('operations-50', 'Campaign Architect', 'Clear 50 operations.', 'Operations', 50, s => s.operationsCompleted, 45, 'Campaign Architect'), metricAchievement('bounties-50', 'No Loose Ends', 'Clear 50 bounties.', 'Operations', 50, s => s.bountiesCompleted, 30), metricAchievement('quests-50', 'Permanent Assignment', 'Complete 50 field challenges.', 'Career', 50, s => s.questCompletions || 0, 30), metricAchievement('quests-150', 'A Very Long List', 'Complete 150 field challenges.', 'Career', 150, s => s.questCompletions || 0, 55, 'Taskmaster'), metricAchievement('run-25-long', 'Seasoned Operator', 'Archive 25 runs with at least five matches.', 'Career', 25, s => s.runHistory.filter(r => (r.matches || 0) >= 5).length, 30), metricAchievement('role-tank-wins-25', 'Tank Mainstay', 'Win 25 Tank matches.', 'Roster', 25, s => s.results.filter(r => r.won && r.role === 'Tank').length, 18), metricAchievement('role-damage-wins-25', 'Damage Mainstay', 'Win 25 Damage matches.', 'Roster', 25, s => s.results.filter(r => r.won && r.role === 'Damage').length, 18), metricAchievement('role-support-wins-25', 'Support Mainstay', 'Win 25 Support matches.', 'Roster', 25, s => s.results.filter(r => r.won && r.role === 'Support').length, 18), metricAchievement('deaths-1000', 'Still Standing', 'Record 1,000 total deaths.', 'Matches', 1000, s => s.results.reduce((n, r) => n + (r.performance?.deaths || 0), 0), 20), metricAchievement('deaths-under-3-10', 'Careful Footwork', 'Finish 10 matches with 3 or fewer deaths.', 'Performance', 10, s => s.results.filter(r => (r.performance?.deaths || 0) <= 3).length, 18), metricAchievement('s-grades-50', 'Peak Form', 'Earn 50 S-grade match reports.', 'Performance', 50, s => s.results.filter(r => r.grade === 'S').length, 45, 'Peak Form'), metricAchievement('potgs-50', 'The Main Event', 'Record 50 POTGs.', 'Performance', 50, s => s.results.filter(r => r.performance?.potg).length, 45), metricAchievement('mvps-25', 'Team Recognised', 'Record 25 MVPs.', 'Performance', 25, s => s.results.filter(r => r.performance?.mvp).length, 35), metricAchievement('different-roles-100', 'No Fixed Role', 'Play 100 matches in each role.', 'Roster', 100, s => Math.min(...['Tank', 'Damage', 'Support'].map(role => s.results.filter(r => r.role === role).length)), 35), { id: 'secret-comeback-10', name: 'From the Brink', description: 'Win 10 matches immediately after a recorded defeat.', category: 'Hidden', reward: 25, secret: true, test: s => { let count = 0; for (let i = 1; i < s.results.length; i++)
        if (!s.results[i - 1].won && s.results[i].won)
            count++; return count >= 10; } }, { id: 'secret-five-potgs-run', name: 'Lights, Camera, Action', description: 'Earn five POTGs in a single run.', category: 'Hidden', reward: 30, secret: true, test: s => { const byRun = {}; for (const r of s.results)
        if (r.performance?.potg)
            byRun[r.runNumber] = (byRun[r.runNumber] || 0) + 1; return Object.values(byRun).some(n => n >= 5); } }, { id: 'secret-hero-10wins', name: 'One-Trick Territory', description: 'Win 10 matches with a single hero.', category: 'Hidden', reward: 25, secret: true, test: s => { const tally = {}; for (const r of s.results)
        if (r.won)
            tally[r.hero] = (tally[r.hero] || 0) + 1; return Object.values(tally).some(n => n >= 10); } });
const OPERATIONS = [
    { id: 'role-tour-v2', category: 'Versatility', title: 'Three-Lane Tour', description: 'Play one match in each role. Wins are not required.', steps: [{ kind: 'role-play', role: 'Tank', label: 'Play Tank' }, { kind: 'role-play', role: 'Damage', label: 'Play Damage' }, { kind: 'role-play', role: 'Support', label: 'Play Support' }], xp: 18, credits: 12 },
    { id: 'role-sweep-v2', category: 'Versatility', title: 'Cross-Role Sweep', description: 'Win once in each role. Complete the sweep over separate matches.', steps: [{ kind: 'role-win', role: 'Tank', label: 'Win as Tank' }, { kind: 'role-win', role: 'Damage', label: 'Win as Damage' }, { kind: 'role-win', role: 'Support', label: 'Win as Support' }], xp: 24, credits: 16 },
    { id: 'roster-survey', category: 'Versatility', title: 'Roster Survey', description: 'Play five different heroes during this operation.', steps: Array.from({ length: 5 }, (_, i) => ({ kind: 'unique-play', label: `Play a different hero (${i + 1}/5)` })), xp: 22, credits: 15 },
    { id: 'new-faces-v2', category: 'Versatility', title: 'New Faces', description: 'Win three matches using three different heroes.', steps: Array.from({ length: 3 }, (_, i) => ({ kind: 'unique-win', label: `Win with a different hero (${i + 1}/3)` })), xp: 22, credits: 16 },
    { id: 'three-victories-v2', category: 'Momentum', title: 'Three Victories', description: 'Record three wins. They do not need to be consecutive.', steps: Array.from({ length: 3 }, (_, i) => ({ kind: 'any-win', label: `Record a win (${i + 1}/3)` })), xp: 20, credits: 14 },
    { id: 'hot-streak', category: 'Momentum', title: 'Hot Streak', description: 'Win three matches in a row. A loss resets the streak.', steps: [{ kind: 'win-streak', target: 3, label: 'Win three consecutive matches' }], xp: 28, credits: 20 },
    { id: 'comeback-ticket', category: 'Momentum', title: 'Comeback Ticket', description: 'Take a loss, then win your next recorded match.', steps: [{ kind: 'comeback-win', label: 'Win a match immediately after a loss' }], xp: 20, credits: 15 },
    { id: 'long-queue-v2', category: 'Endurance', title: 'Long Queue', description: 'Finish six matches while this operation is active.', steps: Array.from({ length: 6 }, (_, i) => ({ kind: 'match-play', label: `Finish a match (${i + 1}/6)` })), xp: 24, credits: 18 },
    { id: 'contract-run-v2', category: 'Contracting', title: 'Contract Run', description: 'Complete four contracts of any difficulty.', steps: Array.from({ length: 4 }, (_, i) => ({ kind: 'contract', label: `Complete a contract (${i + 1}/4)` })), xp: 24, credits: 18 },
    { id: 'priority-paperwork', category: 'Contracting', title: 'Priority Paperwork', description: 'Complete three Medium-or-higher contracts.', steps: [{ kind: 'contract-difficulty', difficulty: ['medium', 'hard'], target: 3, label: 'Complete 3 Medium-or-higher contracts' }], xp: 28, credits: 20 },
    { id: 'wanted-circuit-v2', category: 'Wanted', title: 'Wanted Circuit', description: 'Clear three bounty targets by winning with the named heroes.', steps: Array.from({ length: 3 }, (_, i) => ({ kind: 'bounty', label: `Clear a bounty (${i + 1}/3)` })), xp: 26, credits: 20 },
    { id: 'potg-hunter', category: 'Performance', title: 'POTG Hunter', description: 'Record Play of the Game in a match report.', steps: [{ kind: 'accolade', accolade: 'potg', label: 'Record Play of the Game' }], xp: 20, credits: 14 },
    { id: 'mvp-standard', category: 'Performance', title: 'MVP Standard', description: 'Record two MVP performances during this operation.', steps: [{ kind: 'accolade-total', accolade: 'mvp', target: 2, label: 'Record 2 MVPs' }], xp: 25, credits: 18 },
    { id: 'team-eraser', category: 'Performance', title: 'Team Eraser', description: 'Record two team kills during this operation.', steps: [{ kind: 'accolade-total', accolade: 'teamKill', target: 2, label: 'Record 2 team kills' }], xp: 25, credits: 18 },
    { id: 'highlight-collection-v2', category: 'Performance', title: 'Highlight Collection', description: 'Collect a POTG, an MVP and a team kill. They can be earned in separate matches.', steps: [{ kind: 'accolade', accolade: 'potg', label: 'Record Play of the Game' }, { kind: 'accolade', accolade: 'mvp', label: 'Record MVP' }, { kind: 'accolade', accolade: 'teamKill', label: 'Record a team kill' }], xp: 30, credits: 22 },
    { id: 'elimination-benchmark', category: 'Performance', title: 'Elimination Benchmark', description: 'Record at least 12 eliminations in a single match.', steps: [{ kind: 'stat', metric: 'eliminations', threshold: 12, label: 'Reach 12 eliminations in one match' }], xp: 22, credits: 15 },
    { id: 'final-blow-specialist', category: 'Performance', title: 'Final Blow Specialist', description: 'Record at least 6 final blows in a single match.', steps: [{ kind: 'stat', metric: 'finalBlows', threshold: 6, label: 'Reach 6 final blows in one match' }], xp: 24, credits: 16 },
    { id: 'assist-leader', category: 'Survival', title: 'Controlled Engagement', description: 'Finish two matches with six or fewer deaths in each.', steps: [{ kind: 'clean-match-streak', deathLimit: 6, target: 2, label: 'Finish 2 matches with 6 or fewer deaths' }], xp: 22, credits: 15 },
    { id: 'environmental-control', category: 'Performance', title: 'Environmental Control', description: 'Record two environmental kills across your matches.', steps: [{ kind: 'stat-total', metric: 'environmentalKills', target: 2, label: 'Record 2 environmental kills' }], xp: 24, credits: 17 },
    { id: 'multi-kill-chain', category: 'Performance', title: 'Multi-kill Chain', description: 'Record three multikills across your matches.', steps: [{ kind: 'stat-total', metric: 'multikills', target: 3, label: 'Record 3 multikills' }], xp: 26, credits: 18 },
    { id: 'support-backbone', category: 'Role Orders', title: 'Support Backbone', description: 'Win two matches while playing Support.', steps: [{ kind: 'role-win', role: 'Support', label: 'Win as Support (1/2)' }, { kind: 'role-win', role: 'Support', label: 'Win as Support (2/2)' }], xp: 24, credits: 17 },
    { id: 'tank-line', category: 'Role Orders', title: 'Hold the Line', description: 'Win two matches while playing Tank.', steps: [{ kind: 'role-win', role: 'Tank', label: 'Win as Tank (1/2)' }, { kind: 'role-win', role: 'Tank', label: 'Win as Tank (2/2)' }], xp: 24, credits: 17 },
    { id: 'damage-pressure', category: 'Role Orders', title: 'Damage Pressure', description: 'Win three matches while playing Damage.', steps: Array.from({ length: 3 }, (_, i) => ({ kind: 'role-win', role: 'Damage', label: `Win as Damage (${i + 1}/3)` })), xp: 28, credits: 20 },
    { id: 'combined-arms', category: 'Performance', title: 'Combined Arms', description: 'In one match, record 12 eliminations and 5 final blows.', steps: [{ kind: 'stat-combo', requirements: [{ metric: 'eliminations', threshold: 12 }, { metric: 'finalBlows', threshold: 5 }], label: 'Reach 12 eliminations and 5 final blows in one match' }], xp: 30, credits: 22 },
    { id: 'hero-specialist', category: 'Mastery', title: 'Hero Specialist', description: 'Win three matches with your assigned hero.', assignHero: true, steps: [{ kind: 'assigned-hero-win', target: 3, label: 'Win three matches with [hero]' }], xp: 30, credits: 22 },
    { id: 'clutch-highlight', category: 'Performance', title: 'Clutch Highlight', description: 'Win a match and record Play of the Game in the same match.', steps: [{ kind: 'win-accolade', accolade: 'potg', label: 'Win a match with Play of the Game' }], xp: 26, credits: 18 },
    { id: 'role-rotation', category: 'Role Orders', title: 'Tank Through It', description: 'Finish four matches as Tank. Match results do not matter.', steps: Array.from({ length: 4 }, (_, i) => ({ kind: 'role-play', role: 'Tank', label: `Finish a Tank match (${i + 1}/4)` })), xp: 20, credits: 14 },
    { id: 'contract-variety', category: 'Contracting', title: 'Contract Variety', description: 'Complete one Easy, one Medium and one Hard-or-higher contract.', steps: [{ kind: 'contract-difficulty', difficulty: ['easy'], target: 1, label: 'Complete an Easy contract' }, { kind: 'contract-difficulty', difficulty: ['medium'], target: 1, label: 'Complete a Medium contract' }, { kind: 'contract-difficulty', difficulty: ['hard'], target: 1, label: 'Complete a Hard-or-higher contract' }], xp: 30, credits: 22 },
    { id: 'steady-aim', category: 'Performance', title: 'Steady Hands', description: 'Record at least 50 final blows across your match reports.', steps: [{ kind: 'stat-total', metric: 'finalBlows', target: 50, label: 'Record 50 final blows across matches' }], xp: 26, credits: 18 },
    { id: 'assist-network', category: 'Performance', title: 'Final Blow Ledger', description: 'Record 25 final blows across your match reports.', steps: [{ kind: 'stat-total', metric: 'finalBlows', target: 25, label: 'Record 25 final blows across matches' }], xp: 26, credits: 18 }
];
OPERATIONS.push({ id: 'clean-passage', category: 'Survival', title: 'Clean Passage', description: 'Finish three matches with five or fewer deaths in each.', steps: [{ kind: 'clean-match-streak', deathLimit: 5, target: 3, label: 'Finish 3 matches with 5 or fewer deaths' }], xp: 30, credits: 22 }, { id: 'iron-wall', category: 'Role Orders', title: 'Iron Wall', description: 'Win three matches as Tank. Losses do not erase earlier wins.', steps: [{ kind: 'role-total-win', role: 'Tank', target: 3, label: 'Win 3 Tank matches' }], xp: 29, credits: 20 }, { id: 'precision-ledger', category: 'Performance', title: 'Precision Ledger', description: 'Build a cumulative total of 40 final blows.', steps: [{ kind: 'stat-total', metric: 'finalBlows', target: 40, label: 'Record 40 final blows across matches' }], xp: 28, credits: 19 }, { id: 'assist-network-op', category: 'Performance', title: 'Measured Pressure', description: 'In one match, record 10 eliminations and 4 final blows.', steps: [{ kind: 'stat-combo', requirements: [{ metric: 'eliminations', threshold: 10 }, { metric: 'finalBlows', threshold: 4 }], label: 'Reach 10 eliminations and 4 final blows in one match' }], xp: 29, credits: 20 }, { id: 'second-wind', category: 'Momentum', title: 'Second Wind', description: 'Lose a match, win the next, then win one more.', steps: [{ kind: 'comeback-win', label: 'Win immediately after a defeat' }, { kind: 'any-win', label: 'Win another match' }], xp: 31, credits: 22 }, { id: 'the-long-con', category: 'Endurance', title: 'The Long Contract', description: 'Finish ten matches and complete at least four contracts.', steps: [{ kind: 'match-play', label: 'Finish match 1/10' }, { kind: 'match-play', label: 'Finish match 2/10' }, { kind: 'match-play', label: 'Finish match 3/10' }, { kind: 'match-play', label: 'Finish match 4/10' }, { kind: 'match-play', label: 'Finish match 5/10' }, { kind: 'match-play', label: 'Finish match 6/10' }, { kind: 'match-play', label: 'Finish match 7/10' }, { kind: 'match-play', label: 'Finish match 8/10' }, { kind: 'match-play', label: 'Finish match 9/10' }, { kind: 'match-play', label: 'Finish match 10/10' }], xp: 34, credits: 25 }, { id: 'spotlight-duo', category: 'Performance', title: 'Double Feature', description: 'Earn two POTGs and one MVP during this operation.', steps: [{ kind: 'accolade-total', accolade: 'potg', target: 2, label: 'Earn 2 POTGs' }, { kind: 'accolade-total', accolade: 'mvp', target: 1, label: 'Earn an MVP' }], xp: 32, credits: 24 }, { id: 'bounty-five', category: 'Wanted', title: 'Five Names', description: 'Clear five wanted targets. Each target must be won with its named hero.', steps: [{ kind: 'bounty-total', target: 5, label: 'Clear 5 bounties' }], xp: 35, credits: 26 }, { id: 'roster-eight', category: 'Versatility', title: 'Eight Deployments', description: 'Play eight different heroes during this operation.', steps: [{ kind: 'unique-play-total', target: 8, label: 'Play 8 different heroes' }], xp: 30, credits: 22 }, { id: 'boss-protocol', category: 'Boss Assignment', title: 'Boss Protocol', description: 'A three-stage performance check. Reach a solid stat line, then close the match with a win and POTG.', steps: [{ kind: 'stat-combo', requirements: [{ metric: 'eliminations', threshold: 12 }, { metric: 'finalBlows', threshold: 6 }], label: 'Reach 12 eliminations and 6 final blows' }, { kind: 'win-accolade', accolade: 'potg', label: 'Win a match and earn POTG' }, { kind: 'stat-max', metric: 'deaths', threshold: 5, label: 'Finish a match with 5 or fewer deaths' }], xp: 40, credits: 30 }, { id: 'crossfire-circuit', category: 'Versatility', title: 'Crossfire Circuit', description: 'Win one match as each role, in any order.', steps: [{ kind: 'role-total-win', role: 'Tank', target: 1, label: 'Win as Tank' }, { kind: 'role-total-win', role: 'Damage', target: 1, label: 'Win as Damage' }, { kind: 'role-total-win', role: 'Support', target: 1, label: 'Win as Support' }], xp: 32, credits: 24 }, { id: 'supply-chain', category: 'Contracting', title: 'Supply Chain', description: 'Complete five contracts and clear two bounties.', steps: [{ kind: 'contract-total', target: 5, label: 'Complete 5 contracts' }, { kind: 'bounty-total', target: 2, label: 'Clear 2 bounties' }], xp: 34, credits: 25 }, { id: 'forked-orders', category: 'Branching', title: 'Forked Orders', description: 'Choose one of two routes, then complete its different set of objectives.', branchOptions: [
        { id: 'precision', title: 'Precision route', description: 'Focus on final blows, then secure a victory.', steps: [{ kind: 'stat', metric: 'finalBlows', threshold: 8, label: 'Record 8 final blows in one match' }, { kind: 'any-win', label: 'Win a match' }] },
        { id: 'pressure', title: 'Pressure route', description: 'Build a useful stat line and earn a multikill.', steps: [{ kind: 'stat', metric: 'eliminations', threshold: 12, label: 'Record 12 eliminations in one match' }, { kind: 'accolade', accolade: 'teamKill', label: 'Record a team kill' }] }
    ], steps: [], xp: 36, credits: 27 }, { id: 'five-clean-matches', category: 'Survival', title: 'No Loose Ends', description: 'Complete four matches with five or fewer deaths in each.', steps: [{ kind: 'clean-match-streak', deathLimit: 5, target: 4, label: 'Finish 4 matches with 5 or fewer deaths' }], xp: 42, credits: 32 }, { id: 'operation-clutch', category: 'Performance', title: 'The Clutch File', description: 'Win two matches with POTG, then earn an MVP.', steps: [{ kind: 'win-accolade-total', accolade: 'potg', target: 2, label: 'Win 2 matches with POTG' }, { kind: 'accolade', accolade: 'mvp', label: 'Earn an MVP' }], xp: 38, credits: 29 }, { id: 'contract-trifecta', category: 'Contracting', title: 'Contract Trifecta', description: 'Complete three Hard-or-higher contracts. Every completed contract counts once.', steps: [{ kind: 'contract-difficulty', difficulty: ['hard'], target: 3, label: 'Complete 3 Hard-or-higher contracts' }], xp: 39, credits: 30 });
OPERATIONS.push({ id: 'field-doctrine', category: 'Branching', title: 'Field Doctrine', description: 'Choose the approach that suits your session: build momentum through consecutive wins or gather intelligence across a wide hero rotation.', branchOptions: [
        { id: 'rapid-response', title: 'Rapid response', description: 'Keep the pressure on. Win two matches consecutively, then earn a POTG.', steps: [{ kind: 'win-streak', target: 2, label: 'Win 2 consecutive matches' }, { kind: 'accolade', accolade: 'potg', label: 'Earn Play of the Game' }] },
        { id: 'reconnaissance', title: 'Reconnaissance', description: 'Use a wider roster and build consistent damage across several matches.', steps: [{ kind: 'unique-play-total', target: 4, label: 'Play 4 different heroes' }, { kind: 'stat-total', metric: 'damage', target: 20000, label: 'Deal 20,000 damage across matches' }] }
    ], steps: [], xp: 38, credits: 28 }, { id: 'last-stand', category: 'Branching', title: 'Last Stand', description: 'Choose how to hold the line: stay alive through a clean run of matches or overwhelm the opposition with sustained pressure.', branchOptions: [
        { id: 'hold-position', title: 'Hold position', description: 'Finish three consecutive matches with four or fewer deaths, then win as Tank.', steps: [{ kind: 'clean-match-streak', deathLimit: 4, target: 3, label: 'Finish 3 consecutive matches with 4 or fewer deaths' }, { kind: 'role-total-win', role: 'Tank', target: 1, label: 'Win a match as Tank' }] },
        { id: 'breakthrough', title: 'Breakthrough', description: 'Win three matches as Damage and build a cumulative total of 30 final blows.', steps: [{ kind: 'role-total-win', role: 'Damage', target: 3, label: 'Win 3 matches as Damage' }, { kind: 'stat-total', metric: 'finalBlows', target: 30, label: 'Record 30 final blows across matches' }] }
    ], steps: [], xp: 40, credits: 30 }, { id: 'the-crossroads', category: 'Branching', title: 'The Crossroads', description: 'A two-route assignment. Take the precision route for a high-impact scoreboard followed by a win, or the support route for consistent team contribution.', branchOptions: [
        { id: 'precision-route', title: 'Precision route', description: 'Post a high-impact scoreboard and secure a win in the same match.', steps: [{ kind: 'stat-combo', requirements: [{ metric: 'eliminations', threshold: 12 }, { metric: 'finalBlows', threshold: 6 }], label: 'Reach 12 eliminations and 6 final blows in one match' }, { kind: 'any-win', label: 'Win a match' }] },
        { id: 'support-route', title: 'Support route', description: 'Win two Support matches and record an MVP during the operation.', steps: [{ kind: 'role-total-win', role: 'Support', target: 2, label: 'Win 2 matches as Support' }, { kind: 'accolade', accolade: 'mvp', label: 'Earn an MVP' }] }
    ], steps: [], xp: 42, credits: 31 });
const OPERATIONS_PER_RUN = 8;
const RUN_DIRECTIVES = [
    { id: 'wide-deployment', title: 'Wide Deployment', description: 'Play 6 different heroes during this run.', metric: 'uniqueHeroes', target: 6, xp: 18, credits: 14 },
    { id: 'steady-record', title: 'Steady Record', description: 'Win 6 matches during this run.', metric: 'wins', target: 6, xp: 18, credits: 14 },
    { id: 'full-shift', title: 'Full Shift', description: 'Play 12 matches during this run.', metric: 'matches', target: 12, xp: 16, credits: 12 },
    { id: 'paper-trail', title: 'Paper Trail', description: 'Complete 7 contracts during this run.', metric: 'contractsCompleted', target: 7, xp: 20, credits: 15 },
    { id: 'field-operations', title: 'Field Operations', description: 'Clear 4 special operations during this run.', metric: 'operationsCompleted', target: 4, xp: 20, credits: 16 },
    { id: 'wanted-list', title: 'Wanted List', description: 'Clear 4 bounty targets during this run.', metric: 'bountiesCompleted', target: 4, xp: 18, credits: 16 },
    { id: 'spotlight', title: 'In the Spotlight', description: 'Earn POTG or MVP in 2 matches during this run.', metric: 'spotlightCount', target: 2, xp: 18, credits: 14 },
    { id: 'three-lanes', title: 'Cover Every Lane', description: 'Play at least one match in each role.', metric: 'rolesPlayed', target: 3, xp: 18, credits: 14 },
    { id: 'on-a-roll', title: 'On a Roll', description: 'Build a 4-match win streak during this run.', metric: 'bestStreak', target: 4, xp: 20, credits: 15 }
];
const MASTERY_CATEGORIES = [
    { id: 'role-assignment', name: 'Role assignments', category: 'Role assignment' },
    { id: 'hero-assignment', name: 'Hero assignments', category: 'Hero assignment' },
    { id: 'shortlist', name: 'Shortlists', category: 'Shortlist' },
    { id: 'hero-bounty', name: 'Hero bounties', category: 'Hero bounty' },
    { id: 'match-stats', name: 'Match stats', category: 'Match stats' },
    { id: 'match-accolade', name: 'Match accolades', category: 'Match accolade' },
    { id: 'survival', name: 'Survival work', category: 'Survival' },
    { id: 'teamplay', name: 'Teamplay', category: 'Teamplay' },
    { id: 'role-performance', name: 'Role performance', category: 'Role performance' },
    { id: 'combined-objectives', name: 'Combined objectives', category: 'Combined objective' },
    { id: 'hero-performance', name: 'Hero performance', category: 'Hero performance' }
];
const MASTERY_TIERS = [
    { target: 3, name: 'Field tested', xp: 5, credits: 3 },
    { target: 10, name: 'Trusted hand', xp: 8, credits: 5 },
    { target: 25, name: 'Specialist', xp: 12, credits: 8 },
    { target: 50, name: 'Master operator', xp: 18, credits: 12 }
];
const MODIFIERS = [
    { id: 'clean-win', name: 'Clean result', description: 'Win the match for +2 extra XP, even if the contract only asks you to play.', apply: (c, h, won, success) => won ? { xp: 2, credits: 0 } : {} },
    { id: 'hazard-pay', name: 'Hazard pay', description: 'Complete the contract for 4 extra credits.', apply: (c, h, won, success) => success ? { xp: 0, credits: 4 } : {} },
    { id: 'high-stakes', name: 'High stakes', description: 'Earn 50% more XP on completion. A missed contract costs 2 credits.', apply: (c, h, won, success) => success ? { xp: Math.ceil(c.points * .5), credits: 0 } : { xp: 0, credits: -2 } },
    { id: 'field-allowance', name: 'Field allowance', description: 'Complete the contract for 2 extra XP and 2 credits.', apply: (c, h, won, success) => success ? { xp: 2, credits: 2 } : {} },
    { id: 'nothing-extra', name: 'Standard issue', description: 'No extra conditions. The listed reward is the full payout.', apply: () => ({}) }
];
const CONTRACT_DIFFICULTY_LEVELS = ['easy', 'medium', 'hard', 'insane', 'impossible'];
function contractDifficultyRank(difficulty) { return CONTRACT_DIFFICULTY_LEVELS.indexOf(difficulty); }
function contractIsAtLeast(difficulty, minimum) { return contractDifficultyRank(difficulty) >= contractDifficultyRank(minimum); }
function contractDifficultyAccepted(actual, accepted) { return accepted.includes(actual) || (contractDifficultyRank(actual) > contractDifficultyRank('hard') && accepted.includes('hard')) || (actual === 'impossible' && accepted.includes('insane')); }
const PERFORMANCE_CONTRACTS = {
    easy: [
        { title: 'Double Digits', category: 'Match stats', description: 'Finish with at least 7 eliminations.', kind: 'stat', metric: 'eliminations', threshold: 7, points: 5, requirement: '7+ eliminations' },
        { title: 'Make Them Count', category: 'Match stats', description: 'Finish with at least 3 final blows.', kind: 'stat', metric: 'finalBlows', threshold: 3, points: 5, requirement: '3+ final blows' },
        { title: 'Off the Map', category: 'Match stats', description: 'Get at least one environmental kill.', kind: 'stat', metric: 'environmentalKills', threshold: 1, points: 6, requirement: '1+ environmental kill' },
        { title: 'A Little Extra', category: 'Match stats', description: 'Get one 3+ player multikill.', kind: 'stat', metric: 'multikills', threshold: 1, points: 6, requirement: '1+ multikill' },
        { title: 'Pressure Applied', category: 'Match stats', description: 'Deal at least 2,500 damage in the match.', kind: 'stat', metric: 'damage', threshold: 2500, points: 5, requirement: '2,500+ damage' },
        { title: 'Stay Standing', category: 'Survival', description: 'Finish the match with 7 or fewer deaths.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'deaths', op: 'max', target: 7, label: '7 or fewer deaths' }], points: 6, requirement: '7 or fewer deaths' },
        { title: 'Measured Shift', category: 'Combined objective', description: 'Record at least 6 eliminations and 2 final blows.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'eliminations', op: 'min', target: 6, label: '6+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 2, label: '2+ final blows' }], points: 7, requirement: '6+ eliminations and 2+ final blows' },
        { title: 'Clean Finish', category: 'Combined objective', description: 'Get 3 final blows while keeping deaths to 8 or fewer.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'finalBlows', op: 'min', target: 3, label: '3+ final blows' }, { type: 'stat', metric: 'deaths', op: 'max', target: 8, label: '8 or fewer deaths' }], points: 7, requirement: '3+ final blows and 8 or fewer deaths' },
        { title: 'Field Medic', category: 'Role performance', role: 'Support', description: 'As Support, restore at least 2,800 health.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'healing', op: 'min', target: 2800, label: '2,800+ healing' }], points: 7, requirement: '2,800+ healing' },
        { title: 'Hold the Line', category: 'Role performance', role: 'Tank', description: 'As Tank, mitigate at least 2,500 damage.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'mitigation', op: 'min', target: 2500, label: '2,500+ mitigation' }], points: 7, requirement: '2,500+ mitigation' },
        { title: 'Pressure Dealer', category: 'Role performance', role: 'Damage', description: 'As Damage, land at least 4 final blows.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'finalBlows', op: 'min', target: 4, label: '4+ final blows' }], points: 7, requirement: '4+ final blows' },
        { title: 'Signature Style: [hero]', category: 'Hero performance', heroRandom: true, description: 'With [hero], record 6 eliminations and 3 final blows.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'eliminations', op: 'min', target: 6, label: '6+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 3, label: '3+ final blows' }], points: 7, requirement: '6+ eliminations and 3+ final blows' }
    ],
    medium: [
        { title: 'Play of the Game', category: 'Match accolade', description: 'Earn Play of the Game in the match.', kind: 'accolade', accolade: 'potg', points: 10, requirement: 'Play of the Game' },
        { title: 'Consistent Pressure', category: 'Match stats', description: 'Finish with at least 12 eliminations.', kind: 'stat', metric: 'eliminations', threshold: 12, points: 9, requirement: '12+ eliminations' },
        { title: 'Clean Finishing', category: 'Match stats', description: 'Finish with at least 6 final blows.', kind: 'stat', metric: 'finalBlows', threshold: 6, points: 9, requirement: '6+ final blows' },
        { title: 'Sustained Damage', category: 'Match stats', description: 'Deal at least 5,000 damage in one match.', kind: 'stat', metric: 'damage', threshold: 5000, points: 9, requirement: '5,000+ damage' },
        { title: 'Environmental Expert', category: 'Match stats', description: 'Get at least one environmental kill.', kind: 'stat', metric: 'environmentalKills', threshold: 1, points: 10, requirement: '1+ environmental kill' },
        { title: 'Multikill', category: 'Match stats', description: 'Get one 3+ player multikill.', kind: 'stat', metric: 'multikills', threshold: 1, points: 10, requirement: '1+ multikill' },
        { title: 'No Easy Target', category: 'Survival', description: 'Get 11 eliminations while finishing with no more than 6 deaths.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'eliminations', op: 'min', target: 11, label: '11+ eliminations' }, { type: 'stat', metric: 'deaths', op: 'max', target: 6, label: '6 or fewer deaths' }], points: 11, requirement: '11+ eliminations and 6 or fewer deaths' },
        { title: 'Frontline Anchor', category: 'Role performance', role: 'Tank', description: 'As Tank, mitigate 3,500 damage and record at least 8 eliminations.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'mitigation', op: 'min', target: 3500, label: '3,500+ mitigation' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 8, label: '8+ eliminations' }], points: 12, requirement: '3,500+ mitigation and 8+ eliminations' },
        { title: 'Combat Medic', category: 'Role performance', role: 'Support', description: 'As Support, restore 4,500 health and finish with 7 or fewer deaths.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'healing', op: 'min', target: 4500, label: '4,500+ healing' }, { type: 'stat', metric: 'deaths', op: 'max', target: 7, label: '7 or fewer deaths' }], points: 12, requirement: '4,500+ healing and 7 or fewer deaths' },
        { title: 'Duelist', category: 'Role performance', role: 'Damage', description: 'As Damage, reach 12 eliminations and 6 final blows.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'eliminations', op: 'min', target: 12, label: '12+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 6, label: '6+ final blows' }], points: 12, requirement: '12+ eliminations and 6+ final blows' },
        { title: 'Well Rounded', category: 'Combined objective', description: 'Record 10 eliminations, 4 final blows and no more than 8 deaths.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'eliminations', op: 'min', target: 10, label: '10+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 4, label: '4+ final blows' }, { type: 'stat', metric: 'deaths', op: 'max', target: 8, label: '8 or fewer deaths' }], points: 12, requirement: '10+ eliminations, 4+ final blows and 8 or fewer deaths' },
        { title: 'Heavy Pressure', category: 'Match stats', description: 'Deal at least 7,000 damage in one match.', kind: 'stat', metric: 'damage', threshold: 7000, points: 11, requirement: '7,000+ damage' },
        { title: 'Victory Lap', category: 'Combined objective', description: 'Win the match and record at least 11 eliminations.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 11, label: '11+ eliminations' }], points: 12, requirement: 'Win + 11 eliminations' },
        { title: 'Headliner', category: 'Match accolade', description: 'Earn either Play of the Game or MVP.', kind: 'challenge', requirementMode: 'any', requirements: [{ type: 'accolade', key: 'potg', label: 'Play of the Game' }, { type: 'accolade', key: 'mvp', label: 'MVP' }], points: 11, requirement: 'Play of the Game or MVP' },
        { title: 'Ace Assignment: [hero]', category: 'Hero performance', heroRandom: true, description: 'Win with [hero] and finish with at least 10 eliminations.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 10, label: '10+ eliminations' }], points: 13, requirement: 'Victory and 10+ eliminations' }
    ],
    hard: [
        { title: 'Match MVP', category: 'Match accolade', description: 'Earn MVP in the match.', kind: 'accolade', accolade: 'mvp', points: 15, requirement: 'MVP' },
        { title: 'Winning Highlight', category: 'Match accolade', description: 'Win the match and earn Play of the Game.', kind: 'accolade', accolade: 'potg', requiresWin: true, points: 16, requirement: 'Win + Play of the Game' },
        { title: 'Sustained Pressure', category: 'Match stats', description: 'Finish with at least 13 eliminations.', kind: 'stat', metric: 'eliminations', threshold: 13, points: 15, requirement: '13+ eliminations' },
        { title: 'Final Blow Specialist', category: 'Match stats', description: 'Finish with at least 8 final blows.', kind: 'stat', metric: 'finalBlows', threshold: 8, points: 15, requirement: '8+ final blows' },
        { title: 'Environmental Menace', category: 'Match stats', description: 'Get at least 2 environmental kills.', kind: 'stat', metric: 'environmentalKills', threshold: 2, points: 16, requirement: '2+ environmental kills' },
        { title: 'Team Wipe', category: 'Match accolade', description: 'Get a team kill during the match.', kind: 'accolade', accolade: 'teamKill', points: 16, requirement: 'Team kill' },
        { title: 'Multikill Specialist', category: 'Match stats', description: 'Get at least 2 multikills of three or more players.', kind: 'stat', metric: 'multikills', threshold: 2, points: 16, requirement: '2+ multikills' },
        { title: 'Untouchable', category: 'Survival', description: 'Record 12 eliminations while keeping deaths to 4 or fewer.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'eliminations', op: 'min', target: 12, label: '12+ eliminations' }, { type: 'stat', metric: 'deaths', op: 'max', target: 4, label: '4 or fewer deaths' }], points: 18, requirement: '12+ eliminations and 4 or fewer deaths' },
        { title: 'Commanding Presence', category: 'Role performance', role: 'Tank', description: 'As Tank, mitigate 4,500 damage and win the match.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'mitigation', op: 'min', target: 4500, label: '4,500+ mitigation' }, { type: 'win', label: 'Win the match' }], points: 19, requirement: '4,500+ mitigation + victory' },
        { title: 'Lifeline', category: 'Role performance', role: 'Support', description: 'As Support, restore 5,000 health and finish with 6 or fewer deaths.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'healing', op: 'min', target: 5000, label: '5,000+ healing' }, { type: 'stat', metric: 'deaths', op: 'max', target: 6, label: '6 or fewer deaths' }], points: 19, requirement: '5,000+ healing and 6 or fewer deaths' },
        { title: 'Closing Argument', category: 'Combined objective', description: 'Win with at least 12 eliminations and 6 final blows.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 12, label: '12+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 6, label: '6+ final blows' }], points: 20, requirement: 'Victory, 12+ eliminations and 6+ final blows' },
        { title: 'Spotlight Finish', category: 'Match accolade', description: 'Win the match and earn either POTG or MVP.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'accolade-any', keys: ['potg', 'mvp'], label: 'POTG or MVP' }], points: 20, requirement: 'Victory + POTG or MVP' },
        { title: 'Overwhelming Pressure', category: 'Match stats', description: 'Deal 7,500 damage and record at least 10 eliminations.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'damage', op: 'min', target: 7500, label: '7,500+ damage' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 10, label: '10+ eliminations' }], points: 19, requirement: '7,500+ damage and 10+ eliminations' },
        { title: 'No Wasted Lives', category: 'Survival', description: 'Win with 12 eliminations and no more than 4 deaths.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 12, label: '12+ eliminations' }, { type: 'stat', metric: 'deaths', op: 'max', target: 4, label: '4 or fewer deaths' }], points: 20, requirement: 'Victory, 12+ eliminations and 4 or fewer deaths' },
        { title: 'Signature Performance: [hero]', category: 'Hero performance', heroRandom: true, description: 'With [hero], win with 10 eliminations and 4 final blows.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 10, label: '10+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 4, label: '4+ final blows' }], points: 21, requirement: 'Victory, 10+ eliminations and 4+ final blows' }
    ],
    insane: [
        { title: 'Predator Protocol', category: 'Match stats', description: 'Finish with at least 25 eliminations.', kind: 'stat', metric: 'eliminations', threshold: 25, points: 26, requirement: '25+ eliminations' },
        { title: 'Executioner', category: 'Match stats', description: 'Finish with at least 16 final blows.', kind: 'stat', metric: 'finalBlows', threshold: 16, points: 27, requirement: '16+ final blows' },
        { title: 'Overclocked Output', category: 'Match stats', description: 'Deal at least 11,000 damage in one match.', kind: 'stat', metric: 'damage', threshold: 11000, points: 26, requirement: '11,000+ damage' },
        { title: 'Multi-kill Chain', category: 'Match stats', description: 'Record at least 3 multikills of three or more players.', kind: 'stat', metric: 'multikills', threshold: 3, points: 28, requirement: '3+ multikills' },
        { title: 'No Room for Error', category: 'Survival', description: 'Record 22 eliminations while finishing with no more than 3 deaths.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'eliminations', op: 'min', target: 22, label: '22+ eliminations' }, { type: 'stat', metric: 'deaths', op: 'max', target: 3, label: '3 or fewer deaths' }], points: 30, requirement: '22+ eliminations and 3 or fewer deaths' },
        { title: 'Unbroken Momentum', category: 'Combined objective', description: 'Win the match with at least 20 eliminations.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 20, label: '20+ eliminations' }], points: 29, requirement: 'Victory and 20+ eliminations' },
        { title: 'Precision Victory', category: 'Combined objective', description: 'Win with at least 14 final blows and no more than 5 deaths.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 14, label: '14+ final blows' }, { type: 'stat', metric: 'deaths', op: 'max', target: 5, label: '5 or fewer deaths' }], points: 31, requirement: 'Victory, 14+ final blows and 5 or fewer deaths' },
        { title: 'Frontline Overload', category: 'Role performance', role: 'Tank', description: 'As Tank, mitigate at least 9,000 damage and record 17 eliminations.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'mitigation', op: 'min', target: 9000, label: '9,000+ mitigation' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 17, label: '17+ eliminations' }], points: 30, requirement: '9,000+ mitigation and 17+ eliminations' },
        { title: 'Miracle Worker', category: 'Role performance', role: 'Support', description: 'As Support, restore 10,000 health, record 15 eliminations and finish with 5 or fewer deaths.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'healing', op: 'min', target: 10000, label: '10,000+ healing' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 15, label: '15+ eliminations' }, { type: 'stat', metric: 'deaths', op: 'max', target: 5, label: '5 or fewer deaths' }], points: 32, requirement: '10,000+ healing, 15+ eliminations and 5 or fewer deaths' },
        { title: 'Damage Specialist', category: 'Role performance', role: 'Damage', description: 'As Damage, finish with at least 22 eliminations and 13 final blows.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'eliminations', op: 'min', target: 22, label: '22+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 13, label: '13+ final blows' }], points: 31, requirement: '22+ eliminations and 13+ final blows' },
        { title: 'The Carry Job', category: 'Combined objective', description: 'Win with at least 24 eliminations and 12 final blows.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 24, label: '24+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 12, label: '12+ final blows' }], points: 34, requirement: 'Victory, 24+ eliminations and 12+ final blows' },
        { title: 'Signature Dominance: [hero]', category: 'Hero performance', heroRandom: true, description: 'With [hero], win with at least 20 eliminations and 11 final blows.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 20, label: '20+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 11, label: '11+ final blows' }], points: 33, requirement: 'Victory, 20+ eliminations and 11+ final blows' },
        { title: 'Spotlight and Substance', category: 'Match accolade', description: 'Earn Play of the Game and record at least 18 eliminations.', kind: 'challenge', requirements: [{ type: 'accolade', key: 'potg', label: 'Play of the Game' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 18, label: '18+ eliminations' }], points: 31, requirement: 'Play of the Game and 18+ eliminations' }
    ],
    impossible: [
        { title: 'Thirty-Five', category: 'Match stats', description: 'Finish with at least 35 eliminations in one match.', kind: 'stat', metric: 'eliminations', threshold: 35, points: 42, requirement: '35+ eliminations' },
        { title: 'Final Verdict', category: 'Match stats', description: 'Finish with at least 20 final blows.', kind: 'stat', metric: 'finalBlows', threshold: 20, points: 42, requirement: '20+ final blows' },
        { title: 'Cataclysm', category: 'Match stats', description: 'Deal at least 18,000 damage in one match.', kind: 'stat', metric: 'damage', threshold: 18000, points: 41, requirement: '18,000+ damage' },
        { title: 'Five-Multikill Rampage', category: 'Match stats', description: 'Record at least 5 multikills of three or more players.', kind: 'stat', metric: 'multikills', threshold: 5, points: 44, requirement: '5+ multikills' },
        { title: 'Flawless Predator', category: 'Survival', description: 'Record at least 30 eliminations while finishing with no more than 2 deaths.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'eliminations', op: 'min', target: 30, label: '30+ eliminations' }, { type: 'stat', metric: 'deaths', op: 'max', target: 2, label: '2 or fewer deaths' }], points: 46, requirement: '30+ eliminations and 2 or fewer deaths' },
        { title: 'Total Domination', category: 'Combined objective', description: 'Win with at least 28 eliminations and 16 final blows.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 28, label: '28+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 16, label: '16+ final blows' }], points: 48, requirement: 'Victory, 28+ eliminations and 16+ final blows' },
        { title: 'Unreal Accuracy', category: 'Combined objective', description: 'Record at least 30 eliminations and 20 final blows in one match.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'eliminations', op: 'min', target: 30, label: '30+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 20, label: '20+ final blows' }], points: 47, requirement: '30+ eliminations and 20+ final blows' },
        { title: 'Zero-Margin Victory', category: 'Survival', description: 'Win with at least 25 eliminations and no more than 1 death.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 25, label: '25+ eliminations' }, { type: 'stat', metric: 'deaths', op: 'max', target: 1, label: '1 or fewer deaths' }], points: 48, requirement: 'Victory, 25+ eliminations and 1 or fewer deaths' },
        { title: 'Unbreakable Frontline', category: 'Role performance', role: 'Tank', description: 'As Tank, win with at least 12,000 mitigation and 20 eliminations.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'mitigation', op: 'min', target: 12000, label: '12,000+ mitigation' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 20, label: '20+ eliminations' }], points: 48, requirement: 'Victory, 12,000+ mitigation and 20+ eliminations' },
        { title: 'Impossible Medicine', category: 'Role performance', role: 'Support', description: 'As Support, win with at least 15,000 healing, 18 eliminations and 4 or fewer deaths.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'healing', op: 'min', target: 15000, label: '15,000+ healing' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 18, label: '18+ eliminations' }, { type: 'stat', metric: 'deaths', op: 'max', target: 4, label: '4 or fewer deaths' }], points: 50, requirement: 'Victory, 15,000+ healing, 18+ eliminations and 4 or fewer deaths' },
        { title: 'Apex Damage Dealer', category: 'Role performance', role: 'Damage', description: 'As Damage, record at least 28 eliminations and 18 final blows.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'eliminations', op: 'min', target: 28, label: '28+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 18, label: '18+ final blows' }], points: 49, requirement: '28+ eliminations and 18+ final blows' },
        { title: 'One-Hero Menace: [hero]', category: 'Hero performance', heroRandom: true, description: 'With [hero], win with at least 30 eliminations and 15 final blows.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 30, label: '30+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 15, label: '15+ final blows' }], points: 50, requirement: 'Victory, 30+ eliminations and 15+ final blows' },
        { title: 'Double Spotlight', category: 'Match accolade', description: 'Earn both Play of the Game and MVP in the same match.', kind: 'challenge', requirements: [{ type: 'accolade', key: 'potg', label: 'Play of the Game' }, { type: 'accolade', key: 'mvp', label: 'MVP' }], points: 46, requirement: 'Play of the Game and MVP' }
    ]
};
const $ = id => document.getElementById(id);
let state;
let activeFilter = 'All';
let activeTab = 'dispatch';
let modalAction = null;
let toastTimer = null;
let toastQueueTimer = null;
let toastQueue = [];
let toastActive = false;
let boardCounter = 0;
let achievementFilter = 'all';
const FIELD_QUEST_TEMPLATES = [
    { id: 'matches-3', title: 'Get Back in the Queue', category: 'Matches', description: 'Finish three matches.', kind: 'matches', target: 3, xp: 8, credits: 5 },
    { id: 'wins-3', title: 'Put Together a Run', category: 'Wins', description: 'Record three wins.', kind: 'wins', target: 3, xp: 12, credits: 7 },
    { id: 'heroes-4', title: 'Change of Pace', category: 'Roster', description: 'Play four different heroes.', kind: 'uniqueHeroes', target: 4, xp: 11, credits: 7 },
    { id: 'contracts-3', title: 'Paperwork', category: 'Contracts', description: 'Complete three contracts.', kind: 'contracts', target: 3, xp: 12, credits: 8 },
    { id: 'role-win', title: 'Role Duty', category: 'Wins', description: 'Win two matches as [role].', kind: 'roleWins', roleRandom: true, target: 2, xp: 13, credits: 8 },
    { id: 'bounties-2', title: 'Two Names on the List', category: 'Bounties', description: 'Collect two wanted bounties.', kind: 'bounties', target: 2, xp: 12, credits: 8 },
    { id: 'operations-2', title: 'Specialist Support', category: 'Operations', description: 'Clear two special operations.', kind: 'operations', target: 2, xp: 15, credits: 9 },
    { id: 'potg-1', title: 'One for the Replay', category: 'Performance', description: 'Record a Play of the Game.', kind: 'potg', target: 1, xp: 10, credits: 7 },
    { id: 'mvp-1', title: 'Standout Shift', category: 'Performance', description: 'Record an MVP performance.', kind: 'mvp', target: 1, xp: 10, credits: 7 },
    { id: 'teamkill-1', title: 'Wipe the Field', category: 'Performance', description: 'Record a team kill.', kind: 'teamKills', target: 1, xp: 11, credits: 7 },
    { id: 'elims-75', title: 'Keep the Pressure On', category: 'Performance', description: 'Record 75 eliminations across your matches.', kind: 'eliminations', target: 75, xp: 12, credits: 8 },
    { id: 'finalblows-30', title: 'Close the Deal', category: 'Performance', description: 'Record 30 final blows across your matches.', kind: 'finalBlows', target: 30, xp: 12, credits: 8 },
    { id: 'clean-matches-8', title: 'Steady Footing', category: 'Performance', description: 'Finish eight matches with five or fewer deaths.', kind: 'cleanMatches', target: 8, xp: 12, credits: 8 },
    { id: 'environmental-2', title: 'Watch Your Step', category: 'Performance', description: 'Record two environmental kills.', kind: 'environmentalKills', target: 2, xp: 12, credits: 8 },
    { id: 'multikills-2', title: 'Double Trouble', category: 'Performance', description: 'Record two multikills.', kind: 'multikills', target: 2, xp: 13, credits: 8 },
    { id: 'tank-wins-2', title: 'Frontline Work', category: 'Role wins', description: 'Win two matches as Tank.', kind: 'roleWins', role: 'Tank', target: 2, xp: 12, credits: 8 },
    { id: 'damage-wins-2', title: 'Make an Impact', category: 'Role wins', description: 'Win two matches as Damage.', kind: 'roleWins', role: 'Damage', target: 2, xp: 12, credits: 8 },
    { id: 'support-wins-2', title: 'Keep Everyone Up', category: 'Role wins', description: 'Win two matches as Support.', kind: 'roleWins', role: 'Support', target: 2, xp: 12, credits: 8 },
    { id: 'matches-8', title: 'Long Shift', category: 'Matches', description: 'Finish eight matches.', kind: 'matches', target: 8, xp: 14, credits: 9 },
    { id: 'wins-6', title: 'Winning Habit', category: 'Wins', description: 'Record six wins.', kind: 'wins', target: 6, xp: 16, credits: 10 },
    { id: 'heroes-8', title: 'Wide Rotation', category: 'Roster', description: 'Play eight different heroes.', kind: 'uniqueHeroes', target: 8, xp: 16, credits: 10 },
    { id: 'contracts-7', title: 'A Full Desk', category: 'Contracts', description: 'Complete seven contracts.', kind: 'contracts', target: 7, xp: 17, credits: 11 },
    { id: 'bounties-4', title: 'Clean Sweep', category: 'Bounties', description: 'Collect four wanted bounties.', kind: 'bounties', target: 4, xp: 17, credits: 11 },
    { id: 'operations-3', title: 'Special Assignment', category: 'Operations', description: 'Clear three special operations.', kind: 'operations', target: 3, xp: 18, credits: 12 },
    { id: 'potg-2', title: 'Replay Worthy', category: 'Performance', description: 'Record two Plays of the Game.', kind: 'potg', target: 2, xp: 14, credits: 9 },
    { id: 'mvp-2', title: 'Top of the Board', category: 'Performance', description: 'Record two MVP performances.', kind: 'mvp', target: 2, xp: 14, credits: 9 },
    { id: 'teamkill-2', title: 'Full Team Down', category: 'Performance', description: 'Record two team kills.', kind: 'teamKills', target: 2, xp: 15, credits: 10 },
    { id: 'elims-200', title: 'Numbers Game', category: 'Performance', description: 'Record 200 eliminations across your matches.', kind: 'eliminations', target: 200, xp: 16, credits: 10 },
    { id: 'finalblows-75', title: 'Close-Out Specialist', category: 'Performance', description: 'Record 75 final blows across your matches.', kind: 'finalBlows', target: 75, xp: 16, credits: 10 },
    { id: 'high-grades-12', title: 'Quality Record', category: 'Performance', description: 'Earn twelve A-grade or better match reports.', kind: 'highGrades', target: 12, xp: 16, credits: 10 },
    { id: 'environmental-4', title: 'Edge Control', category: 'Performance', description: 'Record four environmental kills.', kind: 'environmentalKills', target: 4, xp: 15, credits: 10 },
    { id: 'multikills-4', title: 'Chain Reaction', category: 'Performance', description: 'Record four multikills.', kind: 'multikills', target: 4, xp: 16, credits: 11 },
    { id: 'tank-wins-3', title: 'Anchor Point', category: 'Role wins', description: 'Win three matches as Tank.', kind: 'roleWins', role: 'Tank', target: 3, xp: 15, credits: 10 },
    { id: 'damage-wins-3', title: 'Sustained Pressure', category: 'Role wins', description: 'Win three matches as Damage.', kind: 'roleWins', role: 'Damage', target: 3, xp: 15, credits: 10 },
    { id: 'support-wins-3', title: 'Backline Backbone', category: 'Role wins', description: 'Win three matches as Support.', kind: 'roleWins', role: 'Support', target: 3, xp: 15, credits: 10 }
];
FIELD_QUEST_TEMPLATES.push({ id: 'career-grade-3', title: 'Strong Finish', category: 'Performance', description: 'Earn three A-grade or better match reports.', kind: 'highGrades', target: 3, xp: 18, credits: 12 }, { id: 'career-s-grade-1', title: 'Exceptional Work', category: 'Performance', description: 'Earn an S-grade match report.', kind: 'sGrades', target: 1, xp: 15, credits: 10 }, { id: 'career-clean-matches-5', title: 'Clean Footing', category: 'Performance', description: 'Finish five matches with five or fewer deaths.', kind: 'cleanMatches', target: 5, xp: 14, credits: 9 }, { id: 'career-three-roles', title: 'Three Fronts', category: 'Roster', description: 'Play at least one match in every role.', kind: 'uniqueRoles', target: 3, xp: 14, credits: 9 }, { id: 'career-hero-games', title: 'Know Your Assignment', category: 'Roster', description: 'Play three matches as [hero].', kind: 'heroMatches', heroRandom: true, target: 3, xp: 14, credits: 9 }, { id: 'career-hero-wins', title: 'Make It Count', category: 'Wins', description: 'Win two matches as [hero].', kind: 'heroWins', heroRandom: true, target: 2, xp: 15, credits: 10 }, { id: 'career-role-games', title: 'Role Familiarity', category: 'Roster', description: 'Play four matches as [role].', kind: 'roleMatches', roleRandom: true, target: 4, xp: 13, credits: 8 }, { id: 'career-operations-6', title: 'Mission Log', category: 'Operations', description: 'Clear six operations.', kind: 'operations', target: 6, xp: 22, credits: 14 }, { id: 'career-quests-10', title: 'Side Work', category: 'Challenges', description: 'Complete ten field challenges.', kind: 'questCompletions', target: 10, xp: 18, credits: 12 }, { id: 'career-quests-25', title: 'Long To-Do List', category: 'Challenges', description: 'Complete 25 field challenges.', kind: 'questCompletions', target: 25, xp: 25, credits: 17 }, { id: 'career-bounties-10', title: 'Persistent Targeting', category: 'Bounties', description: 'Clear ten bounties.', kind: 'bounties', target: 10, xp: 18, credits: 12 }, { id: 'career-record-10', title: 'Documented Excellence', category: 'Performance', description: 'Earn ten A-grade or better match reports.', kind: 'highGrades', target: 10, xp: 25, credits: 17 }, { id: 'career-run-3', title: 'Keep Coming Back', category: 'Career', description: 'Archive three runs with at least five matches each.', kind: 'longRuns', target: 3, xp: 20, credits: 14 }, { id: 'career-contract-hard', title: 'Difficult Paperwork', category: 'Contracts', description: 'Complete three Hard-or-higher contracts.', kind: 'hardContracts', target: 3, xp: 18, credits: 12 }, { id: 'career-contract-easy', title: 'Reliable Hands', category: 'Contracts', description: 'Complete five Easy contracts.', kind: 'easyContracts', target: 5, xp: 14, credits: 9 }, { id: 'career-contract-medium', title: 'Middle Ground', category: 'Contracts', description: 'Complete five Medium contracts.', kind: 'mediumContracts', target: 5, xp: 16, credits: 10 }, { id: 'career-spotlight-5', title: 'Crowd Favourite', category: 'Performance', description: 'Earn five combined POTG or MVP accolades.', kind: 'spotlight', target: 5, xp: 18, credits: 12 }, { id: 'career-master-hero', title: 'Personal Specialist', category: 'Mastery', description: 'Reach mastery level 5 with [hero].', kind: 'heroMastery', heroRandom: true, target: 5, xp: 20, credits: 14 });
function fieldQuestValue(q, s = state) {
    const results = s.results || [];
    switch (q.kind) {
        case 'matches': return s.matches || 0;
        case 'wins': return s.wins || 0;
        case 'uniqueHeroes': return new Set(results.map(r => r.hero)).size;
        case 'contracts': return s.contractsCompleted || 0;
        case 'bounties': return s.bountiesCompleted || 0;
        case 'operations': return s.operationsCompleted || 0;
        case 'potg': return results.filter(r => r.performance?.potg).length;
        case 'mvp': return results.filter(r => r.performance?.mvp).length;
        case 'teamKills': return results.filter(r => r.performance?.teamKill).length;
        case 'eliminations':
        case 'finalBlows':
        case 'assists':
        case 'environmentalKills':
        case 'multikills': return results.reduce((n, r) => n + (r.performance?.[q.kind] || 0), 0);
        case 'roleWins': return results.filter(r => r.won && r.role === q.role).length;
        case 'roleMatches': return results.filter(r => r.role === q.role).length;
        case 'uniqueRoles': return new Set(results.map(r => r.role).filter(Boolean)).size;
        case 'heroMatches': return results.filter(r => r.hero === q.hero).length;
        case 'heroWins': return results.filter(r => r.hero === q.hero && r.won).length;
        case 'deaths': return results.reduce((n, r) => n + (r.performance?.deaths || 0), 0);
        case 'cleanMatches': return results.filter(r => r.performance && Number(r.performance.deaths) <= 5).length;
        case 'highGrades': return results.filter(r => ['S', 'A'].includes(r.grade)).length;
        case 'sGrades': return results.filter(r => r.grade === 'S').length;
        case 'questCompletions': return s.questCompletions || 0;
        case 'longRuns': return (s.runHistory || []).filter(r => (r.matches || 0) >= 5).length;
        case 'hardContracts': return results.filter(r => r.success && ['hard', 'insane', 'impossible'].includes(r.difficulty)).length;
        case 'mediumContracts': return results.filter(r => r.success && ['medium', 'hard', 'insane', 'impossible'].includes(r.difficulty)).length;
        case 'easyContracts': return results.filter(r => r.success && r.difficulty === 'easy').length;
        case 'spotlight': return results.filter(r => r.performance?.potg || r.performance?.mvp).length;
        case 'heroMastery': {
            const mastery = heroMasteryStats(q.hero);
            return mastery.matches ? mastery.level + 1 : 0;
        }
        default: return 0;
    }
}
function makeFieldQuest(excluded = []) {
    const skip = new Set(excluded), pool = FIELD_QUEST_TEMPLATES.filter(item => !skip.has(item.id));
    const template = pick(pool.length ? pool : FIELD_QUEST_TEMPLATES);
    const q = { ...template };
    if (q.roleRandom)
        q.role = pick(ROLES);
    if (q.heroRandom)
        q.hero = pick(HEROES).name;
    q.description = q.description.replaceAll('[role]', q.role || '').replaceAll('[hero]', q.hero || '');
    if (!q.bonus)
        q.bonus = { kind: 'wins', baseline: state.wins || 0, target: 1, xp: 3, credits: 2 };
    q.baseline = fieldQuestValue(q);
    q.serial = (state.questSerial || 0) + 1;
    state.questSerial = q.serial;
    return q;
}
function fieldQuestProgress(q) { return Math.max(0, fieldQuestValue(q) - Number(q.baseline || 0)); }
function initialiseFieldQuests() {
    if (!Array.isArray(state.fieldQuests))
        state.fieldQuests = [];
    if (!Array.isArray(state.fieldQuestHistory))
        state.fieldQuestHistory = [];
    if (!Number.isFinite(state.questCompletions))
        state.questCompletions = 0;
    if (!Number.isFinite(state.questSerial))
        state.questSerial = 0;
    for (const quest of state.fieldQuests)
        if (!quest.bonus)
            quest.bonus = { kind: 'wins', baseline: state.wins || 0, target: 1, xp: 3, credits: 2 };
    while (state.fieldQuests.length < 3) {
        const excluded = [...state.fieldQuests.map(q => q.templateId || q.id), ...state.fieldQuestHistory.slice(0, 5).map(q => q.templateId)];
        const quest = makeFieldQuest(excluded);
        quest.templateId = quest.id;
        state.fieldQuests.push(quest);
    }
    state.fieldQuests = state.fieldQuests.slice(0, 3);
}
function processFieldQuests() {
    initialiseFieldQuests();
    for (let index = state.fieldQuests.length - 1; index >= 0; index--) {
        const q = state.fieldQuests[index], progress = fieldQuestProgress(q);
        if (progress < q.target)
            continue;
        const bonusMet = q.bonus && (state.wins - (q.bonus.baseline || 0)) >= q.bonus.target;
        const questXp = q.xp + (bonusMet ? q.bonus.xp : 0), questCredits = q.credits + (bonusMet ? q.bonus.credits : 0);
        state.points += questXp;
        state.credits += questCredits;
        state.run.xp += questXp;
        state.run.credits += questCredits;
        state.questCompletions++;
        state.fieldQuestHistory.unshift({ templateId: q.templateId || q.id, title: q.title, xp: questXp, credits: questCredits, bonus: !!bonusMet, completedAt: Date.now() });
        state.fieldQuestHistory = state.fieldQuestHistory.slice(0, 30);
        pushMessage(`Field challenge complete: ${q.title} (+${questXp} XP, +${questCredits} credits)${bonusMet ? ', bonus objective cleared' : ''}`);
        const excluded = [...state.fieldQuests.filter((_, i) => i !== index).map(item => item.templateId || item.id), ...state.fieldQuestHistory.slice(0, 5).map(item => item.templateId)];
        const replacement = makeFieldQuest(excluded);
        replacement.templateId = replacement.id;
        state.fieldQuests[index] = replacement;
    }
}
function replaceFieldQuest(index) {
    const q = state.fieldQuests[index];
    if (!q || state.credits < 5)
        return;
    state.credits -= 5;
    const excluded = [...state.fieldQuests.filter((_, i) => i !== index).map(item => item.templateId || item.id), ...state.fieldQuestHistory.slice(0, 5).map(item => item.templateId), q.templateId || q.id];
    const replacement = makeFieldQuest(excluded);
    replacement.templateId = replacement.id;
    state.fieldQuests[index] = replacement;
    save();
    renderChallenges();
    renderTop();
    toast('Challenge replaced.');
}
function renderChallenges() {
    initialiseFieldQuests();
    $('questCompletionCount').textContent = `${state.questCompletions || 0} completed`;
    $('fieldQuestList').innerHTML = state.fieldQuests.map((q, index) => { const progress = fieldQuestProgress(q), percent = Math.min(100, progress / q.target * 100); return `<article class="field-quest"><div class="field-quest-main"><div class="field-quest-top"><b>${escapeHTML(q.title)}</b><span class="quest-category">${escapeHTML(q.category)}</span></div><p>${escapeHTML(q.description)}</p><div class="progress"><div class="progress-fill" style="width:${percent}%"></div></div><div class="quest-progress-label">${Math.min(progress, q.target)} / ${q.target}</div>${q.bonus ? `<div class="quest-bonus">Bonus: also win ${q.bonus.target} match during this assignment, +${q.bonus.xp} XP / +${q.bonus.credits} CR</div>` : ''}</div><div class="field-quest-reward"><strong>+${q.xp} XP</strong><strong>+${q.credits} CR</strong><button class="btn btn-small" type="button" data-quest-replace="${index}" ${state.credits < 5 ? 'disabled' : ''}>Replace, 5 CR</button></div></article>`; }).join('');
    $('fieldQuestHistory').innerHTML = state.fieldQuestHistory.length ? state.fieldQuestHistory.slice(0, 8).map(q => `<div class="quest-history-row"><b>${escapeHTML(q.title)}</b><span>Completed, +${q.xp} XP / +${q.credits} CR</span></div>`).join('') : '<div class="empty">Completed challenges will be recorded here.</div>';
    renderQuestlines();
}
function freshState() {
    return {
        version: SAVE_VERSION, points: 0, credits: 12, wins: 0, losses: 0, matches: 0, contractsCompleted: 0, contractsFailed: 0, newUnlocks: [],
        winStreak: 0, bestStreak: 0, tokens: 1, tokenProgress: 0, results: [], logs: [], board: [], contract: null, hero: null, phase: 'board',
        nextBoost: false, insurance: false, nextBountyBoost: false, nextOperationBoost: false, achievements: [], unlockedTitles: ['Rookie'], title: 'Rookie',
        operationsCompleted: 0, bountiesCompleted: 0, operation: null, bounties: null,
        runsStarted: 0, bestRunXp: 0, bestContractStreak: 0, run: null, runHistory: [], rankRewardsClaimed: [], masteryRewardsClaimed: [], onboarded: false,
        matchReport: { potg: false, mvp: false, teamKill: false, eliminations: 0, finalBlows: 0, assists: 0, damage: 0, healing: 0, mitigation: 0, environmentalKills: 0, multikills: 0, deaths: 0 },
        profile: { badge: 'OW', accent: 'amber', frame: 'field', backdrop: 'grid', avatarStyle: 'standard', motto: 'Ready when called', displayName: 'Operator', avatarHero: '', avatarData: '', banner: 'field', bannerData: '', typography: 'system', layout: 'dossier', favouriteHeroes: [], featuredAchievements: [], showcaseStats: ['matches', 'winRate', 'wins', 'operations'] },
        cosmeticsUnlocked: ['badge-ow', 'frame-field', 'backdrop-grid', 'banner-field', 'accent-amber', 'font-system', 'layout-dossier', 'portrait-standard'], heroMasteryRewardsClaimed: [], heroMasteryChallengeClaims: [], pinnedContracts: [], fieldQuests: [], fieldQuestHistory: [], questCompletions: 0, questSerial: 0, questlineClaims: [], settings: { sound: true, soundDefaultApplied: true }
    };
}
function shuffle(items) { const copy = [...items]; for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
} return copy; }
function pick(items) { return items[Math.floor(Math.random() * items.length)]; }
function slug(value) { return String(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
function markCollectionNew(id) {
    if (!id)
        return;
    if (!Array.isArray(state.newUnlocks))
        state.newUnlocks = [];
    if (!state.newUnlocks.includes(id))
        state.newUnlocks.push(id);
}
function markCollectionSeen(id) {
    if (!Array.isArray(state.newUnlocks))
        state.newUnlocks = [];
    state.newUnlocks = id ? state.newUnlocks.filter(item => item !== id) : [];
    save();
    renderCollection();
}
function updateCollectionNewIndicators() {
    const count = Array.isArray(state.newUnlocks) ? state.newUnlocks.length : 0;
    const filter = $('collectionNewFilter'), nav = $('collectionNavNew'), clear = $('collectionMarkViewed');
    if (filter)
        filter.innerHTML = count ? `New <span class="filter-count">${count}</span>` : 'New';
    if (nav) {
        nav.textContent = count;
        nav.hidden = count === 0;
    }
    if (clear) {
        clear.hidden = count === 0;
        clear.textContent = count ? `Mark all viewed (${count})` : 'Mark all viewed';
    }
}
function rolePool(roles) { return HEROES.filter(hero => roles.includes(hero.role)).map(hero => hero.name); }
function roleClass(role) { return role; }
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function randomGroups(size, count, names) { const found = new Map(); let tries = 0; while (found.size < count && tries < count * 35) {
    tries++;
    const group = shuffle(names).slice(0, size).sort((a, b) => a.localeCompare(b));
    found.set(group.join('|'), group);
} return [...found.values()]; }
function makeContract({ title, category, description, points, kind, difficulty, eligibleNames, extra = {} }) { const picked = pick(MODIFIERS); return { id: `${difficulty}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, title, category, description, points, kind, difficulty, eligibleNames, modifier: { id: picked.id, name: picked.name, description: picked.description }, ...extra }; }
function offerPool(difficulty) {
    const pool = [], names = HEROES.map(h => h.name);
    const assignmentHeroes = shuffle(HEROES).slice(0, difficulty === 'easy' ? 4 : difficulty === 'medium' ? 5 : 4);
    if (difficulty === 'easy') {
        ROLES.forEach(role => pool.push(makeContract({ title: `Play a ${role}`, category: 'Role assignment', description: `Play any ${role} hero in one match. The result does not matter.`, points: 3, kind: 'role-play', difficulty, eligibleNames: rolePool([role]), extra: { targetRole: role } })));
        assignmentHeroes.forEach(hero => pool.push(makeContract({ title: `Field assignment: ${hero.name}`, category: 'Hero assignment', description: `Play ${hero.name} in one match. A win is not required.`, points: 4, kind: 'target-play', difficulty, eligibleNames: [hero.name], extra: { targetHero: hero.name } })));
        for (const group of randomGroups(4, 5, names))
            pool.push(makeContract({ title: `Choose from: ${group.join(', ')}`, category: 'Shortlist', description: 'Play one of the four listed heroes in a match.', points: 4, kind: 'shortlist-play', difficulty, eligibleNames: group }));
    }
    else if (difficulty === 'medium') {
        ROLES.forEach(role => pool.push(makeContract({ title: `Win as ${role}`, category: 'Role assignment', description: `Win one match while playing any ${role} hero.`, points: 7, kind: 'role-win', difficulty, eligibleNames: rolePool([role]), extra: { targetRole: role } })));
        assignmentHeroes.forEach(hero => pool.push(makeContract({ title: `Priority pick: ${hero.name}`, category: 'Hero assignment', description: `Win one match while playing ${hero.name}.`, points: 9, kind: 'target-win', difficulty, eligibleNames: [hero.name], extra: { targetHero: hero.name } })));
        for (const group of randomGroups(3, 5, names))
            pool.push(makeContract({ title: `Win with: ${group.join(', ')}`, category: 'Shortlist', description: 'Win one match with any one of these three heroes.', points: 8, kind: 'shortlist-win', difficulty, eligibleNames: group }));
    }
    else if (difficulty === 'hard') {
        const hardRoleJobs = [
            { role: 'Tank', title: 'Hold the Breach', description: 'As Tank, win with at least 4,500 mitigation.', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'mitigation', op: 'min', target: 4500, label: '4,500+ mitigation' }] },
            { role: 'Damage', title: 'Close the Engagement', description: 'As Damage, win with 12 eliminations and 6 final blows.', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 12, label: '12+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 6, label: '6+ final blows' }] },
            { role: 'Support', title: 'Keep the Line Standing', description: 'As Support, win with 5,000 healing and 7 or fewer deaths.', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'healing', op: 'min', target: 5000, label: '5,000+ healing' }, { type: 'stat', metric: 'deaths', op: 'max', target: 7, label: '7 or fewer deaths' }] }
        ];
        hardRoleJobs.forEach(job => pool.push(makeContract({ title: job.title, category: 'Role assignment', description: job.description, points: 18, kind: 'challenge', difficulty, eligibleNames: rolePool([job.role]), extra: { targetRole: job.role, requirements: job.requirements, requirementMode: 'all', requirement: 'Role-specific victory and performance objective' } })));
        assignmentHeroes.forEach(hero => pool.push(makeContract({ title: `Priority target: ${hero.name}`, category: 'Hero bounty', description: `Win one match as ${hero.name}.`, points: 12, kind: 'target-win', difficulty, eligibleNames: [hero.name], extra: { targetHero: hero.name } })));
        assignmentHeroes.forEach(hero => pool.push(makeContract({ title: `Signature assignment: ${hero.name}`, category: 'Hero assignment', description: `As ${hero.name}, win with at least 9 eliminations and 4 final blows.`, points: 19, kind: 'challenge', difficulty, eligibleNames: [hero.name], extra: { targetHero: hero.name, requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 9, label: '9+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 4, label: '4+ final blows' }], requirementMode: 'all', requirement: 'Victory, 9+ eliminations and 4+ final blows' } })));
    }
    else if (difficulty === 'insane') {
        const jobs = [
            { role: 'Tank', title: 'Siege Breaker', description: 'As Tank, win with 9,000 mitigation and 17 eliminations.', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'mitigation', op: 'min', target: 9000, label: '9,000+ mitigation' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 17, label: '17+ eliminations' }] },
            { role: 'Damage', title: 'Apex Duelist', description: 'As Damage, win with 22 eliminations and 13 final blows.', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 22, label: '22+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 13, label: '13+ final blows' }] },
            { role: 'Support', title: 'Battlefield Anchor', description: 'As Support, win with 10,000 healing and 15 eliminations.', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'healing', op: 'min', target: 10000, label: '10,000+ healing' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 15, label: '15+ eliminations' }] }
        ];
        jobs.forEach(job => pool.push(makeContract({ title: job.title, category: 'Role assignment', description: job.description, points: 35, kind: 'challenge', difficulty, eligibleNames: rolePool([job.role]), extra: { targetRole: job.role, requirements: job.requirements, requirementMode: 'all', requirement: 'Insane role-specific victory and performance objective' } })));
        assignmentHeroes.forEach(hero => pool.push(makeContract({ title: `Apex assignment: ${hero.name}`, category: 'Hero assignment', description: `As ${hero.name}, win with at least 20 eliminations and 11 final blows.`, points: 36, kind: 'challenge', difficulty, eligibleNames: [hero.name], extra: { targetHero: hero.name, requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 20, label: '20+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 11, label: '11+ final blows' }], requirementMode: 'all', requirement: 'Victory, 20+ eliminations and 11+ final blows' } })));
    }
    else if (difficulty === 'impossible') {
        const jobs = [
            { role: 'Tank', title: 'Unbreakable Siege', description: 'As Tank, win with 12,000 mitigation and 20 eliminations.', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'mitigation', op: 'min', target: 12000, label: '12,000+ mitigation' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 20, label: '20+ eliminations' }] },
            { role: 'Damage', title: 'One-Person Army', description: 'As Damage, win with 28 eliminations and 18 final blows.', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 28, label: '28+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 18, label: '18+ final blows' }] },
            { role: 'Support', title: 'Miracle Under Fire', description: 'As Support, win with 15,000 healing, 18 eliminations and 4 or fewer deaths.', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'healing', op: 'min', target: 15000, label: '15,000+ healing' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 18, label: '18+ eliminations' }, { type: 'stat', metric: 'deaths', op: 'max', target: 4, label: '4 or fewer deaths' }] }
        ];
        jobs.forEach(job => pool.push(makeContract({ title: job.title, category: 'Role assignment', description: job.description, points: 52, kind: 'challenge', difficulty, eligibleNames: rolePool([job.role]), extra: { targetRole: job.role, requirements: job.requirements, requirementMode: 'all', requirement: 'Impossible role-specific victory and performance objective' } })));
        assignmentHeroes.forEach(hero => pool.push(makeContract({ title: `Impossible assignment: ${hero.name}`, category: 'Hero assignment', description: `As ${hero.name}, win with at least 30 eliminations and 15 final blows.`, points: 54, kind: 'challenge', difficulty, eligibleNames: [hero.name], extra: { targetHero: hero.name, requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 30, label: '30+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 15, label: '15+ final blows' }], requirementMode: 'all', requirement: 'Victory, 30+ eliminations and 15+ final blows' } })));
    }
    for (const template of PERFORMANCE_CONTRACTS[difficulty]) {
        let eligibleNames = names;
        if (template.role)
            eligibleNames = rolePool([template.role]);
        let title = template.title, description = template.description;
        if (template.heroRandom) {
            const hero = pick(HEROES);
            eligibleNames = [hero.name];
            title = title.replaceAll('[hero]', hero.name);
            description = description.replaceAll('[hero]', hero.name);
        }
        pool.push(makeContract({
            title, category: template.category, description, points: template.points,
            kind: template.kind, difficulty, eligibleNames,
            extra: { metric: template.metric, threshold: template.threshold, accolade: template.accolade, requiresWin: !!template.requiresWin, requirement: template.requirement, requirements: template.requirements || [], requirementMode: template.requirementMode || 'all', targetRole: template.role || null, targetHero: template.heroRandom ? eligibleNames[0] : null }
        }));
    }
    return pool;
}
function contractDiversityFamily(contract) {
    const category = contract?.category || '';
    if (['Role assignment', 'Hero assignment', 'Shortlist', 'Hero bounty'].includes(category))
        return 'assignment';
    if (category === 'Match stats')
        return 'combat';
    if (category === 'Match accolade')
        return 'accolade';
    if (category === 'Survival')
        return 'survival';
    if (category === 'Teamplay')
        return 'teamplay';
    if (category === 'Role performance')
        return 'role-performance';
    if (category === 'Combined objective')
        return 'combined';
    if (category === 'Hero performance')
        return 'hero-performance';
    return category || 'other';
}
function chooseBoardOffer(pool, recentTitles, usedFamilies) {
    const fresh = pool.filter(item => !recentTitles.has(item.title));
    const candidates = fresh.length ? fresh : pool;
    const buckets = new Map();
    for (const item of candidates) {
        const family = contractDiversityFamily(item);
        if (!buckets.has(family))
            buckets.set(family, []);
        buckets.get(family).push(item);
    }
    let families = [...buckets.keys()].filter(family => !usedFamilies.has(family));
    if (!families.length)
        families = [...buckets.keys()];
    const family = pick(families);
    return pick(buckets.get(family));
}
function isRoleOrHeroAssignment(contract) {
    return ['Role assignment', 'Hero assignment', 'Hero bounty'].includes(contract?.category)
        || ['role-play', 'target-play', 'role-win', 'target-win'].includes(contract?.kind);
}
function buildBoard(keep = []) {
    const recent = new Set([...state.logs.slice(0, 24).map(x => x.contract), ...state.board.map(x => x.title), ...keep.map(x => x.title)]);
    const pinned = (state.pinnedContracts || []).map(id => state.board.find(item => item.id === id)).filter(Boolean);
    const next = [...keep, ...pinned.filter(item => !keep.some(kept => kept.id === item.id))];
    const usedFamilies = new Set(next.map(contractDiversityFamily));
    let missing = CONTRACT_DIFFICULTY_LEVELS.filter(level => !next.some(item => item.difficulty === level));
    if (!next.some(isRoleOrHeroAssignment) && missing.some(level => ['easy', 'medium', 'hard'].includes(level))) {
        const assignmentLevel = pick(missing.filter(level => ['easy', 'medium', 'hard'].includes(level)));
        const assignmentPool = offerPool(assignmentLevel).filter(isRoleOrHeroAssignment);
        const freshAssignments = assignmentPool.filter(item => !recent.has(item.title));
        const assignment = pick(freshAssignments.length ? freshAssignments : assignmentPool);
        next.push(assignment);
        recent.add(assignment.title);
        usedFamilies.add(contractDiversityFamily(assignment));
    }
    for (const difficulty of CONTRACT_DIFFICULTY_LEVELS) {
        if (next.some(item => item.difficulty === difficulty))
            continue;
        const pool = offerPool(difficulty);
        const chosen = chooseBoardOffer(pool, recent, usedFamilies);
        next.push(chosen);
        recent.add(chosen.title);
        usedFamilies.add(contractDiversityFamily(chosen));
    }
    state.board = CONTRACT_DIFFICULTY_LEVELS.map(level => next.find(item => item.difficulty === level)).filter(Boolean);
    boardCounter++;
}
function isUsableContract(item) {
    if (!item || !CONTRACT_DIFFICULTY_LEVELS.includes(item.difficulty))
        return false;
    if (!['role-play', 'target-play', 'shortlist-play', 'role-win', 'shortlist-win', 'target-win', 'stat', 'accolade', 'challenge'].includes(item.kind))
        return false;
    const validHeroes = new Set(HEROES.map(hero => hero.name));
    if (!Array.isArray(item.eligibleNames) || !item.eligibleNames.length || !item.eligibleNames.every(name => validHeroes.has(name)))
        return false;
    if (item.kind === 'stat')
        return ['eliminations', 'finalBlows', 'assists', 'damage', 'healing', 'mitigation', 'environmentalKills', 'multikills'].includes(item.metric) && Number.isFinite(item.threshold) && item.threshold > 0;
    if (item.kind === 'accolade')
        return ['potg', 'mvp', 'teamKill'].includes(item.accolade);
    if (item.kind === 'challenge')
        return Array.isArray(item.requirements) && item.requirements.length > 0 && item.requirements.every(requirement => {
            if (requirement.type === 'stat')
                return ['eliminations', 'finalBlows', 'assists', 'damage', 'healing', 'mitigation', 'environmentalKills', 'multikills', 'deaths'].includes(requirement.metric) && ['min', 'max'].includes(requirement.op) && Number.isFinite(requirement.target) && requirement.target >= 0;
            if (requirement.type === 'accolade')
                return ['potg', 'mvp', 'teamKill'].includes(requirement.key);
            if (requirement.type === 'accolade-any')
                return Array.isArray(requirement.keys) && requirement.keys.length > 0 && requirement.keys.every(key => ['potg', 'mvp', 'teamKill'].includes(key));
            return requirement.type === 'win';
        });
    return true;
}
function operationFromTemplate(template) {
    const targetHero = template.assignHero ? pick(HEROES).name : null;
    const cloneSteps = items => items.map(step => ({ ...step, requirements: step.requirements?.map(item => ({ ...item })), done: false }));
    const branchOptions = template.branchOptions ? template.branchOptions.map(option => ({ ...option, steps: cloneSteps(option.steps) })) : null;
    const steps = branchOptions ? [] : cloneSteps(template.steps);
    if (targetHero) {
        for (const step of steps)
            step.label = step.label.replaceAll('[hero]', targetHero);
    }
    return { id: template.id, category: template.category || 'Field work', title: targetHero ? `${template.title}: ${targetHero}` : template.title, description: targetHero ? template.description.replaceAll('[hero]', targetHero) : template.description, steps, branchOptions, branchChoice: null, progress: 0, uniqueHeroes: [], targetHero, assignedHeroWins: 0, winStreak: 0, lastMatchWasLoss: false, cleanStreak: 0, totals: {}, accolades: {}, contractCounts: {}, roleWins: {}, done: false, claimed: false, xp: template.xp, credits: template.credits };
}
function makeOperation(excludedIds = []) {
    const excluded = new Set(excludedIds);
    const available = OPERATIONS.filter(template => !excluded.has(template.id));
    return operationFromTemplate(pick(available.length ? available : OPERATIONS));
}
function makeBounties(excluded = []) {
    const excludedNames = new Set(excluded);
    let pool = shuffle(HEROES.filter(hero => !excludedNames.has(hero.name)));
    if (pool.length < 3) {
        const already = new Set(pool.map(hero => hero.name));
        pool = [...pool, ...shuffle(HEROES.filter(hero => !already.has(hero.name)))];
    }
    return { items: pool.slice(0, 3).map(hero => ({ hero: hero.name, done: false })) };
}
function directiveValue(run, d) {
    if (d.metric === 'uniqueHeroes')
        return (run.uniqueHeroes || []).length;
    if (d.metric === 'rolesPlayed')
        return (run.rolesPlayed || []).length;
    return Number(run[d.metric]) || 0;
}
function makeRunDirective(run) {
    const choices = RUN_DIRECTIVES.filter(item => directiveValue(run, item) < item.target);
    return { ...pick(choices.length ? choices : RUN_DIRECTIVES), completed: false };
}
const RUN_DIFFICULTIES = [
    { id: 'standard', name: 'Standard', tag: 'Standard', description: 'The usual Contract Office rules. Losses have no extra consequences.', hardOrdersOnLoss: 0, extraHardOrderOnStreak: false, failedContractFee: 0 },
    { id: 'veteran', name: 'Veteran', tag: 'Veteran', description: 'After a defeat, your next contract must be Hard, Insane or Impossible. The order stays active until you complete a Hard-or-higher contract. Contract rewards are unchanged.', hardOrdersOnLoss: 1, extraHardOrderOnStreak: false, stackHardOrders: false, failedContractFee: 0 },
    { id: 'legendary', name: 'Legendary', tag: 'High risk', description: 'After a defeat, your next contract must be Hard, Insane or Impossible. Consecutive defeats stack extra Hard-or-higher orders, up to three. Contract rewards are unchanged, but missed contracts cost 5 credits.', hardOrdersOnLoss: 1, extraHardOrderOnStreak: true, stackHardOrders: true, failedContractFee: 5 }
];
function runDifficultyConfig(run = state.run) { return RUN_DIFFICULTIES.find(item => item.id === (run?.difficulty || 'standard')) || RUN_DIFFICULTIES[0]; }
function freshRun(number, modifier = null, difficulty = 'standard') {
    const selectedDifficulty = RUN_DIFFICULTIES.some(item => item.id === difficulty) ? difficulty : 'standard';
    return { number, modifier: modifier || { id: 'standard', name: 'Standard issue', description: 'No special rules.' }, difficulty: selectedDifficulty, hardContractsOwed: 0, lossStreak: 0, startedAt: Date.now(), matches: 0, wins: 0, losses: 0, contractsCompleted: 0, contractsFailed: 0, xp: 0, credits: 0, bountiesCompleted: 0, bountyHeroes: [], bestStreak: 0, contractStreak: 0, bestContractStreak: 0, operationsCompleted: 0, operationsTotal: OPERATIONS_PER_RUN, operationHistory: [], operationQueue: null, operationCampaignComplete: false, milestonesClaimed: [], uniqueHeroes: [], rolesPlayed: [], spotlightCount: 0, directive: { ...pick(RUN_DIRECTIVES), completed: false } };
}
function initialiseRun() {
    if (!state.run) {
        state.runsStarted++;
        state.run = freshRun(state.runsStarted);
    }
    const run = state.run;
    if (!RUN_DIFFICULTIES.some(item => item.id === run.difficulty))
        run.difficulty = 'standard';
    if (!Number.isFinite(run.hardContractsOwed))
        run.hardContractsOwed = run.forceHardNext ? 1 : 0;
    run.hardContractsOwed = Math.max(0, Math.min(3, Math.floor(run.hardContractsOwed)));
    if (!Number.isFinite(run.lossStreak))
        run.lossStreak = 0;
    if (!Array.isArray(run.bountyHeroes))
        run.bountyHeroes = [];
    if (!Array.isArray(run.operationHistory))
        run.operationHistory = [];
    if (!Array.isArray(run.milestonesClaimed))
        run.milestonesClaimed = [];
    if (!Array.isArray(run.uniqueHeroes))
        run.uniqueHeroes = [];
    if (!Array.isArray(run.rolesPlayed))
        run.rolesPlayed = [...new Set(state.results.slice(-run.matches).map(result => result.role).filter(Boolean))];
    if (!Number.isFinite(run.spotlightCount))
        run.spotlightCount = state.results.slice(-run.matches).filter(result => result.performance?.potg || result.performance?.mvp).length;
    if (!run.directive || !RUN_DIRECTIVES.some(item => item.id === run.directive.id))
        run.directive = makeRunDirective(run);
    if (typeof run.directive.completed !== 'boolean')
        run.directive.completed = false;
    if (!Number.isFinite(run.operationsCompleted))
        run.operationsCompleted = 0;
    if (!Number.isFinite(run.contractStreak))
        run.contractStreak = 0;
    if (!Number.isFinite(run.bestContractStreak))
        run.bestContractStreak = run.contractStreak;
    if (!Number.isFinite(run.operationsTotal) || run.operationsTotal < 1)
        run.operationsTotal = OPERATIONS_PER_RUN;
    run.operationsTotal = Math.max(run.operationsTotal, OPERATIONS_PER_RUN);
    if (!Array.isArray(run.operationQueue))
        run.operationQueue = [];
    if (state.operation?.done) {
        if (!run.operationHistory.some(item => item.id === state.operation.id))
            run.operationHistory.push({ id: state.operation.id, title: state.operation.title, xp: state.operation.xp, credits: state.operation.credits, completedAt: Date.now() });
        run.operationsCompleted = Math.max(run.operationsCompleted, 1);
        state.operation = null;
    }
    const used = new Set([
        ...run.operationHistory.map(item => item.id),
        ...(state.operation?.id ? [state.operation.id] : []),
        ...run.operationQueue.map(item => item.id)
    ]);
    const activeCount = state.operation && !state.operation.done ? 1 : 0;
    const required = Math.max(0, run.operationsTotal - run.operationsCompleted - activeCount - run.operationQueue.length);
    if (required) {
        const additions = shuffle(OPERATIONS.filter(template => !used.has(template.id))).slice(0, required).map(operationFromTemplate);
        run.operationQueue.push(...additions);
    }
    if (!state.operation && run.operationsCompleted < run.operationsTotal) {
        state.operation = run.operationQueue.shift() || null;
    }
    if (!state.operation && run.operationsCompleted < run.operationsTotal) {
        const excluded = new Set(run.operationHistory.map(item => item.id));
        run.operationQueue = shuffle(OPERATIONS.filter(template => !excluded.has(template.id))).slice(0, run.operationsTotal - run.operationsCompleted).map(operationFromTemplate);
        state.operation = run.operationQueue.shift() || null;
    }
    run.operationCampaignComplete = run.operationsCompleted >= run.operationsTotal;
    if (!state.bounties || !Array.isArray(state.bounties.items))
        state.bounties = makeBounties(run.bountyHeroes);
}
function quickPlayStatTarget(metric, value) {
    const n = Number(value);
    if (!Number.isFinite(n) || n <= 0)
        return value;
    const bands = {
        eliminations: [[28, 14], [25, 14], [20, 12], [18, 11], [15, 10], [12, 9], [10, 7]],
        finalBlows: [[18, 8], [14, 7], [12, 6], [10, 6], [9, 6], [8, 5], [5, 3]],
        damage: [[15000, 9000], [12000, 8000], [10000, 7000]],
        healing: [[9500, 6500], [9000, 6500], [8500, 6000], [7000, 5500], [6000, 5000], [5000, 4500], [3500, 2800]],
        mitigation: [[8500, 5000], [7000, 5500], [6000, 4500], [5000, 4000], [3000, 2500]],
        environmentalKills: [[4, 2], [3, 2]],
        multikills: [[3, 2]]
    };
    for (const [ceiling, target] of (bands[metric] || []))
        if (n >= ceiling)
            return target;
    return value;
}
function swapTargetText(text, oldValue, newValue) {
    if (typeof text !== 'string' || oldValue === newValue)
        return text;
    const oldText = Number(oldValue).toLocaleString('en-US');
    const newText = Number(newValue).toLocaleString('en-US');
    return text.replace(new RegExp(`(^|[^0-9])${oldText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=$|[^0-9])`, 'g'), `$1${newText}`);
}
function retuneSavedContract(contract) {
    if (!contract || typeof contract !== 'object' || ['insane', 'impossible'].includes(contract.difficulty))
        return;
    const changes = [];
    const tune = (condition, field) => {
        if (!condition || condition.type === 'win' || condition.type?.startsWith('accolade'))
            return;
        const metric = condition.metric;
        if (!metric)
            return;
        const key = field || 'target';
        const oldValue = Number(condition[key]);
        if (!Number.isFinite(oldValue))
            return;
        if (metric === 'deaths')
            return;
        const next = quickPlayStatTarget(metric, oldValue);
        if (next === oldValue)
            return;
        condition[key] = next;
        if (condition.label)
            condition.label = swapTargetText(condition.label, oldValue, next);
        changes.push([oldValue, next]);
    };
    if (contract.kind === 'stat' && contract.metric)
        tune({ metric: contract.metric, target: contract.threshold }, 'target'), contract.threshold = quickPlayStatTarget(contract.metric, Number(contract.threshold));
    (contract.requirements || []).forEach(req => { if (req.type === 'stat' && req.op === 'min')
        tune(req, 'target'); });
    for (const [oldValue, newValue] of changes) {
        contract.description = swapTargetText(contract.description, oldValue, newValue);
        contract.requirement = swapTargetText(contract.requirement, oldValue, newValue);
    }
    if (contract.title === 'Thirty Eliminations')
        contract.title = 'Sustained Pressure';
    if (contract.title === 'Twenty Eliminations')
        contract.title = 'Consistent Pressure';
}
function retuneSavedOperation(operation) {
    if (!operation || typeof operation !== 'object')
        return;
    const tuneSteps = steps => {
        (steps || []).forEach(step => {
            if (step.done)
                return;
            const changes = [];
            const tune = (metric, oldValue) => {
                const next = quickPlayStatTarget(metric, Number(oldValue));
                if (next !== oldValue && next !== Number(oldValue))
                    changes.push([Number(oldValue), next]);
                return next;
            };
            if (step.kind === 'stat' && step.metric && Number.isFinite(Number(step.threshold)))
                step.threshold = tune(step.metric, step.threshold);
            (step.requirements || []).forEach(req => { if (req.metric && Number.isFinite(Number(req.threshold)))
                req.threshold = tune(req.metric, req.threshold); });
            for (const [oldValue, newValue] of changes)
                step.label = swapTargetText(step.label, oldValue, newValue);
        });
    };
    tuneSteps(operation.steps);
    (operation.branchOptions || []).forEach(option => tuneSteps(option.steps));
}
function load() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (!saved || !SAVE_VERSIONS.includes(saved.version) || !Array.isArray(saved.results) || !Array.isArray(saved.logs))
            return false;
        const oldVersion = saved.version;
        state = { ...freshState(), ...saved, version: SAVE_VERSION };
        state.profile = { ...freshState().profile, ...(saved.profile || {}) };
        state.settings = { ...freshState().settings, ...(saved.settings || {}) };
        state.matchReport = { ...freshState().matchReport, ...(saved.matchReport || {}) };
        delete state.daily;
        delete state.weekly;
        const numKeys = ['points', 'credits', 'wins', 'losses', 'matches', 'contractsCompleted', 'contractsFailed', 'winStreak', 'bestStreak', 'tokens', 'tokenProgress', 'operationsCompleted', 'bountiesCompleted', 'runsStarted', 'bestRunXp', 'bestContractStreak'];
        for (const key of numKeys)
            if (!Number.isFinite(state[key]))
                state[key] = 0;
        if (!Array.isArray(state.achievements))
            state.achievements = [];
        if (!Array.isArray(state.newUnlocks))
            state.newUnlocks = [];
        if (!Array.isArray(state.unlockedTitles) || !state.unlockedTitles.length)
            state.unlockedTitles = ['Rookie'];
        if (!Array.isArray(state.results))
            state.results = [];
        if (!Array.isArray(state.logs))
            state.logs = [];
        if (!Array.isArray(state.runHistory))
            state.runHistory = [];
        if (!Array.isArray(state.rankRewardsClaimed))
            state.rankRewardsClaimed = [];
        if (!Array.isArray(state.masteryRewardsClaimed))
            state.masteryRewardsClaimed = [];
        if (typeof state.onboarded !== 'boolean')
            state.onboarded = false;
        if (!['OW', '//', '01', 'A7', '∆', 'V', 'IX', '★', '⌖', '▰', '◎', '☄', '♜', '⬡', '◉'].includes(state.profile.badge))
            state.profile.badge = 'OW';
        if (!['amber', 'teal', 'rust', 'gold', 'olive', 'steel', 'ivory', 'cobalt', 'crimson', 'violet', 'cyan', 'rose'].includes(state.profile.accent))
            state.profile.accent = 'amber';
        if (!['plain', 'field', 'brass', 'veteran', 'command', 'obsidian', 'cobalt', 'crimson', 'verdant'].includes(state.profile.frame))
            state.profile.frame = 'field';
        if (!['plain', 'grid', 'topo', 'stripes', 'midnight', 'carbon', 'ember'].includes(state.profile.backdrop))
            state.profile.backdrop = 'grid';
        if (typeof state.profile.motto !== 'string')
            state.profile.motto = 'Ready when called';
        state.profile.motto = state.profile.motto.slice(0, 56);
        state.settings.sound = !!state.settings.sound;
        state.nextBountyBoost = !!state.nextBountyBoost;
        state.nextOperationBoost = !!state.nextOperationBoost;
        if (!state.matchReport || typeof state.matchReport !== 'object')
            state.matchReport = freshState().matchReport;
        for (const key of ['potg', 'mvp', 'teamKill'])
            state.matchReport[key] = !!state.matchReport[key];
        for (const key of ['eliminations', 'finalBlows', 'assists', 'environmentalKills', 'multikills', 'deaths'])
            state.matchReport[key] = Math.max(0, Math.min(999, Math.floor(Number(state.matchReport[key]) || 0)));
        for (const key of ['damage', 'healing', 'mitigation'])
            state.matchReport[key] = Math.max(0, Math.min(99999, Math.floor(Number(state.matchReport[key]) || 0)));
        if (state.contract?.kind === 'challenge' && !isUsableContract(state.contract)) {
            state.contract = null;
            state.hero = null;
            state.phase = 'board';
        }
        if (!['board', 'hero', 'match'].includes(state.phase))
            state.phase = 'board';
        if (oldVersion < 6) {
            state.contract = null;
            state.hero = null;
            state.phase = 'board';
            state.board = [];
            if (!Number.isFinite(saved.credits))
                state.credits = Math.max(12, state.contractsCompleted * 2);
            if (!Number.isFinite(saved.matches))
                state.matches = state.results.length;
            if (!Number.isFinite(saved.wins))
                state.wins = state.results.filter(result => result.won).length;
            if (!Number.isFinite(saved.losses))
                state.losses = state.results.filter(result => !result.won).length;
            let streak = 0, best = 0;
            for (const result of state.results) {
                streak = result.won ? streak + 1 : 0;
                best = Math.max(best, streak);
            }
            state.bestStreak = Math.max(state.bestStreak, best);
        }
        if (oldVersion < 7) {
            state.runsStarted = Math.max(0, state.runsStarted) + 1;
            state.run = freshRun(state.runsStarted);
            state.operation = makeOperation();
            state.bounties = makeBounties();
            state.contract = null;
            state.hero = null;
            state.phase = 'board';
            state.board = [];
            state.winStreak = 0;
        }
        if (state.phase !== 'board' && !isUsableContract(state.contract)) {
            state.contract = null;
            state.hero = null;
            state.phase = 'board';
        }
        if (state.phase === 'match' && (!state.hero || !state.contract.eligibleNames.includes(state.hero.name))) {
            state.hero = null;
            state.phase = 'hero';
        }
        if (state.title && !state.unlockedTitles.includes(state.title))
            state.title = 'Rookie';
        initialiseRun();
        if (oldVersion < 14 && state.run) {
            state.run.operationQueue = [];
            initialiseRun();
        }
        initialiseFieldQuests();
        if (oldVersion < 12) {
            for (const category of MASTERY_CATEGORIES) {
                const count = state.results.filter(result => result.success && result.category === category.category).length;
                for (const tier of MASTERY_TIERS) {
                    const rewardId = `${category.id}-${tier.target}`;
                    if (count >= tier.target && !state.masteryRewardsClaimed.includes(rewardId)) {
                        state.masteryRewardsClaimed.push(rewardId);
                        state.points += tier.xp;
                        state.credits += tier.credits;
                    }
                }
            }
            if (state.run?.operationCampaignComplete && !state.run.campaignRewardClaimed) {
                state.run.campaignRewardClaimed = true;
                state.points += 35;
                state.credits += 25;
                if (!state.unlockedTitles.includes('Campaign Finisher'))
                    state.unlockedTitles.push('Campaign Finisher');
            }
        }
        if (state.run) {
            if (!Number.isFinite(state.run.contractStreak))
                state.run.contractStreak = 0;
            if (!Number.isFinite(state.run.bestContractStreak))
                state.run.bestContractStreak = state.run.contractStreak;
            if (!Array.isArray(state.run.milestonesClaimed))
                state.run.milestonesClaimed = [];
            if (!Array.isArray(state.run.uniqueHeroes))
                state.run.uniqueHeroes = [...new Set(state.results.slice(-state.run.matches).map(result => result.hero))];
        }
        if (oldVersion < 6)
            processAchievements(true);
        if (oldVersion < 14)
            processAchievements(true);
        processRankMilestones(true);
        if (oldVersion < 18 && state.phase === 'board') {
            const pinnedIds = new Set(Array.isArray(state.pinnedContracts) ? state.pinnedContracts : []);
            state.board = (state.board || []).filter(item => item && pinnedIds.has(item.id));
            state.pinnedContracts = state.board.map(item => item.id);
            buildBoard();
        }
        if (oldVersion < 20) {
            (state.board || []).forEach(retuneSavedContract);
            if (state.phase === 'hero')
                retuneSavedContract(state.contract);
            if (state.operation)
                retuneSavedOperation(state.operation);
            (state.run?.operationQueue || []).forEach(retuneSavedOperation);
            if (state.phase === 'board')
                buildBoard();
        }
        if (oldVersion < 21) {
            const hasAssistGoal = item => !!item && (item.metric === 'assists' ||
                (item.requirements || []).some(req => req.metric === 'assists'));
            const oldOffers = (state.board || []).filter(hasAssistGoal);
            if (oldOffers.length) {
                const removedIds = new Set(oldOffers.map(item => item.id));
                state.board = (state.board || []).filter(item => !removedIds.has(item.id));
                state.pinnedContracts = (state.pinnedContracts || []).filter(id => !removedIds.has(id));
            }
            if (state.phase === 'hero' && hasAssistGoal(state.contract)) {
                state.contract = null;
                state.hero = null;
                state.phase = 'board';
            }
            const rebalanceOperation = operation => {
                if (!operation)
                    return;
                const retiredNames = {
                    'assist-leader': ['Controlled Engagement', 'Finish two matches with six or fewer deaths in each.'],
                    'assist-network': ['Final Blow Ledger', 'Record 25 final blows across your match reports.'],
                    'assist-network-op': ['Measured Pressure', 'In one match, record 10 eliminations and 4 final blows.']
                };
                if (retiredNames[operation.id]) {
                    [operation.title, operation.description] = retiredNames[operation.id];
                }
                const tuneSteps = steps => (steps || []).forEach(step => {
                    if (step.done)
                        return;
                    if (step.kind === 'stat' && step.metric === 'assists') {
                        step.kind = 'clean-match-streak';
                        step.deathLimit = 6;
                        step.target = 2;
                        step.label = 'Finish 2 matches with 6 or fewer deaths';
                        delete step.metric;
                        delete step.threshold;
                    }
                    if (step.kind === 'stat-total' && step.metric === 'assists') {
                        if (operation.id === 'field-doctrine') {
                            step.metric = 'damage';
                            step.target = 20000;
                            step.label = 'Deal 20,000 damage across matches';
                        }
                        else {
                            step.metric = 'finalBlows';
                            step.target = 25;
                            step.label = 'Record 25 final blows across matches';
                        }
                    }
                    if (step.kind === 'stat-combo' && (step.requirements || []).some(req => req.metric === 'assists')) {
                        step.requirements = step.requirements.map(req => req.metric === 'assists' ? { metric: 'finalBlows', threshold: 4 } : req);
                        step.label = 'Reach the listed elimination and final-blow targets in one match';
                    }
                    (step.requirements || []).forEach(req => {
                        if (req.metric === 'assists') {
                            req.metric = 'finalBlows';
                            req.threshold = 4;
                            req.label = '4+ final blows';
                        }
                    });
                });
                tuneSteps(operation.steps);
                (operation.branchOptions || []).forEach(option => {
                    if (operation.id === 'field-doctrine' && option.id === 'reconnaissance')
                        option.description = 'Use four different heroes and deal 20,000 damage across matches.';
                    tuneSteps(option.steps);
                });
            };
            rebalanceOperation(state.operation);
            (state.run?.operationQueue || []).forEach(rebalanceOperation);
            state.fieldQuests = (state.fieldQuests || []).filter(quest => quest.kind !== 'assists');
            initialiseFieldQuests();
            if (oldOffers.length || state.phase === 'board' && state.board.length !== 5)
                buildBoard();
        }
        const levels = Array.isArray(state.board) ? state.board.map(item => item?.difficulty) : [];
        const expectedBoardCounts = normalizedBoardCounts();
        const expectedBoardTotal = Object.values(expectedBoardCounts).reduce((sum, value) => sum + value, 0);
        const valid = levels.length === expectedBoardTotal && CONTRACT_DIFFICULTY_LEVELS.every(level => levels.filter(value => value === level).length === expectedBoardCounts[level]) && state.board.every(isUsableContract);
        if (!valid)
            buildBoard();
        else if (state.phase === 'board' && !state.board.some(isRoleOrHeroAssignment))
            buildBoard();
        normalizeExtendedState();
        syncCosmetics(true);
        save();
        return true;
    }
    catch (error) {
        console.warn('Could not load career:', error);
        return false;
    }
}
function save() { const badge = $('saveState'); try {
    state.version = SAVE_VERSION;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    badge.textContent = 'Saved on this device';
    badge.classList.remove('save-error');
    badge.title = 'Saved in this browser only. Export a backup from Career to move it elsewhere.';
}
catch (error) {
    badge.textContent = 'Save failed';
    badge.classList.add('save-error');
    badge.title = 'Browser storage could not save your latest changes. Export a backup if possible.';
    console.warn('Career save failed:', error);
} }
const TOAST_META = {
    info: { label: 'Update', symbol: 'i' },
    contract: { label: 'Contract complete', symbol: '✓' },
    achievement: { label: 'Achievement unlocked', symbol: '★' },
    directive: { label: 'Directive complete', symbol: '◆' },
    operation: { label: 'Operation complete', symbol: '✓' },
    objective: { label: 'Objective complete', symbol: '›' },
    quest: { label: 'Challenge complete', symbol: '✓' },
    bounty: { label: 'Bounty cleared', symbol: '⌖' },
    mastery: { label: 'Mastery reward', symbol: '✦' },
    cosmetic: { label: 'New item', symbol: '◇' },
    rank: { label: 'Career reward', symbol: '↑' },
    milestone: { label: 'Run milestone', symbol: '◆' },
    reward: { label: 'Reward', symbol: '+' },
    'reward-summary': { label: 'More rewards', symbol: '+' },
    error: { label: 'Problem', symbol: '!' }
};
function showQueuedToast() {
    toastQueueTimer = null;
    if (toastActive || !toastQueue.length)
        return;
    const item = toastQueue.shift(), node = $('toast'), meta = TOAST_META[item.kind] || TOAST_META.info;
    toastActive = true;
    node.dataset.kind = item.kind;
    node.innerHTML = `<span class="toast-symbol" aria-hidden="true">${meta.symbol}</span><span class="toast-content"><span class="toast-label">${meta.label}</span><span class="toast-message">${escapeHTML(item.message)}</span></span>`;
    node.classList.remove('show');
    void node.offsetWidth;
    node.classList.add('show');
    playSound(item.kind === 'error' ? 'error' : 'reward');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        node.classList.remove('show');
        toastActive = false;
        toastTimer = null;
        if (toastQueue.length)
            toastQueueTimer = setTimeout(showQueuedToast, 320);
    }, 3100);
}
function toast(message, kind = 'info') {
    if (!message)
        return;
    const text = String(message);
    if (toastQueue.some(item => item.message === text))
        return;
    const priority = { achievement: 100, directive: 95, operation: 90, rank: 85, cosmetic: 80, quest: 75, bounty: 70, mastery: 65, milestone: 60, contract: 55, objective: 45, reward: 30, info: 10, 'reward-summary': 0 };
    const item = { message: text, kind };
    const regular = toastQueue.filter(entry => entry.kind !== 'reward-summary');
    if (regular.length >= 5) {
        const lowest = regular.reduce((a, b) => (priority[a.kind] || 20) < (priority[b.kind] || 20) ? a : b);
        if ((priority[kind] || 20) > (priority[lowest.kind] || 20))
            toastQueue.splice(toastQueue.indexOf(lowest), 1);
        if (!toastQueue.some(entry => entry.kind === 'reward-summary'))
            toastQueue.push({ message: 'Additional rewards were earned. See the after-action report for the full breakdown.', kind: 'reward-summary' });
        if (regular.includes(lowest) && (priority[kind] || 20) > (priority[lowest.kind] || 20))
            toastQueue.push(item);
    }
    else
        toastQueue.push(item);
    toastQueue.sort((a, b) => (priority[b.kind] ?? 20) - (priority[a.kind] ?? 20));
    if (!toastActive && !toastQueueTimer)
        toastQueueTimer = setTimeout(showQueuedToast, 120);
}
function completionToastKind(message) {
    const value = String(message).toLowerCase();
    if (value.startsWith('achievement unlocked:'))
        return 'achievement';
    if (value.startsWith('run directive completed:'))
        return 'directive';
    if (value.startsWith('operation complete:') || value.startsWith('campaign reward:') || value.startsWith('run campaign cleared:'))
        return 'operation';
    if (value.startsWith('operation step completed:') || value.startsWith('next operation unlocked:'))
        return 'objective';
    if (value.startsWith('field challenge complete:') || value.startsWith('questline stage complete:'))
        return 'quest';
    if (value.startsWith('wanted target cleared:') || value.startsWith('all bounties cleared.'))
        return 'bounty';
    if (value.includes('mastery:') || value.includes('mastery level') || value.includes('challenge completed'))
        return 'mastery';
    if (value.startsWith('new cosmetic unlocked:'))
        return 'cosmetic';
    if (value.startsWith('rank reward unlocked:'))
        return 'rank';
    if (value.startsWith('run milestone:'))
        return 'milestone';
    return null;
}
function rankData() { let current = RANKS[0]; for (const rank of RANKS)
    if (state.points >= rank.min)
        current = rank; const index = RANKS.indexOf(current), next = RANKS[index + 1] || null; return { current, next, index, level: index + 1, total: RANKS.length, percent: next ? Math.max(0, Math.min(100, (state.points - current.min) / (next.min - current.min) * 100)) : 100 }; }
function renderTop() {
    const rank = rankData(), run = state.run || freshRun(1);
    document.documentElement.dataset.accent = state.profile?.accent || 'amber';
    $('brandMark').textContent = state.profile?.badge || 'OW';
    $('soundBtn').textContent = `Sound: ${state.settings?.sound ? 'on' : 'off'}`;
    $('soundBtn').setAttribute('aria-pressed', String(!!state.settings?.sound));
    $('soundToggle').checked = !!state.settings?.sound;
    $('callSign').textContent = state.title || 'Rookie';
    $('rankStat').textContent = rank.current.name;
    $('xpStat').textContent = state.points.toLocaleString();
    $('creditsStat').textContent = state.credits.toLocaleString();
    $('runMatchesStat').textContent = run.matches.toLocaleString();
    $('runXpStat').textContent = run.xp.toLocaleString();
    $('rankLabel').textContent = rank.next ? `Rank ${rank.level} of ${rank.total}: ${rank.current.name} to ${rank.next.name}` : `Rank ${rank.level} of ${rank.total}: ${rank.current.name} (max)`;
    $('rankNext').textContent = rank.next ? `${rank.next.min - state.points} XP to next rank` : 'Top rank reached';
    $('rankFill').style.width = rank.percent + '%';
    $('tokenCount').textContent = state.tokens;
    $('opsCount').textContent = run.operationCampaignComplete ? `${run.operationsTotal}/${run.operationsTotal}` : `${run.operationsCompleted}/${run.operationsTotal}`;
}
function requirementMet(requirement, hero, won, performance = {}) {
    if (requirement.type === 'stat') {
        const value = Number(performance[requirement.metric] || 0);
        return requirement.op === 'max' ? value <= requirement.target : value >= requirement.target;
    }
    if (requirement.type === 'accolade')
        return !!performance[requirement.key];
    if (requirement.type === 'accolade-any')
        return requirement.keys.some(key => !!performance[key]);
    if (requirement.type === 'win')
        return !!won;
    return false;
}
function contractSuccess(c, hero, won, performance = {}) {
    switch (c.kind) {
        case 'role-play': return hero.role === c.targetRole;
        case 'target-play': return hero.name === c.targetHero;
        case 'shortlist-play': return c.eligibleNames.includes(hero.name);
        case 'role-win': return won && hero.role === c.targetRole;
        case 'shortlist-win': return won && c.eligibleNames.includes(hero.name);
        case 'target-win': return won && hero.name === c.targetHero;
        case 'stat': return Number(performance[c.metric] || 0) >= c.threshold;
        case 'accolade': return !!performance[c.accolade] && (!c.requiresWin || won);
        case 'challenge': {
            const checks = (c.requirements || []).map(requirement => requirementMet(requirement, hero, won, performance));
            return c.requirementMode === 'any' ? checks.some(Boolean) : checks.every(Boolean);
        }
        default: return false;
    }
}
function contractRequirementText(c) {
    if (c.kind === 'stat')
        return `Record at least ${c.threshold} ${c.metric.replace(/[A-Z]/g, m => ' ' + m.toLowerCase())}.`;
    if (c.kind === 'accolade')
        return `Record ${c.requirement || c.accolade}${c.requiresWin ? ' and win the match' : ''}.`;
    if (c.kind === 'challenge')
        return (c.requirements || []).map(req => req.label || req.metric || req.type).join(c.requirementMode === 'any' ? ' OR ' : ' AND ') + '.';
    return c.kind.endsWith('win') ? 'A win is required.' : 'Play one match with an eligible hero. The match result does not matter.';
}
function readPerformance() {
    const number = id => Math.max(0, Math.min(['perfDamage', 'perfHealing', 'perfMitigation'].includes(id) ? 99999 : 999, Math.floor(Number($(id).value) || 0)));
    return {
        potg: $('perfPotg').checked, mvp: $('perfMvp').checked, teamKill: $('perfTeamKill').checked,
        eliminations: number('perfEliminations'), finalBlows: number('perfFinalBlows'), assists: number('perfAssists'),
        damage: number('perfDamage'), healing: number('perfHealing'), mitigation: number('perfMitigation'),
        environmentalKills: number('perfEnvironmental'), multikills: number('perfMultikills'), deaths: number('perfDeaths')
    };
}
function applyPerformanceToForm(performance = state.matchReport) {
    const p = performance || {};
    $('perfPotg').checked = !!p.potg;
    $('perfMvp').checked = !!p.mvp;
    $('perfTeamKill').checked = !!p.teamKill;
    $('perfEliminations').value = p.eliminations || '';
    $('perfFinalBlows').value = p.finalBlows || '';
    $('perfAssists').value = p.assists || '';
    $('perfDamage').value = p.damage || '';
    $('perfHealing').value = p.healing || '';
    $('perfMitigation').value = p.mitigation || '';
    $('perfEnvironmental').value = p.environmentalKills || '';
    $('perfMultikills').value = p.multikills || '';
    $('perfDeaths').value = p.deaths || '';
}
function syncPerformance() { state.matchReport = readPerformance(); save(); renderPerformanceProgress(); }
function clearPerformance() {
    ['perfPotg', 'perfMvp', 'perfTeamKill'].forEach(id => $(id).checked = false);
    ['perfEliminations', 'perfFinalBlows', 'perfAssists', 'perfDamage', 'perfHealing', 'perfMitigation', 'perfEnvironmental', 'perfMultikills', 'perfDeaths'].forEach(id => $(id).value = '');
    state.matchReport = { potg: false, mvp: false, teamKill: false, eliminations: 0, finalBlows: 0, assists: 0, damage: 0, healing: 0, mitigation: 0, environmentalKills: 0, multikills: 0, deaths: 0 };
}
function showView(name) { const navName = name === 'hero' || name === 'match' ? 'dispatch' : name; activeTab = navName; document.querySelectorAll('.view').forEach(view => view.classList.remove('active')); const viewId = { overview: 'dashboardView', dispatch: 'dispatchView', operations: 'operationsView', challenges: 'challengesView', mastery: 'masteryView', achievements: 'achievementsView', profile: 'profileView', collection: 'collectionView', shop: 'shopView', career: 'careerView', hero: 'heroView', match: 'matchView' }[name]; const view = $(viewId); if (!view)
    return; view.classList.add('active'); document.querySelectorAll('[data-tab]').forEach(button => { const active = button.dataset.tab === navName; button.classList.toggle('active', active); if (active)
    button.setAttribute('aria-current', 'page');
else
    button.removeAttribute('aria-current'); }); if (name === 'overview')
    renderDashboard(); const heading = view.querySelector('h2'); if (heading) {
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
} }
function renderContractRow(c, index) { const modifier = c.modifier || MODIFIERS[4], pinned = (state.pinnedContracts || []).includes(c.id), owed = state.run?.hardContractsOwed || 0, blocked = owed > 0 && !contractIsAtLeast(c.difficulty, 'hard'); const acceptLabel = blocked ? 'Hard+ required' : owed > 0 ? 'Required Hard+ pick' : 'Accept job'; return `<article class="contract-row ${blocked ? 'contract-locked' : ''}"><div class="contract-grade"><span class="grade ${c.difficulty}">${c.difficulty}</span><span class="contract-reward">+${c.points} XP</span></div><div class="contract-copy"><div class="category">${escapeHTML(c.category)}${pinned ? '<span class="contract-pinned">Pinned</span>' : ''}</div><h4>${escapeHTML(c.title)}</h4><p>${escapeHTML(c.description)}</p><div class="modifier-line">${escapeHTML(modifier.name)}: ${escapeHTML(modifier.description)}</div></div><div class="contract-actions"><button class="btn btn-primary btn-small" data-accept="${index}" type="button" ${blocked ? 'disabled' : ''}>${acceptLabel}</button><button class="details" data-details="${index}" type="button">Inspect</button><button class="pin ${pinned ? 'pinned' : ''}" data-pin="${index}" type="button">${pinned ? 'Unpin' : 'Pin'}</button><button class="swap" data-swap="${index}" type="button" ${state.credits < 4 || pinned ? 'disabled' : ''}>Replace, 4 cr</button></div></article>`; }
function contractEligibilityText(c) {
    if (c.targetRole)
        return `Any ${c.targetRole} hero (${c.eligibleNames.length} eligible)`;
    if (c.targetHero)
        return c.targetHero;
    if (c.kind === 'role-play' || c.kind === 'role-win')
        return `Any ${c.targetRole} hero (${c.eligibleNames.length} eligible)`;
    if (c.kind === 'target-play' || c.kind === 'target-win')
        return c.targetHero;
    if (c.kind === 'shortlist-play' || c.kind === 'shortlist-win')
        return `${c.eligibleNames.length} named heroes`;
    if (c.kind === 'challenge' && c.eligibleNames.length < HEROES.length)
        return `${c.eligibleNames.length} eligible heroes`;
    return `Any hero (${HEROES.length} eligible)`;
}
function inspectContract(index) {
    const c = state.board[index];
    if (!c)
        return;
    const mod = c.modifier || MODIFIERS[4];
    const names = c.eligibleNames.length > 16 ? `${c.eligibleNames.slice(0, 16).join(', ')} and ${c.eligibleNames.length - 16} more` : c.eligibleNames.join(', ');
    const condition = ['stat', 'accolade', 'challenge'].includes(c.kind) ? `${contractRequirementText(c)} Enter the relevant values in your post-match report.` : c.kind.endsWith('win') ? 'A win is required.' : 'Play one match with an eligible hero. The match result does not matter.';
    const content = `<dl class="details-list"><dt>Difficulty</dt><dd>${escapeHTML(c.difficulty.charAt(0).toUpperCase() + c.difficulty.slice(1))}</dd><dt>Category</dt><dd>${escapeHTML(c.category)}</dd><dt>Objective</dt><dd>${escapeHTML(condition)}</dd><dt>Eligible heroes</dt><dd>${escapeHTML(contractEligibilityText(c))}<div class="details-heroes">${c.eligibleNames.map(name => `<span>${escapeHTML(name)}</span>`).join('')}</div></dd><dt>Base reward</dt><dd>+${c.points} XP and ${3 + Math.floor(c.points / 2)} credits on completion</dd><dt>Contract modifier</dt><dd>${escapeHTML(mod.name)}: ${escapeHTML(mod.description)}</dd><dt>Progress</dt><dd>Not started. Progress is checked when you submit the match result.</dd></dl>`;
    const locked = (state.run?.hardContractsOwed || 0) > 0 && !contractIsAtLeast(c.difficulty, 'hard');
    openModal(c.title, locked ? 'A previous defeat has put you under Hard-or-higher contract orders. Choose the Hard, Insane or Impossible offer before taking another contract.' : c.description, locked ? null : 'Accept contract', locked ? null : () => acceptContract(index), content);
}
function renderBoard() { $('contractList').innerHTML = state.board.map(renderContractRow).join(''); $('boardNumber').textContent = `Board ${boardCounter}`; $('tokenRefreshBtn').disabled = state.tokens < 1 || state.phase !== 'board'; $('creditRefreshBtn').disabled = state.credits < 7 || state.phase !== 'board'; const notice = $('dispatchNotice'), owed = state.run?.hardContractsOwed || 0; if (notice) {
    if (owed > 0) {
        notice.textContent = `${owed} Hard, Insane or Impossible ${owed === 1 ? 'contract' : 'contracts'} must be completed before lower-tier assignments resume.`;
        notice.className = 'notice bad';
    }
    else {
        notice.textContent = '';
        notice.className = 'notice hide';
    }
} }
function acceptContract(index) { if (state.phase !== 'board')
    return; const c = state.board[index]; if (!c)
    return; if ((state.run?.hardContractsOwed || 0) > 0 && !contractIsAtLeast(c.difficulty, 'hard')) {
    toast('Hard orders are active. Choose Hard, Insane or Impossible first.', 'error');
    return;
} state.contract = c; state.pinnedContracts = (state.pinnedContracts || []).filter(id => id !== c.id); state.hero = null; state.phase = 'hero'; activeFilter = 'All'; $('heroSearch').value = ''; save(); if (currentRunModifier().id === 'random-deployment') {
    const list = eligibleHeroes();
    if (list.length) {
        chooseHero(pick(list).name);
        toast(`Random deployment: ${state.hero.name}.`);
        return;
    }
} renderHeroSelect(); showView('hero'); }
function renderAcceptedJob(target, c) { const mod = c.modifier || MODIFIERS[4], hardOrder = (state.run?.hardContractsOwed || 0) > 0 && contractIsAtLeast(c.difficulty, 'hard'); $(target).innerHTML = `<div class="meta"><span>${escapeHTML(c.difficulty)} contract</span><span>+${c.points} XP</span><span>${escapeHTML(c.category)}</span></div><h3>${escapeHTML(c.title)}</h3><p>${escapeHTML(c.description)}</p><p style="margin-top:5px;color:var(--amber-light)">${escapeHTML(mod.name)}: ${escapeHTML(mod.description)}</p>${hardOrder ? `<p style="margin-top:5px;color:var(--amber-light)">Hard order: complete this contract to clear one outstanding order. ${state.run.hardContractsOwed} remaining.</p>` : ''}${state.nextBoost ? '<p style="margin-top:5px;color:var(--green)">Payout booster active: +50% XP on completion.</p>' : ''}${state.insurance ? '<p style="margin-top:3px;color:var(--green)">Contract insurance active.</p>' : ''}`; }
function eligibleHeroes() { const names = new Set(state.contract?.eligibleNames || []); const pool = HEROES.filter(hero => names.has(hero.name)); if (currentRunModifier().id === 'no-repeat') {
    const fresh = pool.filter(hero => !(state.run?.uniqueHeroes || []).includes(hero.name));
    if (fresh.length)
        return fresh;
} return pool; }
function renderHeroSelect() { if (!state.contract)
    return; renderAcceptedJob('acceptedJob', state.contract); const query = $('heroSearch').value.trim().toLowerCase(); const list = eligibleHeroes().filter(hero => (activeFilter === 'All' || hero.role === activeFilter) && (hero.name.toLowerCase().includes(query) || hero.role.toLowerCase().includes(query))); $('heroGrid').innerHTML = list.map(hero => `<button type="button" class="hero-choice" data-hero="${escapeHTML(hero.name)}"><b>${escapeHTML(hero.name)}</b><span class="role-${roleClass(hero.role)}">${hero.role}</span></button>`).join('') || '<div class="empty">No heroes match that search.</div>'; }
function chooseHero(name) { if (state.phase !== 'hero' || !state.contract)
    return; const hero = HEROES.find(h => h.name === name); if (!hero || !eligibleHeroes().some(item => item.name === name))
    return; state.hero = hero; state.phase = 'match'; save(); renderMatch(); showView('match'); }
function renderMatch() { applyPerformanceToForm(); renderAcceptedJob('matchJob', state.contract); $('matchHeroName').textContent = state.hero.name; $('matchHeroMeta').innerHTML = `<span class="pill role-${roleClass(state.hero.role)}">${state.hero.role}</span><span class="pill">${state.contract.requirement || 'Contract target'}</span>`; $('performanceReport').open = ['stat', 'accolade', 'challenge'].includes(state.contract.kind); $('performanceReport').querySelector('summary').textContent = ['stat', 'accolade', 'challenge'].includes(state.contract.kind) ? 'Enter the match stats or accolades needed for this contract' : 'Match stats and accolades (optional)'; renderPerformanceProgress(); }
function renderPerformanceProgress() {
    const node = $('performanceStatus'), c = state?.contract;
    if (!c || !['stat', 'accolade', 'challenge'].includes(c.kind)) {
        node.classList.add('hide');
        return;
    }
    const performance = readPerformance();
    const requirements = c.kind === 'challenge' ? c.requirements : (c.kind === 'stat' ? [{ type: 'stat', metric: c.metric, op: 'min', target: c.threshold, label: c.requirement || `${c.threshold}+ ${c.metric}` }] : [{ type: 'accolade', key: c.accolade, label: c.requirement || c.accolade }, ...(c.requiresWin ? [{ type: 'win', label: 'Win the match' }] : [])]);
    const checks = requirements.map(req => ({ label: req.label || req.metric || req.type, done: requirementMet(req, state.hero, false, performance), pending: req.type === 'win' }));
    const satisfied = checks.filter(item => item.done).length;
    const total = checks.length;
    const complete = c.requirementMode === 'any' ? checks.some(item => item.done) : satisfied === total;
    const progress = c.requirementMode === 'any' ? (complete ? 100 : 0) : (satisfied / Math.max(1, total) * 100);
    const lines = checks.map(item => `<span class="requirement-check ${item.done ? 'met' : ''}">${item.done ? '✓' : item.pending ? '◷' : '○'} ${escapeHTML(item.label)}${item.pending ? ', checked on result' : ''}</span>`).join('');
    node.classList.remove('hide');
    node.innerHTML = `<b>${complete ? 'Requirements met' : `Contract progress, ${satisfied}/${total}`}</b><div class="requirement-checks">${lines}</div><div class="performance-meter"><i style="width:${progress}%"></i></div>`;
}
let resultMessages = [];
function pushMessage(message) {
    resultMessages.push(message);
    const kind = completionToastKind(message);
    if (kind)
        toast(message, kind);
}
function finishOperationCampaign() {
    const run = state.run;
    if (!run)
        return;
    run.operationCampaignComplete = true;
    if (run.campaignRewardClaimed)
        return;
    run.campaignRewardClaimed = true;
    state.points += 35;
    state.credits += 25;
    run.xp += 35;
    run.credits += 25;
    if (!state.unlockedTitles.includes('Campaign Finisher')) {
        state.unlockedTitles.push('Campaign Finisher');
        markCollectionNew(`title-${slug('Campaign Finisher')}`);
    }
    markCollectionNew('campaign-medal');
    pushMessage('Campaign reward: +35 XP, +25 credits and the Campaign Finisher callsign.');
}
function processOperation(hero, won, success, performance = {}, bountyCompleted = false, contract = null) {
    const op = state.operation, run = state.run;
    if (!op || op.done || run.operationCampaignComplete || (op.branchOptions && !op.branchChoice))
        return;
    const step = op.steps[op.progress];
    if (!step)
        return;
    let matched = false;
    if (step.kind === 'role-play')
        matched = hero.role === step.role;
    if (step.kind === 'role-win')
        matched = won && hero.role === step.role;
    if (step.kind === 'role-total-win') {
        op.roleWins = op.roleWins || {};
        if (won && hero.role === step.role)
            op.roleWins[step.role] = (op.roleWins[step.role] || 0) + 1;
        matched = (op.roleWins[step.role] || 0) >= step.target;
    }
    if (step.kind === 'any-win')
        matched = won;
    if (step.kind === 'contract')
        matched = success;
    if (step.kind === 'unique-win')
        matched = won && !op.uniqueHeroes.includes(hero.name);
    if (step.kind === 'unique-play')
        matched = !op.uniqueHeroes.includes(hero.name);
    if (step.kind === 'unique-play-total') {
        if (!op.uniqueHeroes.includes(hero.name))
            op.uniqueHeroes.push(hero.name);
        matched = op.uniqueHeroes.length >= step.target;
    }
    if (step.kind === 'match-play')
        matched = true;
    if (step.kind === 'accolade')
        matched = !!performance[step.accolade];
    if (step.kind === 'stat')
        matched = Number(performance[step.metric] || 0) >= step.threshold;
    if (step.kind === 'stat-max')
        matched = Number(performance[step.metric] || 0) <= step.threshold;
    if (step.kind === 'clean-match-streak') {
        op.cleanStreak = (Number(performance.deaths || 0) <= step.deathLimit) ? (op.cleanStreak || 0) + 1 : 0;
        matched = op.cleanStreak >= step.target;
    }
    if (step.kind === 'bounty')
        matched = bountyCompleted;
    if (step.kind === 'bounty-total') {
        op.totals = op.totals || {};
        if (bountyCompleted)
            op.totals.bounties = (op.totals.bounties || 0) + 1;
        matched = (op.totals.bounties || 0) >= step.target;
    }
    if (step.kind === 'contract-total') {
        op.totals = op.totals || {};
        if (success)
            op.totals.contracts = (op.totals.contracts || 0) + 1;
        matched = (op.totals.contracts || 0) >= step.target;
    }
    if (step.kind === 'win-accolade-total') {
        op.accolades = op.accolades || {};
        if (won && performance[step.accolade])
            op.accolades[step.accolade] = (op.accolades[step.accolade] || 0) + 1;
        matched = (op.accolades[step.accolade] || 0) >= step.target;
    }
    if (step.kind === 'unique-play-total') {
        if (!op.uniqueHeroes.includes(hero.name))
            op.uniqueHeroes.push(hero.name);
        matched = op.uniqueHeroes.length >= step.target;
    }
    if (step.kind === 'win-streak') {
        op.winStreak = won ? (op.winStreak || 0) + 1 : 0;
        matched = op.winStreak >= step.target;
    }
    if (step.kind === 'comeback-win') {
        matched = won && !!op.lastMatchWasLoss;
        op.lastMatchWasLoss = !won;
    }
    if (step.kind === 'stat-total') {
        op.totals = op.totals || {};
        op.totals[step.metric] = (op.totals[step.metric] || 0) + Number(performance[step.metric] || 0);
        matched = op.totals[step.metric] >= step.target;
    }
    if (step.kind === 'accolade-total') {
        op.accolades = op.accolades || {};
        op.accolades[step.accolade] = (op.accolades[step.accolade] || 0) + (performance[step.accolade] ? 1 : 0);
        matched = op.accolades[step.accolade] >= step.target;
    }
    if (step.kind === 'stat-combo')
        matched = step.requirements.every(item => Number(performance[item.metric] || 0) >= item.threshold);
    if (step.kind === 'contract-difficulty') {
        const accepted = Array.isArray(step.difficulty) ? step.difficulty : [step.difficulty];
        op.contractCounts = op.contractCounts || {};
        if (success && contract && contractDifficultyAccepted(contract.difficulty, accepted))
            op.contractCounts[op.progress] = (op.contractCounts[op.progress] || 0) + 1;
        matched = (op.contractCounts[op.progress] || 0) >= step.target;
    }
    if (step.kind === 'assigned-hero-win') {
        if (won && hero.name === op.targetHero)
            op.assignedHeroWins = (op.assignedHeroWins || 0) + 1;
        matched = (op.assignedHeroWins || 0) >= step.target;
    }
    if (step.kind === 'win-accolade')
        matched = won && !!performance[step.accolade];
    if (!matched)
        return;
    if ((step.kind === 'unique-win' || step.kind === 'unique-play') && !op.uniqueHeroes.includes(hero.name))
        op.uniqueHeroes.push(hero.name);
    step.done = true;
    op.progress++;
    pushMessage(`Operation step completed: ${step.label}`);
    if (op.progress >= op.steps.length) {
        op.done = true;
        op.claimed = true;
        state.operationsCompleted++;
        const operationXp = state.nextOperationBoost ? Math.ceil(op.xp * 1.5) : op.xp;
        const operationCredits = state.nextOperationBoost ? Math.ceil(op.credits * 1.5) : op.credits;
        if (state.nextOperationBoost) {
            state.nextOperationBoost = false;
            pushMessage('Operation stipend applied.');
        }
        state.points += operationXp;
        state.credits += operationCredits;
        run.xp += operationXp;
        run.credits += operationCredits;
        run.operationsCompleted++;
        run.operationHistory.push({ id: op.id, title: op.title, category: op.category, xp: operationXp, credits: operationCredits, completedAt: Date.now() });
        pushMessage(`Operation complete: +${operationXp} XP, +${operationCredits} credits`);
        if (run.operationsCompleted < run.operationsTotal) {
            const next = run.operationQueue.shift();
            if (next) {
                state.operation = next;
                pushMessage(`Next operation unlocked: ${next.title}`);
            }
            else {
                const excluded = new Set(run.operationHistory.map(item => item.id));
                const available = OPERATIONS.filter(template => !excluded.has(template.id));
                if (available.length) {
                    state.operation = operationFromTemplate(pick(available));
                    pushMessage(`Next operation unlocked: ${state.operation.title}`);
                }
                else
                    finishOperationCampaign();
            }
        }
        else {
            finishOperationCampaign();
            pushMessage(`All ${run.operationsTotal} operations complete. The campaign finale is now unlocked.`);
        }
    }
}
function processBounties(hero, won) {
    if (!won)
        return false;
    const bounty = state.bounties.items.find(item => item.hero === hero.name && !item.done);
    if (!bounty)
        return false;
    bounty.done = true;
    state.bountiesCompleted++;
    state.run.bountiesCompleted++;
    state.run.bountyHeroes.push(hero.name);
    const payout = state.nextBountyBoost ? { xp: 6, credits: 10 } : { xp: 3, credits: 5 };
    if (currentRunModifier().id === 'bounty-heat') {
        payout.xp *= 2;
        payout.credits *= 2;
    }
    state.nextBountyBoost = false;
    state.points += payout.xp;
    state.credits += payout.credits;
    state.run.xp += payout.xp;
    state.run.credits += payout.credits;
    pushMessage(`Wanted target cleared: +${payout.xp} XP, +${payout.credits} credits`);
    if (state.bounties.items.every(item => item.done)) {
        state.bounties = makeBounties(state.run.bountyHeroes);
        pushMessage('All bounties cleared. New targets are on the board.');
    }
    return true;
}
const RUN_MILESTONES = [
    { id: 'three-matches', name: 'Getting settled', description: 'Play 3 matches in this run.', metric: 'matches', target: 3, xp: 4, credits: 3 },
    { id: 'three-contracts', name: 'Steady work', description: 'Complete 3 contracts in this run.', metric: 'contractsCompleted', target: 3, xp: 6, credits: 5 },
    { id: 'five-wins', name: 'Finding a rhythm', description: 'Win 5 matches in this run.', metric: 'wins', target: 5, xp: 8, credits: 6 },
    { id: 'three-operations', name: 'Field experience', description: 'Clear 3 operations in this run.', metric: 'operationsCompleted', target: 3, xp: 10, credits: 8 },
    { id: 'ten-matches', name: 'Long shift', description: 'Play 10 matches in this run.', metric: 'matches', target: 10, xp: 12, credits: 8 },
    { id: 'five-contracts', name: 'Full ledger', description: 'Complete 5 contracts in this run.', metric: 'contractsCompleted', target: 5, xp: 12, credits: 10 }
];
function directiveProgress(run = state.run) {
    if (!run?.directive)
        return { current: 0, target: 1, percent: 0 };
    const d = run.directive;
    let current = 0;
    if (d.metric === 'uniqueHeroes')
        current = (run.uniqueHeroes || []).length;
    else if (d.metric === 'rolesPlayed')
        current = (run.rolesPlayed || []).length;
    else
        current = Number(run[d.metric]) || 0;
    return { current: Math.min(current, d.target), raw: current, target: d.target, percent: Math.max(0, Math.min(100, current / d.target * 100)) };
}
function renderRunDirective() {
    const run = state.run, d = run?.directive;
    if (!d)
        return;
    const progress = directiveProgress(run), claimed = !!d.completed;
    const markup = `<div class="run-directive ${claimed ? 'claimed' : ''}"><div class="run-directive-top"><b>${escapeHTML(d.title)}</b><span>${claimed ? 'Completed' : `${progress.current}/${progress.target}`}</span></div><p>${escapeHTML(d.description)}</p><div class="progress"><div class="progress-fill" style="width:${claimed ? 100 : progress.percent}%"></div></div><div class="run-directive-foot"><span>${claimed ? 'Reward collected' : `Reward: +${d.xp} XP / +${d.credits} CR`}</span><span>${claimed ? '✓' : `${Math.round(progress.percent)}%`}</span></div></div>`;
    if ($('runDirective'))
        $('runDirective').innerHTML = markup;
    if ($('dashboardDirective'))
        $('dashboardDirective').innerHTML = markup;
}
function checkRunDirective() {
    const run = state.run, d = run?.directive;
    if (!d || d.completed)
        return;
    const progress = directiveProgress(run);
    if (progress.raw < d.target)
        return;
    d.completed = true;
    d.completedAt = Date.now();
    state.points += d.xp;
    state.credits += d.credits;
    run.xp += d.xp;
    run.credits += d.credits;
    pushMessage(`Run directive completed: ${d.title} (+${d.xp} XP, +${d.credits} credits)`);
}
function processContractMastery(category) {
    const count = state.results.filter(result => result.success && result.category === category).length;
    const categoryId = MASTERY_CATEGORIES.find(item => item.category === category)?.id;
    if (!categoryId)
        return;
    for (const tier of MASTERY_TIERS) {
        const rewardId = `${categoryId}-${tier.target}`;
        if (count < tier.target || state.masteryRewardsClaimed.includes(rewardId))
            continue;
        state.masteryRewardsClaimed.push(rewardId);
        state.points += tier.xp;
        state.credits += tier.credits;
        if (state.run) {
            state.run.xp += tier.xp;
            state.run.credits += tier.credits;
        }
        pushMessage(`${category} mastery: ${tier.name} (+${tier.xp} XP, +${tier.credits} credits)`);
    }
}
function contractMasteryCount(category) { return state.results.filter(result => result.success && result.category === category).length; }
function renderContractMastery() {
    if (!$('contractMastery'))
        return;
    $('contractMastery').innerHTML = MASTERY_CATEGORIES.map(item => {
        const count = contractMasteryCount(item.category), next = MASTERY_TIERS.find(tier => count < tier.target), tier = MASTERY_TIERS.filter(level => count >= level.target).slice(-1)[0];
        const progress = next ? Math.min(100, count / next.target * 100) : 100;
        return `<div class="mastery-row"><div class="mastery-heading"><b>${escapeHTML(item.name)}</b><span>${tier ? escapeHTML(tier.name) : 'Unranked'}</span></div><div class="mastery-count">${count} successful ${count === 1 ? 'contract' : 'contracts'}${next ? `, ${next.target - count} to ${next.name}` : ', MAX'}</div><div class="progress"><div class="progress-fill" style="width:${progress}%"></div></div><div class="mastery-rewards">${MASTERY_TIERS.map(level => `<span class="${count >= level.target ? 'earned' : ''}">${level.target}, +${level.xp} XP / ${level.credits} CR</span>`).join('')}</div></div>`;
    }).join('');
}
function checkRunMilestones() {
    const run = state.run;
    if (!run)
        return;
    if (!Array.isArray(run.milestonesClaimed))
        run.milestonesClaimed = [];
    for (const milestone of RUN_MILESTONES) {
        if (run.milestonesClaimed.includes(milestone.id))
            continue;
        if ((Number(run[milestone.metric]) || 0) < milestone.target)
            continue;
        run.milestonesClaimed.push(milestone.id);
        state.points += milestone.xp;
        state.credits += milestone.credits;
        run.xp += milestone.xp;
        run.credits += milestone.credits;
        pushMessage(`Run milestone: ${milestone.name} (+${milestone.xp} XP, +${milestone.credits} credits)`);
    }
}
function processAchievements(silent = false) {
    const unlocked = [];
    for (const achievement of ACHIEVEMENTS) {
        if (state.achievements.includes(achievement.id))
            continue;
        if (achievement.test(state)) {
            state.achievements.push(achievement.id);
            state.credits += achievement.reward;
            if (!silent)
                markCollectionNew(`achievement-${achievement.id}`);
            if (achievement.title && !state.unlockedTitles.includes(achievement.title)) {
                state.unlockedTitles.push(achievement.title);
                if (!silent)
                    markCollectionNew(`title-${slug(achievement.title)}`);
            }
            unlocked.push(achievement);
        }
    }
    if (!silent)
        for (const item of unlocked)
            pushMessage(`Achievement unlocked: ${item.name} (+${item.reward} credits)`);
}
function processRankMilestones(silent = false) {
    for (const milestone of RANK_REWARDS) {
        if (state.points < milestone.min || state.rankRewardsClaimed.includes(milestone.id))
            continue;
        state.rankRewardsClaimed.push(milestone.id);
        state.credits += milestone.credits;
        if (!silent)
            markCollectionNew(`commendation-${milestone.id}`);
        if (milestone.title && !state.unlockedTitles.includes(milestone.title)) {
            state.unlockedTitles.push(milestone.title);
            if (!silent)
                markCollectionNew(`title-${slug(milestone.title)}`);
        }
        if (!silent && typeof pushMessage === 'function')
            pushMessage(`Rank reward unlocked: ${milestone.rank} (+${milestone.credits} credits, ${milestone.title} callsign)`);
    }
}
function gradeMatch(won, success, performance = {}) {
    let score = (success ? 35 : 0) + (won ? 25 : 0) + (performance.potg ? 10 : 0) + (performance.mvp ? 10 : 0) + (performance.teamKill ? 5 : 0);
    score += Math.min(10, Math.floor((Number(performance.eliminations) || 0) / 5));
    score += Math.min(5, Math.floor((Number(performance.finalBlows) || 0) / 5));
    score += Math.min(5, (Number(performance.environmentalKills) || 0));
    score += Math.min(5, (Number(performance.multikills) || 0) * 2);
    const grade = score >= 85 ? 'S' : score >= 72 ? 'A' : score >= 58 ? 'B' : score >= 40 ? 'C' : 'D';
    score = Math.min(100, score);
    return { grade, score };
}
function afterActionMarkup(result, messages) {
    const lines = messages.length ? messages.map(message => `<div class="after-action-note">${escapeHTML(message)}</div>`).join('') : '<div class="after-action-note">No additional rewards were triggered this match.</div>';
    const op = state.operation, run = state.run;
    return `<div class="after-action-grade grade-${result.grade.toLowerCase()}"><div><small>Match grade</small><strong>${result.grade}</strong></div><span>${result.score} / 100</span></div><div class="after-action-grid"><div><b>${result.won ? 'Victory' : 'Defeat'}</b><span>Match result</span></div><div><b>${result.success ? 'Completed' : 'Missed'}</b><span>Contract result</span></div><div><b>+${result.points} XP</b><span>Match payout</span></div><div><b>${result.credits >= 0 ? '+' : ''}${result.credits} CR</b><span>Net credits</span></div></div><div class="after-action-next"><b>${run.operationCampaignComplete ? 'Campaign complete' : escapeHTML(op?.title || 'Operations')}</b><span>${run.operationCampaignComplete ? 'All operations cleared.' : escapeHTML(op?.steps[op.progress]?.label || 'Next assignment ready.')}</span></div><div class="after-action-feed"><div class="kicker">Field notes</div>${lines}</div>`;
}
function showAfterAction(result, messages) {
    openModal('After-action report', `${result.hero}, ${result.role}, ${result.won ? 'Victory' : 'Defeat'}`, 'Back to contracts', null, afterActionMarkup(result, messages));
}
function completeContract(won) {
    if (state.phase !== 'match' || !state.contract || !state.hero)
        return;
    const c = state.contract, h = state.hero;
    resultMessages = [];
    const performance = readPerformance();
    const success = contractSuccess(c, h, won, performance);
    const runDifficulty = runDifficultyConfig(state.run);
    state.matches++;
    state.wins += won ? 1 : 0;
    state.losses += won ? 0 : 1;
    state.run.matches++;
    state.run.wins += won ? 1 : 0;
    state.run.losses += won ? 0 : 1;
    if (contractIsAtLeast(c.difficulty, 'hard') && success && (state.run.hardContractsOwed || 0) > 0) {
        state.run.hardContractsOwed = Math.max(0, state.run.hardContractsOwed - 1);
        pushMessage(`Hard-or-higher contract order completed. ${state.run.hardContractsOwed} remaining.`);
    }
    if (won) {
        state.run.lossStreak = 0;
    }
    else {
        state.run.lossStreak = (state.run.lossStreak || 0) + 1;
        if (runDifficulty.hardOrdersOnLoss) {
            const consecutiveExtra = runDifficulty.extraHardOrderOnStreak && state.run.lossStreak >= 2 ? 1 : 0;
            const added = Math.min(3, runDifficulty.hardOrdersOnLoss + consecutiveExtra);
            const before = state.run.hardContractsOwed || 0;
            state.run.hardContractsOwed = runDifficulty.stackHardOrders ? Math.min(3, before + added) : Math.max(before, added);
            pushMessage(`Defeat recorded: ${state.run.hardContractsOwed} Hard-or-higher ${state.run.hardContractsOwed === 1 ? 'contract' : 'contracts'} must be completed next.`);
        }
    }
    state.winStreak = won ? state.winStreak + 1 : 0;
    state.bestStreak = Math.max(state.bestStreak, state.winStreak);
    state.run.bestStreak = Math.max(state.run.bestStreak, state.winStreak);
    let xp = success ? c.points : 0;
    let credits = success ? 3 + Math.floor(c.points / 2) : 1;
    if (success) {
        state.run.contractStreak = (state.run.contractStreak || 0) + 1;
        state.run.bestContractStreak = Math.max(state.run.bestContractStreak || 0, state.run.contractStreak);
        state.bestContractStreak = Math.max(state.bestContractStreak || 0, state.run.contractStreak);
        const streakBonusXp = Math.min(20, Math.max(0, (state.run.contractStreak - 1) * 2));
        const streakBonusCredits = Math.min(10, Math.max(0, state.run.contractStreak - 1));
        if (streakBonusXp || streakBonusCredits) {
            xp += streakBonusXp;
            credits += streakBonusCredits;
            pushMessage(`${state.run.contractStreak}-contract streak bonus: +${streakBonusXp} XP and +${streakBonusCredits} credits`);
        }
    }
    else {
        if (state.run.contractStreak)
            pushMessage('Contract streak ended.');
        state.run.contractStreak = 0;
    }
    const modifier = MODIFIERS.find(item => item.id === c.modifier?.id) || MODIFIERS[4];
    const extra = modifier.apply(c, h, won, success) || {};
    xp += extra.xp || 0;
    credits += extra.credits || 0;
    if (success && state.nextBoost) {
        xp = Math.ceil(xp * 1.5);
        state.nextBoost = false;
        pushMessage('Payout booster applied.');
    }
    if (!success && state.insurance) {
        xp += 3;
        credits += 2;
        if (modifier.id === 'high-stakes')
            credits += 2;
        pushMessage('Insurance paid out on the missed contract.');
    }
    if (!success && modifier.id === 'high-stakes')
        pushMessage('High-stakes fee deducted.');
    const runMod = currentRunModifier();
    if (runMod.id === 'double-contract') {
        if (success) {
            xp *= 2;
            credits *= 2;
            pushMessage('Double contract modifier applied.');
        }
        else {
            credits -= 2;
            pushMessage('Double contract penalty: -2 credits.');
        }
    }
    if (runMod.id === 'role-focus' && won && h.role === runMod.role) {
        xp += 4;
        credits += 2;
        pushMessage(`${runMod.role} focus bonus: +4 XP / +2 credits.`);
    }
    if (won && state.winStreak === 3) {
        xp += 2;
        pushMessage('Three-win streak bonus: +2 XP');
    }
    const failureFee = !success && runDifficulty.failedContractFee ? runDifficulty.failedContractFee : 0;
    if (failureFee)
        pushMessage(`${runDifficulty.name} penalty: -${failureFee} credits for a missed contract.`);
    const netCredits = Math.max(0, credits) - failureFee;
    state.points += xp;
    state.credits += netCredits;
    state.run.xp += xp;
    state.run.credits += netCredits;
    if (success) {
        state.contractsCompleted++;
        state.run.contractsCompleted++;
        state.tokenProgress++;
        pushMessage(`Contract completed: ${c.title} (+${xp} XP)`);
        if (state.tokenProgress >= 3) {
            state.tokens++;
            state.tokenProgress -= 3;
            pushMessage('Three completed contracts: +1 refresh token');
        }
    }
    else {
        state.contractsFailed++;
        state.run.contractsFailed++;
    }
    const matchGrade = gradeMatch(won, success, performance);
    const result = { hero: h.name, role: h.role, won, contract: c.title, difficulty: c.difficulty, runDifficulty: runDifficulty.id, category: c.category, success, points: xp, credits: netCredits, creditsPenalty: failureFee, modifier: modifier.name, performance, grade: matchGrade.grade, score: matchGrade.score, runNumber: state.run.number, at: Date.now() };
    state.run.uniqueHeroes = Array.isArray(state.run.uniqueHeroes) ? state.run.uniqueHeroes : [];
    if (!state.run.uniqueHeroes.includes(h.name))
        state.run.uniqueHeroes.push(h.name);
    state.run.rolesPlayed = Array.isArray(state.run.rolesPlayed) ? state.run.rolesPlayed : [];
    if (!state.run.rolesPlayed.includes(h.role))
        state.run.rolesPlayed.push(h.role);
    if (performance.potg || performance.mvp)
        state.run.spotlightCount = (state.run.spotlightCount || 0) + 1;
    state.results.push(result);
    state.logs.unshift(result);
    state.logs = state.logs.slice(0, 10);
    if (success)
        processContractMastery(c.category);
    state.insurance = false;
    const bountyCompleted = processBounties(h, won);
    processOperation(h, won, success, performance, bountyCompleted, c);
    processFieldQuests();
    processQuestlines();
    processHeroMasteryChallenges();
    grantHeroMasteryRewards();
    checkRunMilestones();
    checkRunDirective();
    processAchievements();
    processRankMilestones();
    syncCosmetics();
    state.contract = null;
    state.hero = null;
    state.phase = 'board';
    clearPerformance();
    buildBoard();
    save();
    renderAll();
    showView('dispatch');
    showAfterAction(result, [success ? `Contract completed: +${xp} XP and ${netCredits} net credits.` : `Contract missed. ${won ? 'The match was won, but it did not meet the objective.' : 'Defeat recorded.'}`, ...resultMessages]);
    if (success)
        playSound('reward');
    else
        playSound('error');
}
function refreshBoard(useToken) { if (state.phase !== 'board')
    return; if (useToken) {
    if (state.tokens < 1)
        return;
    state.tokens--;
}
else {
    if (state.credits < 7)
        return;
    state.credits -= 7;
} buildBoard(); save(); renderAll(); toast(useToken ? 'Board refreshed. Token used.' : 'Board refreshed for 7 credits.'); }
function replaceOffer(index) { if (state.phase !== 'board' || state.credits < 4)
    return; const old = state.board[index]; if (!old)
    return; state.credits -= 4; const keep = state.board.filter((_, i) => i !== index); buildBoard(keep); save(); renderAll(); toast(`${old.difficulty} offer replaced.`); }
function bountyReroll() {
    if (state.credits < 8)
        return;
    state.credits -= 8;
    const completed = state.bounties.items.filter(item => item.done);
    const excluded = [...(state.run.bountyHeroes || []), ...completed.map(item => item.hero)];
    const fresh = makeBounties(excluded).items;
    const needed = state.bounties.items.length - completed.length;
    state.bounties.items = [...completed, ...fresh.slice(0, needed)];
    save();
    renderAll();
    toast('Unclaimed bounties replaced.');
}
function buy(item) {
    if (item === 'refresh') {
        if (state.credits < 7 || state.phase !== 'board')
            return;
        refreshBoard(false);
        return;
    }
    if (item === 'boost') {
        if (state.credits < 12 || state.nextBoost)
            return;
        state.credits -= 12;
        state.nextBoost = true;
        toast('Payout booster ready for your next contract.');
    }
    if (item === 'insurance') {
        if (state.credits < 10 || state.insurance)
            return;
        state.credits -= 10;
        state.insurance = true;
        toast('Insurance attached to your next contract.');
    }
    if (item === 'bounties') {
        if (state.credits < 8)
            return;
        bountyReroll();
        return;
    }
    if (item === 'token') {
        if (state.credits < 10)
            return;
        state.credits -= 10;
        state.tokens++;
        toast('One refresh token added.');
    }
    if (item === 'bountyBoost') {
        if (state.credits < 9 || state.nextBountyBoost)
            return;
        state.credits -= 9;
        state.nextBountyBoost = true;
        toast('Bounty bonus ready. Your next wanted target pays double.');
    }
    if (item === 'operationBoost') {
        if (state.credits < 14 || state.nextOperationBoost)
            return;
        state.credits -= 14;
        state.nextOperationBoost = true;
        toast('Operation stipend ready. Your next operation pays 50% more.');
    }
    save();
    renderAll();
}
const SHOP = [
    { id: 'refresh', type: 'Dispatch', name: 'Board refresh', description: 'Replace all current offers. Only available between matches.', cost: 7, button: 'Refresh board' },
    { id: 'boost', type: 'Contract support', name: 'Payout booster', description: 'Your next contract payout pays 50% more XP if you complete it.', cost: 12, button: 'Buy booster' },
    { id: 'insurance', type: 'Contract support', name: 'Contract insurance', description: 'If you miss your next contract, collect 3 XP and 2 credits anyway.', cost: 10, button: 'Buy insurance' },
    { id: 'bounties', type: 'Intel', name: 'New wanted list', description: 'Replace unfinished bounties in this run. Completed targets stay cleared.', cost: 8, button: 'Refresh list' },
    { id: 'token', type: 'Dispatch', name: 'Refresh token', description: 'Add one free board refresh token. Tokens can be saved.', cost: 10, button: 'Buy token' },
    { id: 'bountyBoost', type: 'Intel', name: 'Bounty bonus', description: 'Your next cleared bounty pays double XP and credits. It remains active until a bounty is collected.', cost: 9, button: 'Buy bonus' },
    { id: 'operationBoost', type: 'Operations', name: 'Operation stipend', description: 'Increase the next completed operation reward by 50%.', cost: 14, button: 'Buy stipend' }
];
function renderShop() {
    $('shopBalance').textContent = state.credits;
    $('shopGrid').innerHTML = SHOP.map(item => { const owned = (item.id === 'boost' && state.nextBoost) || (item.id === 'insurance' && state.insurance) || (item.id === 'bountyBoost' && state.nextBountyBoost) || (item.id === 'operationBoost' && state.nextOperationBoost); const disabled = state.credits < item.cost || owned || (item.id === 'refresh' && state.phase !== 'board') || (item.id === 'bounties' && state.bounties.items.every(b => b.done)); return `<article class="shop-item"><div class="item-type">${item.type}</div><h3>${item.name}</h3><p>${item.description}${owned ? ' Already active.' : ''}</p><div class="buy-row"><span class="price">${item.cost} CR</span><button class="btn btn-small" type="button" data-buy="${item.id}" ${disabled ? 'disabled' : ''}>${owned ? 'Active' : item.button}</button></div></article>`; }).join('');
    renderCosmeticShop();
}
function previewPortraitMarkup(heroOverride = null, allowCustom = true) {
    const profile = state?.profile || {};
    const hero = heroOverride && HERO_PORTRAITS[heroOverride] ? heroOverride : (profile.avatarHero && HERO_PORTRAITS[profile.avatarHero] ? profile.avatarHero : 'Ana');
    const custom = allowCustom && !heroOverride ? profile.avatarData : '';
    const src = custom || HERO_PORTRAITS[hero] || '';
    const alt = custom ? 'Your custom portrait' : `${hero} portrait`;
    const initials = String(hero || 'OW').split(/\s+/).map(part => part[0]).join('').slice(0, 3).toUpperCase();
    return `<span class="co-preview-fallback">${escapeHTML(initials)}</span>${src ? `<img src="${escapeHTML(src)}" alt="${escapeHTML(alt)}" loading="lazy" onerror="this.remove()">` : ''}`;
}
function cosmeticPreview(item) {
    const value = String(item.value ?? ''), v = escapeHTML(value), portrait = previewPortraitMarkup(), profile = state?.profile || {};
    const frame = escapeHTML(item.type === 'Frame' ? value : (profile.frame || 'field'));
    const backdrop = escapeHTML(item.type === 'Background' ? value : (profile.backdrop || 'grid'));
    const avatarStyle = escapeHTML(item.type === 'Portrait' ? value : (profile.avatarStyle || 'standard'));
    const avatar = `<div class="profile-avatar co-preview-avatar" data-frame="${frame}" data-backdrop="${backdrop}" data-avatar-style="${avatarStyle}">${portrait}</div>`;
    if (item.type === 'Theme')
        return `<div class="cosmetic-shop-preview co-preview co-preview-theme"><div class="co-theme-mini" data-theme="${v}"><div class="co-theme-top"><b>OW, Contract Office</b><span>Field network</span></div><div class="co-theme-body"><aside><i></i><i></i><i></i><i></i></aside><section><b>Profile</b><div class="co-theme-hero"></div><div class="co-theme-tiles"><i></i><i></i><i></i></div><div class="co-theme-line"></div></section></div></div><span class="co-preview-note">Full website theme</span></div>`;
    if (item.type === 'Aura')
        return `<div class="cosmetic-shop-preview co-preview co-preview-aura"><div class="co-aura-card" data-aura="${v}"><div class="co-aura-top"></div><div class="co-aura-id"><div class="co-aura-avatar">OW</div><div><b>Operator</b><small>Field agent 024</small></div></div><div class="co-aura-stats"><i></i><i></i><i></i></div></div><span class="co-preview-note">Profile aura</span></div>`;
    if (item.type === 'Insignia')
        return `<div class="cosmetic-shop-preview co-preview co-preview-insignia"><span class="profile-badge co-preview-insignia-mark" data-insignia="${escapeHTML(item.id)}">${v}</span><span class="co-preview-note">Profile insignia</span></div>`;
    if (item.type === 'Accent')
        return `<div class="cosmetic-shop-preview co-preview co-preview-accent" style="--preview-accent:${({ amber: '#d39a61', teal: '#79b8ae', rust: '#c47d66', gold: '#c6a84c', olive: '#a4a66a', steel: '#9aa9ae', ivory: '#c9bda3', cobalt: '#6e9fce', crimson: '#bd6870', violet: '#9b87c7', cyan: '#67aeb8', rose: '#bd8294' })[value] || '#d39a61'}"><div class="co-accent-window"><div class="co-accent-top"><i></i><i></i><i></i></div><div class="co-accent-line"></div><div class="co-accent-bottom"><span>Active</span><b>Selected</b></div></div><span class="co-preview-note">Interface accent</span></div>`;
    if (item.type === 'Frame')
        return `<div class="cosmetic-shop-preview co-preview co-preview-avatar">${avatar}<span class="co-preview-note">${v.charAt(0).toUpperCase() + v.slice(1)} frame</span></div>`;
    if (item.type === 'Background')
        return `<div class="cosmetic-shop-preview co-preview co-preview-background"><div class="co-background-art" data-backdrop="${v}"><div class="co-bg-orb"></div><div class="co-bg-ridge co-bg-ridge-back"></div><div class="co-bg-ridge co-bg-ridge-front"></div><div class="co-bg-fleck co-bg-fleck-one"></div><div class="co-bg-fleck co-bg-fleck-two"></div><div class="co-bg-caption"><b>${escapeHTML(item.name || 'Profile backdrop')}</b><span>Scene preview</span></div></div></div>`;
    if (item.type === 'Portrait')
        return `<div class="cosmetic-shop-preview co-preview co-preview-avatar co-preview-portrait">${avatar}<span class="co-preview-note">${v.charAt(0).toUpperCase() + v.slice(1)} finish</span></div>`;
    if (item.type === 'Banner')
        return `<div class="cosmetic-shop-preview co-preview co-preview-banner"><div class="profile-banner co-preview-banner-art" data-banner="${v}"><span>Profile</span><b>${escapeHTML(profile.displayName || 'Operator')}</b></div><span class="co-preview-note">Profile banner</span></div>`;
    if (item.type === 'Typography') {
        const fonts = { system: 'font-family:system-ui,Segoe UI,sans-serif', condensed: 'font-family:Arial Narrow,Segoe UI,sans-serif;letter-spacing:-.015em', mono: 'font-family:Consolas,monospace', editorial: 'font-family:Georgia,serif', industrial: 'font-family:Arial Narrow,Segoe UI,sans-serif;font-stretch:condensed;letter-spacing:-.025em', pixel: 'font-family:Consolas,monospace;letter-spacing:-.025em', artdeco: 'font-family:Georgia,serif;letter-spacing:.12em;text-transform:uppercase', futurist: 'font-family:Arial,sans-serif;letter-spacing:.17em;text-transform:uppercase', fieldmanual: 'font-family:Consolas,monospace;letter-spacing:.035em;text-transform:uppercase' };
        return `<div class="cosmetic-shop-preview co-preview co-preview-type"><div class="co-type-sample" style="${fonts[value] || fonts.system}"><strong>Operator</strong><span>Field report, 024</span><small>Ready for deployment</small></div><span class="co-preview-note">Type specimen</span></div>`;
    }
    if (item.type === 'Layout')
        return `<div class="cosmetic-shop-preview co-preview co-preview-layout"><div class="co-layout-sample" data-layout="${v}"><div class="co-layout-profile"><div class="co-layout-banner"></div><div class="co-layout-identity"><div class="co-layout-avatar">${portrait}</div><div class="co-layout-copy"><b>Operator</b><span>Field agent</span><i></i></div></div></div><div class="co-layout-showcase"><div class="co-layout-stats"><i></i><i></i><i></i><i></i></div><div class="co-layout-feature"></div></div></div><span class="co-preview-note">${v.charAt(0).toUpperCase() + v.slice(1)} profile layout</span></div>`;
    return `<div class="cosmetic-shop-preview co-preview co-preview-generic"><span>${escapeHTML(item.name || 'Item')}</span></div>`;
}
function collectionItemPreview(item) {
    if (item.cosmetic)
        return cosmeticPreview(item);
    if (item.type === 'Callsign')
        return `<div class="collectible-preview-art collectible-preview-callsign"><span>Callsign</span><b>${escapeHTML(item.value || item.name)}</b><i></i></div>`;
    if (item.type === 'Achievement')
        return `<div class="collectible-preview-art collectible-preview-achievement"><div class="collectible-medal"><span>✦</span></div><b>Career award</b><small>${escapeHTML(item.category || 'Achievement')}</small></div>`;
    if (item.type === 'Special') {
        if (item.hero)
            return `<div class="collectible-preview-art collectible-preview-mastery"><div class="collectible-mastery-portrait">${previewPortraitMarkup(item.hero, false)}</div><div><b>${escapeHTML(item.hero)}</b><small>${escapeHTML(item.name.split(', ').pop().trim())}</small></div></div>`;
        const isCampaign = /campaign|finisher/i.test(item.name || '');
        return `<div class="collectible-preview-art collectible-preview-special ${isCampaign ? 'campaign' : ''}"><div class="collectible-medal"><span>${isCampaign ? '✹' : '✦'}</span></div><b>${isCampaign ? 'Campaign medal' : 'Commendation'}</b><small>Career distinction</small></div>`;
    }
    return `<div class="collectible-preview-art collectible-preview-generic"><span>✦</span></div>`;
}
let liveThemePreviewId = null;
function exitLiveThemePreview() {
    if (!liveThemePreviewId)
        return;
    liveThemePreviewId = null;
    document.getElementById('coLiveThemePreviewBar')?.remove();
    document.body.classList.remove('co-theme-preview-active');
    document.documentElement.dataset.cosmeticTheme = state?.profile?.siteTheme || 'field';
}
function startLiveThemePreview(item) {
    exitLiveThemePreview();
    liveThemePreviewId = item.id;
    document.documentElement.dataset.cosmeticTheme = item.value;
    document.body.classList.add('co-theme-preview-active');
    const bar = document.createElement('div');
    bar.id = 'coLiveThemePreviewBar';
    bar.className = 'co-live-theme-preview-bar';
    bar.innerHTML = `<div class="co-live-theme-preview-copy"><span class="co-live-theme-preview-eyebrow">Live cosmetic preview</span><strong>${escapeHTML(item.name)}</strong><small>This theme is temporary. Nothing has been bought or equipped.</small></div><button type="button" class="btn btn-small co-live-theme-preview-exit" id="coExitLiveThemePreview">Exit preview</button>`;
    document.body.prepend(bar);
    bar.querySelector('#coExitLiveThemePreview').addEventListener('click', exitLiveThemePreview);
}
function previewCosmetic(id) {
    const item = COSMETIC_CATALOG.find(entry => entry.id === id);
    if (!item)
        return;
    if (item.type === 'Theme') {
        startLiveThemePreview(item);
        toast(`Live preview: ${item.name}. Nothing has been purchased or equipped.`);
        return;
    }
    const owned = (state.cosmeticsUnlocked || []).includes(id);
    const price = Number.isFinite(item.shopPrice) ? `${item.shopPrice.toLocaleString('en-GB')} CR` : 'Career reward';
    const content = `<div class="cosmetic-preview-modal">${cosmeticPreview(item)}</div><div class="cosmetic-preview-details"><div><span>TYPE</span><b>${escapeHTML(item.type)}</b></div><div><span>Price</span><b>${owned ? 'Owned' : price}</b></div></div><p class="cosmetic-preview-description">${escapeHTML(item.shopDescription || item.condition || 'A permanent profile cosmetic.')}</p><p class="cosmetic-preview-hint">This is an enlarged preview. Your equipped appearance and credits will not change.</p>`;
    openModal(item.name, 'Inspect the cosmetic before spending credits.', null, null, content);
}
function renderCosmeticShop() {
    const owned = new Set(state.cosmeticsUnlocked || []), filter = $('shopCosmeticFilter')?.value || 'all', query = ($('shopCosmeticSearch')?.value || '').trim().toLowerCase();
    const products = COSMETIC_CATALOG.filter(item => Number.isFinite(item.shopPrice));
    $('shopCosmeticCount').textContent = `${products.filter(item => owned.has(item.id)).length} of ${products.length} owned`;
    const visible = products.filter(item => (filter === 'all' || item.type === filter) && (!query || `${item.name} ${item.type} ${item.shopDescription || ''}`.toLowerCase().includes(query)));
    $('shopCosmeticGrid').innerHTML = visible.map(item => { const isOwned = owned.has(item.id); return `<article class="cosmetic-shop-item">${cosmeticPreview(item)}<div class="item-type">${escapeHTML(item.type)}</div><h4>${escapeHTML(item.name)}</h4><p>${escapeHTML(item.shopDescription || 'A permanent profile cosmetic.')}</p><div class="cosmetic-shop-actions"><button class="btn btn-small" type="button" data-preview-cosmetic="${escapeHTML(item.id)}">${item.type === 'Theme' ? 'Preview site' : 'Preview'}</button><div class="buy-row">${isOwned ? '<span class="cosmetic-owned">Owned</span>' : `<span class="price">${item.shopPrice.toLocaleString('en-GB')} CR</span>`}<button class="btn btn-small ${isOwned ? '' : 'btn-primary'}" type="button" data-buy-cosmetic="${escapeHTML(item.id)}" ${isOwned || state.credits < item.shopPrice ? 'disabled' : ''}>${isOwned ? 'Owned' : 'Buy'}</button></div></div></article>`; }).join('') || '<div class="empty">No cosmetics match your search.</div>';
}
function buyCosmetic(id) {
    const item = COSMETIC_CATALOG.find(entry => entry.id === id && Number.isFinite(entry.shopPrice));
    if (!item)
        return;
    if ((state.cosmeticsUnlocked || []).includes(id)) {
        toast('You already own this cosmetic.');
        return;
    }
    if (state.credits < item.shopPrice) {
        toast(`You need ${item.shopPrice - state.credits} more credits.`);
        return;
    }
    state.credits -= item.shopPrice;
    if (!Array.isArray(state.cosmeticsUnlocked))
        state.cosmeticsUnlocked = [];
    state.cosmeticsUnlocked.push(id);
    markCollectionNew(id);
    save();
    renderAll();
    pushMessage(`New cosmetic unlocked: ${item.name}.`);
}
function renderBounties() {
    $('bountyList').innerHTML = state.bounties.items.map(item => `<div class="bounty ${item.done ? 'done' : ''}"><div><span class="bounty-name">${escapeHTML(item.hero)}</span><span class="bounty-note">${item.done ? 'Collected' : 'Win a match with this hero'}</span></div><span class="bounty-reward">${item.done ? 'Done' : '+3 XP / 5 CR'}</span></div>`).join('');
}
function renderMiniOperation() { const op = state.operation, run = state.run, complete = !!run.operationCampaignComplete; $('operationMiniStatus').textContent = complete ? `${run.operationsTotal}/${run.operationsTotal}` : `${run.operationsCompleted}/${run.operationsTotal}`; $('miniOperation').innerHTML = complete ? `<div class="mini-operation"><strong>Campaign complete</strong><span>All ${run.operationsTotal} operations cleared this run.</span><div class="mini-track"><i style="width:100%"></i></div></div>` : `<div class="mini-operation"><strong>${escapeHTML(op?.title || 'Operations complete')}</strong><span>Operation ${run.operationsCompleted + 1} of ${run.operationsTotal}, ${escapeHTML(op?.steps[op.progress]?.label || 'Complete')}</span><div class="mini-track"><i style="width:${op ? op.progress / op.steps.length * 100 : 0}%"></i></div></div>`; }
function renderHistory() { const logs = state.logs.slice(0, 5); $('recentList').innerHTML = logs.length ? logs.map(item => `<div class="history-item"><div class="history-mark ${item.success ? 'good' : 'bad'}">${item.success ? '✓' : '×'}</div><div class="history-copy"><b>${escapeHTML(item.contract)}</b><span>${escapeHTML(item.hero)}, ${item.won ? 'Win' : 'Loss'}</span></div><div class="history-value">${item.success ? `+${item.points} XP` : 'Missed'}</div></div>`).join('') : '<div class="empty">No matches recorded yet.</div>'; }
function renderOperations() {
    const op = state.operation, run = state.run, complete = !!run.operationCampaignComplete;
    const total = run.operationsTotal || OPERATIONS_PER_RUN, cleared = run.operationsCompleted || 0;
    $('operationCampaignLabel').textContent = complete ? 'Campaign complete' : `Operation ${Math.min(total, cleared + 1)} of ${total}`;
    $('operationCampaignCount').textContent = `${cleared} / ${total} cleared`;
    $('operationCampaignFill').style.width = `${Math.min(100, cleared / total * 100)}%`;
    $('operationTitle').textContent = complete ? 'Run campaign complete' : (op?.title || 'No operation available');
    $('operationCategory').textContent = complete ? 'Campaign cleared' : `${op?.category || 'Field assignment'}, ${state.run?.modifier?.name || 'Standard issue'}`;
    $('operationDescription').textContent = complete ? `All ${total} operations are complete. Start another run whenever you're ready.` : (op?.description || 'The next assignment will be available shortly.');
    $('operationSteps').innerHTML = op ? (op.branchOptions && !op.branchChoice ? `<div class="branch-options">${op.branchOptions.map(option => `<article class="branch-option"><b>${escapeHTML(option.title)}</b><p>${escapeHTML(option.description)}</p><button type="button" class="btn btn-small" data-operation-branch="${escapeHTML(option.id)}">Choose route</button></article>`).join('')}</div>` : op.steps.map((step, index) => { let sub = step.done ? 'Recorded' : index === op.progress ? 'Current step' : 'Waiting'; if (!step.done && index === op.progress) {
        if (step.kind === 'win-streak')
            sub = `${op.winStreak || 0}/${step.target} consecutive wins`;
        if (step.kind === 'stat-total')
            sub = `${Math.min(step.target, op.totals?.[step.metric] || 0)}/${step.target}`;
        if (step.kind === 'accolade-total')
            sub = `${Math.min(step.target, op.accolades?.[step.accolade] || 0)}/${step.target}`;
        if (step.kind === 'assigned-hero-win')
            sub = `${Math.min(step.target, op.assignedHeroWins || 0)}/${step.target} wins`;
        if (step.kind === 'contract-difficulty')
            sub = `${Math.min(step.target, op.contractCounts?.[op.progress] || 0)}/${step.target}`;
        if (step.kind === 'clean-match-streak')
            sub = `${Math.min(step.target, op.cleanStreak || 0)}/${step.target} clean matches`;
        if (step.kind === 'role-total-win')
            sub = `${Math.min(step.target, op.roleWins?.[step.role] || 0)}/${step.target} wins`;
        if (step.kind === 'bounty-total')
            sub = `${Math.min(step.target, op.totals?.bounties || 0)}/${step.target}`;
        if (step.kind === 'contract-total')
            sub = `${Math.min(step.target, op.totals?.contracts || 0)}/${step.target}`;
    } return `<div class="op-step ${step.done ? 'done' : ''}"><div class="step-num">${step.done ? '✓' : String(index + 1).padStart(2, '0')}</div><div><b>${escapeHTML(step.label)}</b><span>${escapeHTML(sub)}</span></div><span class="op-status">${step.done ? 'Done' : index === op.progress ? 'Next' : ''}</span></div>`; }).join('')) : '<div class="empty">No remaining operations.</div>';
    $('operationReward').textContent = op ? `+${op.xp} XP / +${op.credits} CR` : 'All rewards collected';
    $('operationNotice').classList.toggle('hide', !complete);
    $('operationNotice').textContent = complete ? `Campaign complete. You cleared all ${total} operations and earned every operation reward.` : '';
    const rows = [['Operations', `${cleared}/${total}`], ['Matches', run.matches], ['Wins', run.wins], ['Contracts', run.contractsCompleted], ['XP earned', run.xp], ['Bounties', run.bountiesCompleted], ['Best streak', run.bestStreak], ['Contract streak', run.bestContractStreak || 0]];
    $('runRecordGrid').innerHTML = rows.map(([label, value]) => `<div class="record"><strong>${value}</strong><span>${label}</span></div>`).join('');
    $('operationsBounties').innerHTML = state.bounties.items.map(item => `<div class="bounty ${item.done ? 'done' : ''}"><div><span class="bounty-name">${escapeHTML(item.hero)}</span><span class="bounty-note">${item.done ? 'Collected' : 'Win with this hero'}</span></div><span class="bounty-reward">${item.done ? 'Done' : '+3 XP / 5 CR'}</span></div>`).join('');
    $('operationHistory').innerHTML = run.operationHistory.length ? run.operationHistory.map((item, index) => `<div class="operation-history-item"><span class="tick">✓</span><div><b>${escapeHTML(item.title)}</b><span>Operation ${index + 1}, Completed</span></div><span class="reward">+${item.xp} XP / ${item.credits} CR</span></div>`).join('') : '<div class="empty">Completed operations will be listed here.</div>';
    $('operationQueue').innerHTML = run.operationQueue.length ? run.operationQueue.map((item, index) => `<div class="queue-item"><span class="queue-number">${String(cleared + index + 2).padStart(2, '0')}</span><div><b>${escapeHTML(item.title)}</b><span>${escapeHTML(item.category || 'Field work')}, ${escapeHTML(item.description)}</span></div><span class="queue-reward">+${item.xp} XP</span></div>`).join('') : '<div class="empty">No further assignments queued.</div>';
    renderRunDirective();
    $('runMilestones').innerHTML = RUN_MILESTONES.map(item => { const current = Math.min(item.target, Number(run[item.metric]) || 0), claimed = run.milestonesClaimed.includes(item.id); return `<div class="run-milestone ${claimed ? 'claimed' : ''}"><div class="run-milestone-head"><b>${claimed ? '✓ ' : ''}${escapeHTML(item.name)}</b><span>${claimed ? 'Claimed' : `+${item.xp} XP / ${item.credits} CR`}</span></div><p>${escapeHTML(item.description)}</p><div class="progress"><div class="progress-fill" style="width:${current / item.target * 100}%"></div></div><p>${current}/${item.target}</p></div>`; }).join('');
}
function careerMetrics() { const uniqueHeroes = new Set(state.results.map(r => r.hero)).size; const winRate = state.matches ? Math.round(state.wins / state.matches * 100) : 0; const rolesWon = new Set(state.results.filter(r => r.won).map(r => r.role)).size; const totalXp = state.points; return { uniqueHeroes, winRate, rolesWon, totalXp }; }
function achievementProgress(a) {
    if (typeof a.progress === 'function') {
        const [current, target] = a.progress(state);
        return { current: Math.min(current, target), target, percent: Math.max(0, Math.min(100, current / target * 100)) };
    }
    const unique = new Set(state.results.map(r => r.hero)).size;
    const roles = new Set(state.results.filter(r => r.won).map(r => r.role)).size;
    const values = {
        'first-job': [state.contractsCompleted, 1], 'five-jobs': [state.contractsCompleted, 5], 'twenty-five-jobs': [state.contractsCompleted, 25], 'hundred-jobs': [state.contractsCompleted, 100],
        'first-win': [state.wins, 1], 'streak-three': [state.bestStreak, 3], 'streak-five': [state.bestStreak, 5], 'twenty-five-matches': [state.matches, 25],
        'ten-heroes': [unique, 10], 'all-roles': [roles, 3], 'twenty-heroes': [unique, 20], 'first-operation': [state.operationsCompleted, 1],
        'five-bounties': [state.bountiesCompleted, 5], 'fifty-wins': [state.wins, 50], 'first-potg': [state.results.filter(r => r.performance?.potg).length, 1],
        'three-mvps': [state.results.filter(r => r.performance?.mvp).length, 3],
        'five-potgs': [state.results.filter(r => r.performance?.potg).length, 5], 'first-teamkill': [state.results.filter(r => r.performance?.teamKill).length, 1],
        'ten-operations': [state.operationsCompleted, 10], 'twenty-five-operations': [state.operationsCompleted, 25],
        'contract-streak-five': [state.bestContractStreak, 5], 'ten-runs': [state.runsStarted, 10],
        'full-campaign': [state.runHistory.filter(r => r.operationsCompleted >= r.operationsTotal && r.operationsTotal >= 8).length + (state.run?.operationCampaignComplete ? 1 : 0), 1],
        'hundred-matches': [state.matches, 100], 'thirty-heroes': [unique, 30]
    };
    const [current, target] = values[a.id] || [0, 1];
    return { current: Math.min(current, target), target, percent: Math.max(0, Math.min(100, current / target * 100)) };
}
function renderCareer() {
    const m = careerMetrics();
    const potgs = state.results.filter(r => r.performance?.potg).length, mvps = state.results.filter(r => r.performance?.mvp).length;
    const records = [['Matches', state.matches], ['Wins', state.wins], ['Losses', state.losses], ['Win rate', m.winRate + '%'], ['Best win streak', state.bestStreak], ['Best contract streak', state.bestContractStreak || 0], ['Different heroes', m.uniqueHeroes], ['POTGs', potgs], ['MVPs', mvps], ['Contracts missed', state.contractsFailed], ['S-rated matches', state.results.filter(result => result.grade === 'S').length], ['Operations cleared', state.operationsCompleted], ['Bounties collected', state.bountiesCompleted], ['Runs started', state.runsStarted], ['Best run XP', Math.max(state.bestRunXp, state.run?.xp || 0)]];
    $('recordGrid').innerHTML = records.map(([label, value]) => `<div class="record"><strong>${value}</strong><span>${label}</span></div>`).join('');
    const stats = {};
    for (const hero of HEROES)
        stats[hero.name] = { matches: 0, wins: 0, role: hero.role };
    for (const result of state.results) {
        if (!stats[result.hero])
            continue;
        stats[result.hero].matches++;
        if (result.won)
            stats[result.hero].wins++;
    }
    const ordered = Object.entries(stats).filter(([, v]) => v.matches).sort((a, b) => b[1].matches - a[1].matches || a[0].localeCompare(b[0]));
    $('heroRecords').innerHTML = `<div class="hero-record header"><span>Hero</span><span>Played</span><span>Wins</span><span>Win %</span></div>${ordered.length ? ordered.slice(0, 12).map(([name, v]) => `<div class="hero-record"><span>${escapeHTML(name)} <small class="role-${roleClass(v.role)}">${v.role}</small></span><span>${v.matches}</span><span>${v.wins}</span><span>${Math.round(v.wins / v.matches * 100)}%</span></div>`).join('') : '<div class="empty">Hero records will appear after your first match.</div>'}`;
    const runs = state.runHistory || [];
    $('runHistory').innerHTML = runs.length ? runs.slice(0, 12).map(run => `<button class="history-item history-button" type="button" data-run-summary="${run.number}"><div class="history-mark good">#${run.number}</div><div class="history-copy"><b>${run.matches} matches, ${run.wins} wins</b><span>${run.contractsCompleted} contracts, ${run.operationsCompleted ?? (run.operationDone ? 1 : 0)}/${run.operationsTotal ?? OPERATIONS_PER_RUN} operations</span></div><span class="history-grade">${escapeHTML(run.grade || '—')}</span></button>`).join('') : '<div class="empty">Previous runs will appear here when you start a new one.</div>';
    const history = state.results.map((item, index) => ({ item, index })).slice(-40).reverse();
    $('fullHistory').innerHTML = history.length ? history.map(({ item, index }) => `<button class="history-item history-button" type="button" data-result-detail="${index}"><div class="history-mark ${item.won ? 'good' : 'bad'}">${item.won ? 'W' : 'L'}</div><div class="history-copy"><b>${escapeHTML(item.contract)}</b><span>${escapeHTML(item.hero)}, ${escapeHTML(item.role || '')}, ${item.success ? 'Contract completed' : 'Contract missed'}${item.performance?.potg ? ', POTG' : ''}${item.performance?.mvp ? ', MVP' : ''}</span></div><span class="history-grade grade-${String(item.grade || '').toLowerCase()}">${escapeHTML(item.grade || '—')}</span><div class="history-value">${item.points ? `+${item.points} XP` : '0 XP'}</div></button>`).join('') : '<div class="empty">Your match history will appear here.</div>';
    $('titleSelect').innerHTML = state.unlockedTitles.map(title => `<option value="${escapeHTML(title)}" ${state.title === title ? 'selected' : ''}>${escapeHTML(title)}</option>`).join('');
    const ownedCosmetics = new Set(state.cosmeticsUnlocked || []);
    const quickCosmeticSelect = (id, slot, current) => { const select = $(id); if (!select)
        return; select.innerHTML = COSMETIC_CATALOG.filter(item => item.slot === slot && ownedCosmetics.has(item.id)).map(item => `<option value="${escapeHTML(item.value)}" ${item.value === current ? 'selected' : ''}>${escapeHTML(item.name)}</option>`).join(''); };
    quickCosmeticSelect('profileBadge', 'badge', state.profile.badge);
    quickCosmeticSelect('profileAccent', 'accent', state.profile.accent);
    quickCosmeticSelect('profileFrame', 'frame', state.profile.frame || 'field');
    quickCosmeticSelect('profileBackdrop', 'backdrop', state.profile.backdrop || 'grid');
    $('profileMotto').value = state.profile.motto || '';
    $('profilePreview').textContent = state.profile.badge;
    $('profilePreview').dataset.frame = state.profile.frame || 'field';
    $('profilePreview').dataset.backdrop = state.profile.backdrop || 'grid';
    $('profileMottoPreview').textContent = state.profile.motto || 'No motto set';
    renderContractMastery();
    $('rankCommendationSummary').textContent = `Rank commendations, ${RANK_REWARDS.length} rewards across ${RANKS.length} ranks`;
    $('rankRewardList').innerHTML = RANK_REWARDS.map(item => { const earned = state.rankRewardsClaimed.includes(item.id); return `<div class="rank-reward ${earned ? 'claimed' : ''}"><b>${escapeHTML(item.rank)} ${earned ? '✓' : ''}</b><small>${item.min.toLocaleString()} XP, ${item.credits} cr, ${escapeHTML(item.title)}</small></div>`; }).join('');
}
function renderAchievements() {
    const unlocked = ACHIEVEMENTS.filter(a => state.achievements.includes(a.id));
    $('achievementCount').textContent = `${unlocked.length} of ${ACHIEVEMENTS.length} earned`;
    $('achievementSummary').innerHTML = `<strong>${unlocked.length}</strong><span>earned</span><strong>${ACHIEVEMENTS.length - unlocked.length}</strong><span>remaining</span><strong>${Math.round(unlocked.length / ACHIEVEMENTS.length * 100)}%</strong><span>complete</span>`;
    const search = ($('achievementSearch')?.value || '').trim().toLowerCase();
    const category = $('achievementCategory')?.value || 'all';
    const visible = ACHIEVEMENTS.map((a, index) => ({ a, index, yes: state.achievements.includes(a.id), progress: achievementProgress(a) })).filter(item => (achievementFilter === 'all' || (achievementFilter === 'unlocked' ? item.yes : !item.yes)) && (category === 'all' || (item.a.category || 'Career') === category) && (!search || `${item.a.name} ${item.a.description} ${item.a.category || 'Career'}`.toLowerCase().includes(search)));
    $('achievementList').innerHTML = visible.map(({ a, index, yes, progress }) => `<article class="achievement-card ${yes ? 'unlocked' : ''}"><div class="achievement-mark">${yes ? '✓' : String(index + 1).padStart(2, '0')}</div><div><span class="achievement-category">${escapeHTML(a.category || 'Career')}</span><b>${a.secret && !yes ? '???' : escapeHTML(a.name)}</b><p>${a.secret && !yes ? 'A hidden career milestone.' : escapeHTML(a.description)}</p><div class="achievement-progress"><i style="width:${progress.percent}%"></i></div><small>${yes ? 'Earned' : `${progress.current.toLocaleString()} / ${progress.target.toLocaleString()}`}</small></div><span class="achievement-reward">${yes ? 'Earned' : `+${a.reward} CR`}</span></article>`).join('') || '<div class="empty">No achievements match these filters.</div>';
}
function inspectResult(index) {
    const item = state.results[index];
    if (!item)
        return;
    const p = item.performance || {};
    const stats = [['Result', item.won ? 'Victory' : 'Defeat'], ['Match grade', `${item.grade || '—'} (${item.score ?? '—'} points)`], ['Contract', item.success ? 'Completed' : 'Missed'], ['Hero', `${item.hero}, ${item.role || 'Unknown role'}`], ['Difficulty', item.difficulty || '—'], ['Run difficulty', item.runDifficulty || 'standard'], ['Contract reward', `+${item.points || 0} XP / ${(Number(item.credits) || 0) >= 0 ? '+' : ''}${Number(item.credits) || 0} CR`], ['Modifier', item.modifier || 'Standard issue'], ['Play of the Game', p.potg ? 'Yes' : 'No'], ['MVP', p.mvp ? 'Yes' : 'No'], ['Team kill', p.teamKill ? 'Yes' : 'No'], ['Eliminations', p.eliminations ?? 0], ['Final blows', p.finalBlows ?? 0], ['Assists', p.assists ?? 0], ['Damage', p.damage ?? 0], ['Healing', p.healing ?? 0], ['Mitigation', p.mitigation ?? 0], ['Environmental kills', p.environmentalKills ?? 0], ['3+ player multikills', p.multikills ?? 0], ['Deaths', p.deaths ?? 0]];
    const content = `<dl class="result-details">${stats.map(([label, value]) => `<dt>${escapeHTML(label)}</dt><dd>${escapeHTML(value)}</dd>`).join('')}</dl>`;
    openModal(`${item.hero}, ${item.won ? 'Win' : 'Loss'}`, `${item.contract}, ${new Date(item.at || Date.now()).toLocaleString()}`, null, null, content);
}
function renderDashboard() {
    const run = state.run || freshRun(1), rank = rankData();
    $('dashboardGreeting').textContent = `${state.title || 'Rookie'} / ${runDifficultyConfig(run).name || 'Standard'} difficulty`;
    $('dashboardHeadline').textContent = state.phase === 'match' ? 'Log your match.' : state.phase === 'hero' ? 'Choose your hero.' : 'Choose a contract.';
    $('dashboardSubhead').textContent = state.phase === 'match' ? 'Your assignment is active. Record the result after the match.' : state.phase === 'hero' ? 'Contract accepted. Choose one of the eligible heroes below.' : 'Pick an objective, play the Overwatch match, then record the result here. Match data is entered manually.';
    $('dashboardCareerMatches').textContent = state.matches.toLocaleString();
    $('dashboardWinRate').textContent = state.matches ? `${Math.round(state.wins / state.matches * 100)}%` : '—';
    $('dashboardRunMatches').textContent = run.matches.toLocaleString();
    $('dashboardRunXp').textContent = run.xp.toLocaleString();
    const active = state.contract;
    if (active) {
        $('dashboardAssignment').innerHTML = `<div class="dashboard-operation"><strong>${escapeHTML(active.title)}</strong><p>${escapeHTML(active.description)}</p><p>${state.phase === 'match' ? `In progress with ${escapeHTML(state.hero?.name || 'your selected hero')}.` : 'Accepted. Choose an eligible hero to begin.'}</p><button class="btn btn-small" type="button" id="dashboardResumeBtn">${state.phase === 'match' ? 'Return to match' : 'Choose hero'}</button></div>`;
    }
    else {
        $('dashboardAssignment').innerHTML = `<div class="dashboard-operation"><strong>${state.run.operationCampaignComplete ? 'Operation campaign complete' : escapeHTML(state.operation?.title || 'Operations')}</strong><p>${state.run.operationsCompleted}/${state.run.operationsTotal} operations cleared. ${state.run.operationCampaignComplete ? 'All assignments in this run are finished.' : escapeHTML(state.operation?.steps[state.operation.progress]?.label || 'Next assignment ready.')}</p><button class="btn btn-small" type="button" id="dashboardOperationBtn">View operations</button></div>`;
    }
    $('dashboardContracts').innerHTML = state.board.map((c, index) => `<div class="dashboard-contract"><span class="grade ${c.difficulty}">${c.difficulty}</span><div><b>${escapeHTML(c.title)}</b><small>+${c.points} XP, ${escapeHTML(c.category)}</small></div><button class="btn btn-small" type="button" data-dashboard-inspect="${index}" ${state.phase === 'board' ? '' : 'disabled'}>Inspect</button></div>`).join('');
    const next = RANK_REWARDS.find(item => !state.rankRewardsClaimed.includes(item.id));
    if (next) {
        const remain = Math.max(0, next.min - state.points);
        $('dashboardMilestone').innerHTML = `<div class="dashboard-operation"><strong>${escapeHTML(next.rank)} rank reward</strong><p>${remain ? `${remain} XP to unlock. ` : 'Ready to claim. '}${next.credits} credits and the ${escapeHTML(next.title)} callsign.</p><div class="progress"><div class="progress-fill" style="width:${Math.max(0, Math.min(100, state.points / next.min * 100))}%"></div></div></div>`;
    }
    else
        $('dashboardMilestone').innerHTML = '<div class="empty">All rank commendations collected.</div>';
    $('dashboardRecent').innerHTML = state.logs.slice(0, 4).map(item => `<div class="history-item"><div class="history-mark ${item.won ? 'good' : 'bad'}">${item.won ? 'W' : 'L'}</div><div class="history-copy"><b>${escapeHTML(item.hero)}, ${escapeHTML(item.contract)}</b><span>${item.success ? 'Contract completed' : 'Contract missed'}</span></div><div class="history-value">${item.points ? `+${item.points} XP` : '—'}</div></div>`).join('') || '<div class="empty">Your recent matches will appear here.</div>';
    renderRunDirective();
    $('dashboardSupplies').innerHTML = `<div class="dashboard-operation"><strong>${state.credits} credits, ${state.tokens} refresh tokens</strong><p>${escapeHTML(runDifficultyConfig(run).name)} difficulty. ${(run.hardContractsOwed || 0) > 0 ? `${run.hardContractsOwed} Hard-or-higher contract orders remain. ` : ''}${state.nextBoost ? 'Payout booster ready. ' : ''}${state.insurance ? 'Contract insurance ready. ' : ''}${state.nextBountyBoost ? 'Bounty bonus ready. ' : ''}${state.nextOperationBoost ? 'Operation stipend ready. ' : ''}Visit the quartermaster to prepare for your next contract.</p><div class="run-streak-line"><span>Current contract streak</span><strong>${run.contractStreak || 0}</strong><span>Best this run</span><strong>${run.bestContractStreak || 0}</strong></div></div>`;
}
function renderAll() { normalizeExtendedState(); renderTop(); renderBoard(); renderBounties(); renderMiniOperation(); renderHistory(); renderOperations(); renderChallenges(); renderQuestlines(); renderShop(); renderCareer(); renderAchievements(); renderDashboard(); renderProfile(); renderHeroMastery(); renderCollection(); }
let audioContext = null;
function playSound(kind = 'tap') {
    if (!state?.settings?.sound)
        return;
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass)
            return;
        audioContext = audioContext || new AudioContextClass();
        if (audioContext.state === 'suspended')
            audioContext.resume();
        const osc = audioContext.createOscillator(), gain = audioContext.createGain();
        const notes = kind === 'reward' ? [620, 820, 1040] : kind === 'error' ? [260, 190] : [420];
        const now = audioContext.currentTime;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[0], now);
        if (notes.length > 1)
            osc.frequency.setValueAtTime(notes[1], now + .08);
        if (notes.length > 2)
            osc.frequency.setValueAtTime(notes[2], now + .16);
        gain.gain.setValueAtTime(.0001, now);
        gain.gain.exponentialRampToValueAtTime(.055, now + .012);
        gain.gain.exponentialRampToValueAtTime(.0001, now + .24);
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.start(now);
        osc.stop(now + .25);
    }
    catch (error) {
        console.debug('Sound unavailable:', error);
    }
}
function showNotice(message, type = '') { const node = $('dispatchNotice'); node.textContent = message; node.className = `notice ${type}`.trim(); node.classList.remove('hide'); }
function refreshOperationProgressFromMatch(hero, won, success) { processOperation(hero, won, success); }
let modalReturnFocus = null;
function openModal(title, text, confirmLabel = null, action = null, content = '') { $('modalBackdrop').querySelector('.modal').classList.remove('run-setup-modal'); modalReturnFocus = document.activeElement; $('modalTitle').textContent = title; $('modalText').textContent = text; $('modalContent').innerHTML = content; $('confirmModal').disabled = false; $('confirmModal').classList.toggle('hide', !confirmLabel); $('confirmModal').textContent = confirmLabel || 'Confirm'; $('cancelModal').textContent = confirmLabel ? 'Cancel' : 'Close'; modalAction = action; $('modalBackdrop').classList.remove('hide'); $('cancelModal').focus(); }
let onboardingActive = false;
function closeModal(preserveOnboarding = false) {
    $('modalBackdrop').classList.add('hide');
    modalAction = null;
    if (onboardingActive && !preserveOnboarding) {
        onboardingActive = false;
        state.onboarded = true;
        save();
    }
    const returnTo = modalReturnFocus;
    modalReturnFocus = null;
    if (returnTo && returnTo.isConnected && typeof returnTo.focus === 'function')
        returnTo.focus({ preventScroll: true });
}
function startTutorial(step = 0) {
    const pages = [
        ['Welcome to the Contract Office', 'Use this companion to take contracts, track your Overwatch matches and build a career. You play your match normally, then enter the result here; the site does not import match data automatically.'],
        ['Choose a contract', 'Open Contracts to see five available objectives, one at each difficulty. Each offer shows its goal and XP reward. Select Inspect to check the exact requirement, eligible heroes, modifier and credit payout before accepting.'],
        ['Play, then report', 'Accept an offer, choose one of its eligible heroes and play a match in Overwatch. When you return, record whether you won and enter any stats the objective needs. The tracker checks the information you submit, so enter the numbers shown on your scoreboard accurately.'],
        ['Know the two difficulties', 'Contract difficulty describes one objective: Easy, Medium, Hard, Insane or Impossible. Run difficulty is a separate setting chosen when you start a new run: Standard, Veteran or Legendary. Run difficulty affects the rules for that whole run; it does not change the objective printed on an individual contract.'],
        ['Extra challenges and rewards', 'Some contracts have optional bonus objectives. Contract chains progress over several matches, while rare Boss contracts combine several requirements. Successful contracts award XP and credits: XP raises your career rank, and credits buy supplies and cosmetics in the Quartermaster. Operations, challenges, achievements and hero mastery provide other long-term goals.'],
        ['Your career and your save', 'Your career is stored in this browser only. There are no accounts or cloud saves, and progress will not automatically move to another browser or device. In Career, use Export career backup to download a copy; Import career backup replaces the current career. Keep a backup before clearing site data.'],
        ['Make it yours', 'Use Profile to customise your operator, Collection to view and equip unlocked cosmetics, and the Quartermaster to preview and buy new ones. You can reopen this guide at any time with How to play. Start a new run whenever you like: it archives the current run but keeps your career progress and history.']
    ];
    onboardingActive = true;
    const [title, body] = pages[step];
    const content = `<div class="tutorial-step"><span class="kicker">Step ${step + 1} of ${pages.length}</span><div class="progress" style="margin:10px 0 14px"><div class="progress-fill" style="width:${(step + 1) / pages.length * 100}%"></div></div><p>${escapeHTML(body)}</p></div>`;
    openModal(title, '', step === pages.length - 1 ? 'Finish guide' : 'Next', () => {
        if (step < pages.length - 1)
            startTutorial(step + 1);
        else {
            onboardingActive = false;
            state.onboarded = true;
            save();
            toast('Field guide completed.');
        }
    }, content);
    $('cancelModal').textContent = 'Skip guide';
}
function runGrade(run) {
    if (!run || run.matches < 3)
        return { grade: '—', label: 'Not enough matches for a grade' };
    const winRate = run.wins / run.matches;
    const contractRate = run.contractsCompleted / run.matches;
    const opRate = (run.operationsCompleted || 0) / Math.max(1, run.operationsTotal || OPERATIONS_PER_RUN);
    const bountyRate = Math.min(1, (run.bountiesCompleted || 0) / 5);
    const score = winRate * 35 + contractRate * 30 + opRate * 25 + bountyRate * 10;
    if (score >= 85)
        return { grade: 'S', label: 'Outstanding' };
    if (score >= 72)
        return { grade: 'A', label: 'Excellent' };
    if (score >= 58)
        return { grade: 'B', label: 'Good' };
    if (score >= 42)
        return { grade: 'C', label: 'Serviceable' };
    return { grade: 'D', label: 'Needs work' };
}
function runRecapMarkup(run) {
    const grade = runGrade(run), rate = run.matches ? Math.round(run.wins / run.matches * 100) : 0;
    const difficulty = RUN_DIFFICULTIES.find(item => item.id === run.difficulty) || RUN_DIFFICULTIES[0];
    const directive = run.directive ? `<div class="run-directive recap-directive ${run.directive.completed ? 'claimed' : ''}"><div class="run-directive-top"><b>${escapeHTML(run.directive.title)}</b><span>${run.directive.completed ? 'Completed' : 'Incomplete'}</span></div><p>${escapeHTML(run.directive.description)}</p></div>` : '';
    return `<div class="run-recap-grade"><div><strong>${grade.grade}</strong><span>${escapeHTML(grade.label)}, Run ${run.number}</span></div><span>${rate}% win rate</span></div><div class="notice">${escapeHTML(difficulty.name)} difficulty${run.hardContractsOwed ? `, ${run.hardContractsOwed} Hard-or-higher orders outstanding` : ''}, ${escapeHTML(run.modifier?.name || 'Standard issue')} rules</div>${directive}<div class="run-recap"><div class="run-recap-cell"><strong>${run.matches}</strong><span>Matches</span></div><div class="run-recap-cell"><strong>${run.wins}</strong><span>Wins</span></div><div class="run-recap-cell"><strong>${run.contractsCompleted}</strong><span>Contracts</span></div><div class="run-recap-cell"><strong>${run.xp}</strong><span>Run XP</span></div><div class="run-recap-cell"><strong>${run.operationsCompleted || 0}/${run.operationsTotal || OPERATIONS_PER_RUN}</strong><span>Operations</span></div><div class="run-recap-cell"><strong>${run.bountiesCompleted || 0}</strong><span>Bounties</span></div><div class="run-recap-cell"><strong>${run.bestStreak || 0}</strong><span>Win streak</span></div><div class="run-recap-cell"><strong>${run.bestContractStreak || 0}</strong><span>Contract streak</span></div></div>`;
}
function archiveCurrentRun() {
    const run = state.run;
    if (!run || run.matches === 0)
        return;
    state.bestRunXp = Math.max(state.bestRunXp, run.xp);
    const grade = runGrade(run);
    state.runHistory.unshift({
        number: run.number, modifier: run.modifier ? { ...run.modifier } : null, startedAt: run.startedAt, endedAt: Date.now(), matches: run.matches, wins: run.wins, losses: run.losses,
        contractsCompleted: run.contractsCompleted, contractsFailed: run.contractsFailed || 0, xp: run.xp, credits: run.credits || 0,
        operation: state.operation?.title || 'Special operation', operationDone: !!run.operationCampaignComplete,
        operationsCompleted: run.operationsCompleted || 0, operationsTotal: run.operationsTotal || OPERATIONS_PER_RUN,
        operationHistory: run.operationHistory || [], directive: run.directive ? { ...run.directive } : null, bountiesCompleted: run.bountiesCompleted || 0, difficulty: run.difficulty || 'standard', hardContractsOwed: run.hardContractsOwed || 0,
        bestStreak: run.bestStreak || 0, bestContractStreak: run.bestContractStreak || 0,
        uniqueHeroes: (run.uniqueHeroes || []).length, grade: grade.grade, gradeLabel: grade.label
    });
    state.runHistory = state.runHistory.slice(0, 30);
}
function promptNewRun(startup = false) {
    const run = state.run || freshRun(1);
    const hasMatches = (run.matches || 0) > 0;
    const pendingContract = !!state.contract && (state.phase === 'hero' || state.phase === 'match');
    const recap = hasMatches ? runRecapMarkup(run) : '';
    const options = runModifierOptions(), selectedDifficulty = run.difficulty || 'standard';
    const selectedModifier = run.modifier?.id || 'standard';
    const difficultySummary = { standard: 'No extra penalties.', veteran: 'After a defeat, your next contract must be Hard or higher.', legendary: 'Hard+ orders stack after defeats; missed contracts cost 5 credits.' };
    const difficultyCards = RUN_DIFFICULTIES.map(item => `<label class="difficulty-option ${item.id === selectedDifficulty ? 'selected' : ''}"><input type="radio" name="newRunDifficulty" value="${item.id}" ${item.id === selectedDifficulty ? 'checked' : ''}><span class="difficulty-option-copy"><b>${escapeHTML(item.name)}</b><small>${escapeHTML(difficultySummary[item.id] || item.description)}</small></span><span class="difficulty-tag">${escapeHTML(item.tag)}</span></label>`).join('');
    const role = run.modifier?.role || 'Tank';
    const content = `${recap}<div class="profile-section run-setup"><h3>Run difficulty</h3><p class="small-muted">This affects the whole run. Contract difficulty is chosen separately on the Contracts tab.</p><div class="difficulty-option-list">${difficultyCards}</div><h3 class="run-setup-modifier-heading">Optional run modifier</h3><label class="profile-upload">Run modifier<select class="select" id="newRunModifier">${options.map(o => `<option value="${o.id}" ${o.id === selectedModifier ? 'selected' : ''}>${escapeHTML(o.name)}</option>`).join('')}</select></label><p class="small-muted" id="newRunModifierDescription"></p><label class="profile-upload ${selectedModifier === 'role-focus' ? '' : 'hide'}" id="newRunRoleWrap">Focused role<select class="select" id="newRunRole">${['Tank', 'Damage', 'Support'].map(item => `<option ${item === role ? 'selected' : ''}>${item}</option>`).join('')}</select></label></div>`;
    const pendingWarning = pendingContract ? ' Starting a new run will abandon your accepted contract and any pending match report.' : '';
    const text = hasMatches
        ? `Run ${run.number} will be archived. Your career XP, credits, achievements and match history will stay with you.${pendingWarning}${(run.hardContractsOwed || 0) > 0 ? ' Outstanding Hard-or-higher orders carry over to the new run.' : ''}`
        : pendingWarning;
    openModal(hasMatches ? 'Start a new run?' : 'Set up your run', text, hasMatches ? 'Archive & start new run' : 'Start run', () => {
        const option = options.find(o => o.id === $('newRunModifier')?.value) || options[0];
        const difficulty = document.querySelector('input[name="newRunDifficulty"]:checked')?.value || 'standard';
        startNewRun({ ...option, role: option.id === 'role-focus' ? ($('newRunRole')?.value || 'Tank') : null }, difficulty);
    }, content);
    $('cancelModal').textContent = pendingContract ? 'Continue assignment' : hasMatches ? 'Continue current run' : 'Close';
    $('modalBackdrop').querySelector('.modal')?.classList.add('run-setup-modal');
    const updateRoleVisibility = () => { const selected = options.find(item => item.id === $('newRunModifier')?.value); $('newRunRoleWrap')?.classList.toggle('hide', $('newRunModifier')?.value !== 'role-focus'); $('newRunModifierDescription').textContent = selected?.description || ''; };
    $('newRunModifier').addEventListener('change', updateRoleVisibility);
    document.querySelectorAll('input[name="newRunDifficulty"]').forEach(input => input.addEventListener('change', () => { document.querySelectorAll('.difficulty-option').forEach(card => card.classList.toggle('selected', card.contains(input) && input.checked)); }));
    updateRoleVisibility();
    if (startup)
        $('confirmModal').focus();
}
function inspectRun(number) {
    const run = state.runHistory.find(item => item.number === number);
    if (!run)
        return;
    openModal(`Run ${run.number}`, `${run.matches} matches, ${run.wins} wins, ${run.losses ?? (run.matches - run.wins)} losses`, null, null, runRecapMarkup({ ...run, operationsCompleted: run.operationsCompleted || 0, operationsTotal: run.operationsTotal || OPERATIONS_PER_RUN }));
}
function startNewRun(modifier = null, difficulty = 'standard') {
    const previousRun = state.run;
    const hadMatches = (previousRun?.matches || 0) > 0;
    const carriedOwed = Math.max(0, Math.min(3, previousRun?.hardContractsOwed || 0)), carriedLossStreak = previousRun?.lossStreak || 0;
    const currentNumber = Math.max(1, Number(previousRun?.number) || Number(state.runsStarted) || 1);
    archiveCurrentRun();
    state.runsStarted = hadMatches ? Math.max(Number(state.runsStarted) || 0, currentNumber) + 1 : Math.max(Number(state.runsStarted) || 0, currentNumber);
    state.run = freshRun(state.runsStarted, modifier, difficulty);
    state.run.hardContractsOwed = carriedOwed;
    state.run.lossStreak = carriedLossStreak;
    state.winStreak = 0;
    state.operation = null;
    initialiseRun();
    state.bounties = makeBounties();
    state.contract = null;
    state.hero = null;
    state.phase = 'board';
    state.board = [];
    boardCounter = 0;
    buildBoard();
    save();
    renderAll();
    showView('dispatch');
    toast(`Run ${state.run.number} started. Career progress kept.`);
}
function promptFullReset() {
    let confirmationText = '';
    const content = `<label class="reset-confirm-field">Type <strong>ERASE</strong> to confirm<input class="search" id="resetAllConfirm" type="text" autocomplete="off" spellcheck="false" placeholder="Type ERASE"></label><p class="reset-warning">This permanently deletes your career, active and archived runs, XP, credits, contracts, quests, achievements, hero mastery, cosmetics, uploaded profile images and all profile customisation in this browser.</p>`;
    openModal('Reset all progress?', 'This cannot be undone. Export a career backup first if you might want to restore it later.', 'Erase everything', () => {
        if (confirmationText !== 'ERASE') {
            toast('Type ERASE to confirm the reset.');
            return;
        }
        resetCareer();
    }, content);
    $('confirmModal').disabled = true;
    $('resetAllConfirm').addEventListener('input', () => { confirmationText = $('resetAllConfirm').value.trim(); $('confirmModal').disabled = confirmationText !== 'ERASE'; });
}
function resetCareer() {
    try {
        localStorage.removeItem(STORAGE_KEY);
    }
    catch (error) {
        console.warn('Could not clear the previous save:', error);
    }
    state = freshState();
    state.runsStarted = 1;
    state.run = freshRun(1);
    state.operation = null;
    initialiseRun();
    state.bounties = makeBounties();
    activeFilter = 'All';
    activeTab = 'overview';
    achievementFilter = 'all';
    boardCounter = 0;
    buildBoard();
    save();
    renderAll();
    showView('overview');
    toast('All progress erased. A new career has started.');
    if (!state.onboarded)
        startTutorial();
}
const COSMETIC_CATALOG = [
    { id: 'portrait-standard', type: 'Portrait', name: 'Standard portrait', value: 'standard', slot: 'avatarStyle', default: true, condition: 'Available from the start' },
    { id: 'portrait-etched', type: 'Portrait', name: 'Etched finish', value: 'etched', slot: 'avatarStyle', test: (s, ctx) => ctx.heroesAt5 >= 1, condition: 'Reach mastery level 5 with any hero' },
    { id: 'portrait-command', type: 'Portrait', name: 'Command finish', value: 'command', slot: 'avatarStyle', test: (s, ctx) => ctx.heroesAt5 >= 5, condition: 'Reach mastery level 5 with five heroes' },
    { id: 'portrait-legend', type: 'Portrait', name: 'Legend finish', value: 'legend', slot: 'avatarStyle', test: (s, ctx) => ctx.heroesAt10 >= 1, condition: 'Reach mastery level 10 with any hero' },
    { id: 'badge-ow', type: 'Insignia', name: 'Overwatch mark', value: 'OW', slot: 'badge', default: true, condition: 'Available from the start' },
    { id: 'badge-slashes', type: 'Insignia', name: 'Double slash', value: '//', slot: 'badge', default: true, condition: 'Legacy profile item' },
    { id: 'badge-01', type: 'Insignia', name: 'Unit 01', value: '01', slot: 'badge', default: true, condition: 'Legacy profile item' },
    { id: 'badge-a7', type: 'Insignia', name: 'Unit A7', value: 'A7', slot: 'badge', default: true, condition: 'Legacy profile item' },
    { id: 'badge-v', type: 'Insignia', name: 'Victory mark', value: 'V', slot: 'badge', default: true, condition: 'Legacy profile item' },
    { id: 'badge-ix', type: 'Insignia', name: 'Ninth mark', value: 'IX', slot: 'badge', default: true, condition: 'Legacy profile item' },
    { id: 'badge-block', type: 'Insignia', name: 'Service bar', value: '▰', slot: 'badge', default: true, condition: 'Legacy profile item' },
    { id: 'badge-star', type: 'Insignia', name: 'Service star', value: '★', slot: 'badge', test: s => s.wins >= 10, condition: 'Win 10 matches' },
    { id: 'badge-crosshair', type: 'Insignia', name: 'Crosshair', value: '⌖', slot: 'badge', test: s => s.matches >= 25, condition: 'Finish 25 matches' },
    { id: 'badge-delta', type: 'Insignia', name: 'Delta', value: '∆', slot: 'badge', test: s => s.operationsCompleted >= 5, condition: 'Clear 5 operations' },
    { id: 'badge-sigil', type: 'Insignia', name: 'Field sigil', value: '◈', slot: 'badge', test: s => s.contractsCompleted >= 50, condition: 'Complete 50 contracts' },
    { id: 'badge-laurel', type: 'Insignia', name: 'Laurel', value: '✦', slot: 'badge', test: s => s.achievements.length >= 25, condition: 'Earn 25 achievements' },
    { id: 'frame-field', type: 'Frame', name: 'Field issue', value: 'field', slot: 'frame', default: true, condition: 'Available from the start' },
    { id: 'frame-plain', type: 'Frame', name: 'Plain frame', value: 'plain', slot: 'frame', default: true, condition: 'Legacy profile item' },
    { id: 'frame-brass', type: 'Frame', name: 'Brass trim', value: 'brass', slot: 'frame', test: s => s.matches >= 10, condition: 'Finish 10 matches' },
    { id: 'frame-veteran', type: 'Frame', name: 'Veteran frame', value: 'veteran', slot: 'frame', test: s => s.wins >= 25, condition: 'Win 25 matches' },
    { id: 'frame-command', type: 'Frame', name: 'Command frame', value: 'command', slot: 'frame', test: s => s.contractsCompleted >= 100, condition: 'Complete 100 contracts' },
    { id: 'frame-obsidian', type: 'Frame', name: 'Obsidian edge', value: 'obsidian', slot: 'frame', test: s => s.operationsCompleted >= 20, condition: 'Clear 20 operations' },
    { id: 'backdrop-grid', type: 'Background', name: 'Signal grid', value: 'grid', slot: 'backdrop', default: true, condition: 'Available from the start' },
    { id: 'backdrop-topo', type: 'Background', name: 'Topographic', value: 'topo', slot: 'backdrop', test: s => s.matches >= 25, condition: 'Finish 25 matches' },
    { id: 'backdrop-stripes', type: 'Background', name: 'Diagonal field', value: 'stripes', slot: 'backdrop', test: s => s.wins >= 10, condition: 'Win 10 matches' },
    { id: 'backdrop-plain', type: 'Background', name: 'Plain paper', value: 'plain', slot: 'backdrop', default: true, condition: 'Available from the start' },
    { id: 'banner-field', type: 'Banner', name: 'Field green', value: 'field', slot: 'banner', default: true, condition: 'Available from the start' },
    { id: 'banner-nightwatch', type: 'Banner', name: 'Nightwatch', value: 'nightwatch', slot: 'banner', test: s => s.matches >= 50, condition: 'Finish 50 matches' },
    { id: 'banner-topographic', type: 'Banner', name: 'Contour map', value: 'topographic', slot: 'banner', test: s => s.operationsCompleted >= 10, condition: 'Clear 10 operations' },
    { id: 'banner-burnished', type: 'Banner', name: 'Burnished steel', value: 'burnished', slot: 'banner', test: s => s.achievements.length >= 15, condition: 'Earn 15 achievements' },
    { id: 'banner-redline', type: 'Banner', name: 'Redline', value: 'redline', slot: 'banner', test: s => s.bestStreak >= 5, condition: 'Reach a 5-match win streak' },
    { id: 'accent-amber', type: 'Accent', name: 'Field amber', value: 'amber', slot: 'accent', default: true, condition: 'Available from the start' },
    { id: 'accent-teal', type: 'Accent', name: 'Signal teal', value: 'teal', slot: 'accent', test: s => s.wins >= 10, condition: 'Win 10 matches' },
    { id: 'accent-rust', type: 'Accent', name: 'Burnt rust', value: 'rust', slot: 'accent', test: s => s.matches >= 25, condition: 'Finish 25 matches' },
    { id: 'accent-gold', type: 'Accent', name: 'Old gold', value: 'gold', slot: 'accent', test: s => s.achievements.length >= 10, condition: 'Earn 10 achievements' },
    { id: 'accent-olive', type: 'Accent', name: 'Service olive', value: 'olive', slot: 'accent', test: s => s.matches >= 75, condition: 'Finish 75 matches' },
    { id: 'accent-steel', type: 'Accent', name: 'Cold steel', value: 'steel', slot: 'accent', test: s => s.operationsCompleted >= 15, condition: 'Clear 15 operations' },
    { id: 'accent-ivory', type: 'Accent', name: 'Warm ivory', value: 'ivory', slot: 'accent', test: s => s.achievements.length >= 30, condition: 'Earn 30 achievements' },
    { id: 'font-system', type: 'Typography', name: 'System', value: 'system', slot: 'typography', default: true, condition: 'Available from the start' },
    { id: 'font-condensed', type: 'Typography', name: 'Condensed', value: 'condensed', slot: 'typography', test: s => s.matches >= 20, condition: 'Finish 20 matches' },
    { id: 'font-mono', type: 'Typography', name: 'Terminal', value: 'mono', slot: 'typography', test: s => s.contractsCompleted >= 40, condition: 'Complete 40 contracts' },
    { id: 'font-editorial', type: 'Typography', name: 'Editorial', value: 'editorial', slot: 'typography', test: s => s.achievements.length >= 20, condition: 'Earn 20 achievements' },
    { id: 'layout-dossier', type: 'Layout', name: 'Dossier', value: 'dossier', slot: 'layout', default: true, condition: 'Available from the start' },
    { id: 'layout-wide', type: 'Layout', name: 'Wide spread', value: 'wide', slot: 'layout', test: s => s.matches >= 30, condition: 'Finish 30 matches' },
    { id: 'layout-compact', type: 'Layout', name: 'Compact', value: 'compact', slot: 'layout', test: s => s.operationsCompleted >= 5, condition: 'Clear 5 operations' },
    { id: 'layout-editorial', type: 'Layout', name: 'Showcase', value: 'editorial', slot: 'layout', test: s => s.achievements.length >= 20, condition: 'Earn 20 achievements' },
    { id: 'shop-badge-orbit', type: 'Insignia', name: 'Orbital seal', value: '◎', slot: 'badge', shopPrice: 560, shopDescription: 'A clean orbital mark for your profile.' },
    { id: 'shop-badge-comet', type: 'Insignia', name: 'Comet mark', value: '☄', slot: 'badge', shopPrice: 630, shopDescription: 'A bright insignia with a little motion.' },
    { id: 'shop-badge-crown', type: 'Insignia', name: 'Crown signal', value: '♜', slot: 'badge', shopPrice: 770, shopDescription: 'A distinctive crest for the profile header.' },
    { id: 'shop-badge-hex', type: 'Insignia', name: 'Hex array', value: '⬡', slot: 'badge', shopPrice: 525, shopDescription: 'A geometric six-sided insignia.' },
    { id: 'shop-badge-eclipse', type: 'Insignia', name: 'Eclipse mark', value: '◉', slot: 'badge', shopPrice: 700, shopDescription: 'A dark circular insignia with a bright centre.' },
    { id: 'shop-frame-cobalt', type: 'Frame', name: 'Cobalt alloy', value: 'cobalt', slot: 'frame', shopPrice: 840, shopDescription: 'Cool blue metal with a fine double edge.' },
    { id: 'shop-frame-crimson', type: 'Frame', name: 'Crimson enamel', value: 'crimson', slot: 'frame', shopPrice: 840, shopDescription: 'A deep red finish with a bright inner rim.' },
    { id: 'shop-frame-verdant', type: 'Frame', name: 'Verdant trim', value: 'verdant', slot: 'frame', shopPrice: 770, shopDescription: 'A muted green profile frame.' },
    { id: 'shop-backdrop-midnight', type: 'Background', name: 'Midnight grid', value: 'midnight', slot: 'backdrop', shopPrice: 630, shopDescription: 'A dark blue field with a fine technical grid.' },
    { id: 'shop-backdrop-carbon', type: 'Background', name: 'Carbon weave', value: 'carbon', slot: 'backdrop', shopPrice: 700, shopDescription: 'A subtle crosshatched surface.' },
    { id: 'shop-backdrop-ember', type: 'Background', name: 'Ember field', value: 'ember', slot: 'backdrop', shopPrice: 700, shopDescription: 'Warm red and charcoal tones.' },
    { id: 'shop-banner-aurora', type: 'Banner', name: 'Aurora line', value: 'aurora', slot: 'banner', shopPrice: 980, shopDescription: 'A cool green-blue banner with layered light.' },
    { id: 'shop-banner-bluehour', type: 'Banner', name: 'Blue hour', value: 'bluehour', slot: 'banner', shopPrice: 910, shopDescription: 'Steel blue with a soft illuminated horizon.' },
    { id: 'shop-banner-ember', type: 'Banner', name: 'Afterburn', value: 'ember', slot: 'banner', shopPrice: 910, shopDescription: 'Burnt orange fading into dark graphite.' },
    { id: 'shop-accent-cobalt', type: 'Accent', name: 'Cobalt signal', value: 'cobalt', slot: 'accent', shopPrice: 840, shopDescription: 'A cool blue interface accent.' },
    { id: 'shop-accent-crimson', type: 'Accent', name: 'Crimson signal', value: 'crimson', slot: 'accent', shopPrice: 840, shopDescription: 'A deep red accent with pale highlights.' },
    { id: 'shop-accent-violet', type: 'Accent', name: 'Ultraviolet', value: 'violet', slot: 'accent', shopPrice: 980, shopDescription: 'A restrained violet accent.' },
    { id: 'shop-accent-cyan', type: 'Accent', name: 'Cryo cyan', value: 'cyan', slot: 'accent', shopPrice: 910, shopDescription: 'A bright, icy blue accent.' },
    { id: 'shop-accent-rose', type: 'Accent', name: 'Rose alloy', value: 'rose', slot: 'accent', shopPrice: 910, shopDescription: 'A warm rose-metal accent.' },
    { id: 'shop-portrait-noir', type: 'Portrait', name: 'Noir finish', value: 'noir', slot: 'avatarStyle', shopPrice: 630, shopDescription: 'A high-contrast monochrome portrait treatment.' },
    { id: 'shop-portrait-holographic', type: 'Portrait', name: 'Holographic finish', value: 'holographic', slot: 'avatarStyle', shopPrice: 1120, shopDescription: 'A cool iridescent treatment for hero portraits.' },
    { id: 'shop-portrait-glitch', type: 'Portrait', name: 'Signal distortion', value: 'glitch', slot: 'avatarStyle', shopPrice: 1050, shopDescription: 'A subtle chromatic split and scanline effect.' },
    { id: 'shop-font-industrial', type: 'Typography', name: 'Industrial', value: 'industrial', slot: 'typography', shopPrice: 700, shopDescription: 'A compact, squared-off type style.' },
    { id: 'shop-font-pixel', type: 'Typography', name: 'Pixel terminal', value: 'pixel', slot: 'typography', shopPrice: 770, shopDescription: 'A retro terminal-inspired type treatment.' },
    { id: 'shop-layout-command', type: 'Layout', name: 'Command sheet', value: 'command', slot: 'layout', shopPrice: 1050, shopDescription: 'A stronger command-card profile arrangement.' },
    { id: 'shop-layout-gallery', type: 'Layout', name: 'Gallery spread', value: 'gallery', slot: 'layout', shopPrice: 1050, shopDescription: 'A visual-first layout for your showcase.' },
    { id: 'shop-backdrop-nebula', type: 'Background', name: 'Nebula Observatory', value: 'nebula', slot: 'backdrop', shopPrice: 2400, shopDescription: 'A deep-space field with drifting star clusters and violet gas clouds.' },
    { id: 'shop-backdrop-stainedglass', type: 'Background', name: 'Cathedral Glass', value: 'stainedglass', slot: 'backdrop', shopPrice: 3200, shopDescription: 'Jewel-toned shards of light arranged like an illuminated cathedral window.' },
    { id: 'shop-backdrop-deepsea', type: 'Background', name: 'Abyssal Trench', value: 'deepsea', slot: 'backdrop', shopPrice: 2900, shopDescription: 'A pressure-dark ocean scene lit by distant bioluminescence.' },
    { id: 'shop-backdrop-sakura', type: 'Background', name: 'Falling Petals', value: 'sakura', slot: 'backdrop', shopPrice: 2600, shopDescription: 'Soft rose petals drifting across a dusk-pink sky.' },
    { id: 'shop-backdrop-storm', type: 'Background', name: 'Stormfront', value: 'storm', slot: 'backdrop', shopPrice: 2200, shopDescription: 'A charged storm cloud with a sharp electric-blue horizon.' },
    { id: 'shop-backdrop-dunes', type: 'Background', name: 'The Last Dunes', value: 'dunes', slot: 'backdrop', shopPrice: 1800, shopDescription: 'Layered desert ridgelines beneath a burnt-orange sun.' },
    { id: 'shop-banner-nebula', type: 'Banner', name: 'Nebula Bloom', value: 'nebula', slot: 'banner', shopPrice: 2800, shopDescription: 'A luminous violet nebula blooms behind the operator name.' },
    { id: 'shop-banner-sakura', type: 'Banner', name: 'Sakura at Dusk', value: 'sakura', slot: 'banner', shopPrice: 2300, shopDescription: 'Rose-gold petals sweep across a quiet twilight skyline.' },
    { id: 'shop-banner-glacier', type: 'Banner', name: 'Glacier Crown', value: 'glacier', slot: 'banner', shopPrice: 2600, shopDescription: 'A fractured ice shelf catches pale turquoise light.' },
    { id: 'shop-banner-solstice', type: 'Banner', name: 'Solar Solstice', value: 'solstice', slot: 'banner', shopPrice: 3300, shopDescription: 'A monumental gold sun rises through layered cloud.' },
    { id: 'shop-banner-jade', type: 'Banner', name: 'Jade Dynasty', value: 'jade', slot: 'banner', shopPrice: 3500, shopDescription: 'Emerald silk, carved-gold lines and a dragon-scale motif.' },
    { id: 'shop-banner-tempest', type: 'Banner', name: 'Thunderhead', value: 'tempest', slot: 'banner', shopPrice: 3000, shopDescription: 'A lightning-lit storm front with a dramatic silver-blue break.' },
    { id: 'shop-banner-prism', type: 'Banner', name: 'Prismatic Divide', value: 'prism', slot: 'banner', shopPrice: 4200, shopDescription: 'A sharp, iridescent fracture scatters colour across black glass.' },
    { id: 'shop-frame-sunforged', type: 'Frame', name: 'Sunforged Regalia', value: 'sunforged', slot: 'frame', shopPrice: 4200, shopDescription: 'Layered antique-gold rails, engraved corners and a warm inner glow.' },
    { id: 'shop-frame-moonstone', type: 'Frame', name: 'Moonstone Reliquary', value: 'moonstone', slot: 'frame', shopPrice: 3800, shopDescription: 'Pearlescent silver with a cool opal edge and dark inset.' },
    { id: 'shop-frame-phoenix', type: 'Frame', name: 'Phoenix Reborn', value: 'phoenix', slot: 'frame', shopPrice: 5600, shopDescription: 'A blazing copper crest with ember-lit feather details.' },
    { id: 'shop-frame-jade', type: 'Frame', name: 'Jade Dragonwork', value: 'jade', slot: 'frame', shopPrice: 4900, shopDescription: 'Deep green enamel, fine gold corners and a carved scale pattern.' },
    { id: 'shop-frame-prism', type: 'Frame', name: 'Fractureglass', value: 'prism', slot: 'frame', shopPrice: 6200, shopDescription: 'An angular, colour-splitting crystalline frame.' },
    { id: 'shop-badge-phoenix', type: 'Insignia', name: 'Ashwing Crest', value: '✹', slot: 'badge', shopPrice: 1250, shopDescription: 'A stylised phoenix sunburst for a career reborn.' },
    { id: 'shop-badge-compass', type: 'Insignia', name: 'Northstar Compass', value: '✥', slot: 'badge', shopPrice: 950, shopDescription: 'A four-point navigator mark with a precision-cut centre.' },
    { id: 'shop-badge-royal', type: 'Insignia', name: 'Sovereign Crest', value: '♛', slot: 'badge', shopPrice: 1800, shopDescription: 'A formal crown emblem with a dark enamel finish.' },
    { id: 'shop-badge-lotus', type: 'Insignia', name: 'Lotus Sigil', value: '❀', slot: 'badge', shopPrice: 1100, shopDescription: 'A soft floral seal inspired by a lotus in bloom.' },
    { id: 'shop-badge-quantum', type: 'Insignia', name: 'Quantum Knot', value: '⌬', slot: 'badge', shopPrice: 1650, shopDescription: 'An interlocking geometric mark with a futuristic silhouette.' },
    { id: 'shop-badge-sol', type: 'Insignia', name: 'Sol Invictus', value: '☼', slot: 'badge', shopPrice: 1450, shopDescription: 'A radiant solar insignia with a bold, symmetrical profile.' },
    { id: 'shop-aura-aurora', type: 'Aura', name: 'Aurora Veil', value: 'aurora', slot: 'aura', shopPrice: 5200, shopDescription: 'Northern lights ripple across the edges of your operator dossier.' },
    { id: 'shop-aura-phoenix', type: 'Aura', name: 'Phoenix Ascendant', value: 'phoenix', slot: 'aura', shopPrice: 7800, shopDescription: 'An ember halo and copper firelight frame your entire profile.' },
    { id: 'shop-aura-void', type: 'Aura', name: 'Event Horizon', value: 'void', slot: 'aura', shopPrice: 9800, shopDescription: 'A dark gravitational ring with a violet-black glow.' },
    { id: 'shop-aura-royal', type: 'Aura', name: 'Gilded Authority', value: 'royal', slot: 'aura', shopPrice: 6800, shopDescription: 'A restrained gold foil edge with engraved corner details.' },
    { id: 'shop-aura-tempest', type: 'Aura', name: 'Storm Crown', value: 'tempest', slot: 'aura', shopPrice: 6100, shopDescription: 'Electric arcs and cool stormlight illuminate the profile card.' },
    { id: 'shop-theme-abyss', type: 'Theme', name: 'Abyssal Archive', value: 'abyss', slot: 'siteTheme', shopPrice: 7800, shopDescription: 'An underwater command archive: deep ocean gradients, bioluminescent teal and submerged light shafts.' },
    { id: 'shop-theme-lotus', type: 'Theme', name: 'Lotus Afterglow', value: 'lotus', slot: 'siteTheme', shopPrice: 8600, shopDescription: 'A dusky botanical world of plum shadows, rose light and drifting petal geometry.' },
    { id: 'shop-theme-solar', type: 'Theme', name: 'Solar Dominion', value: 'solar', slot: 'siteTheme', shopPrice: 11200, shopDescription: 'A radiant ivory-and-gold interface with monumental sunburst geometry.' },
    { id: 'shop-theme-verdant', type: 'Theme', name: 'Emerald Observatory', value: 'verdant', slot: 'siteTheme', shopPrice: 9200, shopDescription: 'A forest-green observatory with jade glass, starlit foliage and brass details.' },
    { id: 'shop-theme-nocturne', type: 'Theme', name: 'Nocturne', value: 'nocturne', slot: 'siteTheme', shopPrice: 10500, shopDescription: 'A midnight-violet atmosphere with muted silver highlights and orbital lines.' },
    { id: 'shop-theme-prism', type: 'Theme', name: 'Prismatic Rift', value: 'prism', slot: 'siteTheme', shopPrice: 16800, shopDescription: 'A high-end fractured-spectrum theme: shifting iridescent colour against near-black glass.' },
    { id: 'shop-theme-wasteland', type: 'Theme', name: 'Wasteland Dusk', value: 'wasteland', slot: 'siteTheme', shopPrice: 6900, shopDescription: 'A cinematic rust-red desert world with dusty amber light and weathered surfaces.' },
    { id: 'shop-font-serif', type: 'Typography', name: 'Art Deco', value: 'artdeco', slot: 'typography', shopPrice: 1800, shopDescription: 'Tall geometric lettering with a refined, early-modern character.' },
    { id: 'shop-font-futurist', type: 'Typography', name: 'Futurist', value: 'futurist', slot: 'typography', shopPrice: 2100, shopDescription: 'Wide-spaced technical lettering with a clean sci-fi feel.' },
    { id: 'shop-font-fieldmanual', type: 'Typography', name: 'Field Manual', value: 'fieldmanual', slot: 'typography', shopPrice: 1450, shopDescription: 'A stamped operational type style with compact labels and strong headings.' },
    { id: 'shop-layout-cinematic', type: 'Layout', name: 'Cinematic Dossier', value: 'cinematic', slot: 'layout', shopPrice: 4800, shopDescription: 'A dramatic hero-led profile with a wide feature panel and oversized identity.' },
    { id: 'shop-layout-atlas', type: 'Layout', name: 'Atlas Board', value: 'atlas', slot: 'layout', shopPrice: 4100, shopDescription: 'An expedition-map arrangement with modular stat tiles and a broad identity strip.' },
    { id: 'shop-layout-orbital', type: 'Layout', name: 'Orbital Display', value: 'orbital', slot: 'layout', shopPrice: 5900, shopDescription: 'A circular, space-age showcase arrangement for your operator record.' }
];
const HERO_MASTERY_THRESHOLDS = [0, 25, 60, 110, 180, 270, 380, 520, 700, 920];
const HERO_MASTERY_CHALLENGES = [
    { id: 'field-time', label: 'Play 5 matches', metric: 'matches', target: 5, xp: 5, credits: 2 },
    { id: 'first-specialist', label: 'Win 3 matches', metric: 'wins', target: 3, xp: 8, credits: 4 },
    { id: 'spotlight', label: 'Earn 2 POTG or MVP awards', metric: 'spotlight', target: 2, xp: 10, credits: 5 }
];
const QUESTLINES = [
    { id: 'career-foundation', title: 'A Place on the Board', description: 'Build a dependable career record.', stages: [
            { label: 'Complete 5 matches', metric: 'matches', target: 5, xp: 6, credits: 4 },
            { label: 'Complete 10 contracts', metric: 'contractsCompleted', target: 10, xp: 10, credits: 7 },
            { label: 'Clear 5 operations', metric: 'operationsCompleted', target: 5, xp: 15, credits: 10 },
            { label: 'Archive a run with at least 10 matches', metric: 'longRuns', target: 1, xp: 20, credits: 14, secret: true }
        ] },
    { id: 'highlight-reel', title: 'Under the Spotlight', description: 'A career built on standout performances.', stages: [
            { label: 'Record a POTG', metric: 'potg', target: 1, xp: 6, credits: 4 },
            { label: 'Record 3 MVPs', metric: 'mvp', target: 3, xp: 10, credits: 7 },
            { label: 'Record 10 combined POTG or MVP accolades', metric: 'spotlight', target: 10, xp: 18, credits: 12 },
            { label: 'Earn 10 S-grade match reports', metric: 'sGrades', target: 10, xp: 25, credits: 18, secret: true }
        ] },
    { id: 'wide-deployment-line', title: 'Across the Roster', description: 'Get comfortable moving between heroes and roles.', stages: [
            { label: 'Play 5 different heroes', metric: 'uniqueHeroes', target: 5, xp: 6, credits: 4 },
            { label: 'Play all three roles', metric: 'uniqueRoles', target: 3, xp: 10, credits: 7 },
            { label: 'Play 15 different heroes', metric: 'uniqueHeroes', target: 15, xp: 18, credits: 12 },
            { label: 'Reach mastery level 5 with any hero', metric: 'masteryFive', target: 1, xp: 24, credits: 18, secret: true }
        ] },
    { id: 'wanted-archive', title: 'Names on the List', description: 'Follow the bounty trail and clean up the board.', stages: [
            { label: 'Clear 3 bounties', metric: 'bountiesCompleted', target: 3, xp: 7, credits: 5 },
            { label: 'Clear 10 bounties', metric: 'bountiesCompleted', target: 10, xp: 13, credits: 9 },
            { label: 'Clear 25 bounties', metric: 'bountiesCompleted', target: 25, xp: 22, credits: 15 },
            { label: 'Clear 50 bounties', metric: 'bountiesCompleted', target: 50, xp: 30, credits: 22, secret: true }
        ] }
];
function normalizeExtendedState() {
    if (!Array.isArray(state.newUnlocks))
        state.newUnlocks = [];
    if (!state.profile || typeof state.profile !== 'object')
        state.profile = {};
    state.profile = { badge: 'OW', accent: 'amber', frame: 'field', backdrop: 'grid', avatarStyle: 'standard', motto: 'Ready when called', displayName: 'Operator', avatarHero: '', avatarData: '', banner: 'field', bannerData: '', typography: 'system', layout: 'dossier', siteTheme: 'field', aura: 'none', favouriteHeroes: [], featuredAchievements: [], showcaseStats: ['matches', 'winRate', 'wins', 'operations'], ...state.profile };
    if (!['field', 'abyss', 'lotus', 'solar', 'verdant', 'nocturne', 'prism', 'wasteland'].includes(state.profile.siteTheme))
        state.profile.siteTheme = 'field';
    if (!['none', 'aurora', 'phoenix', 'void', 'royal', 'tempest'].includes(state.profile.aura))
        state.profile.aura = 'none';
    if (!['standard', 'etched', 'command', 'legend', 'noir', 'holographic', 'glitch'].includes(state.profile.avatarStyle))
        state.profile.avatarStyle = 'standard';
    if (!Array.isArray(state.profile.favouriteHeroes))
        state.profile.favouriteHeroes = [];
    state.profile.favouriteHeroes = state.profile.favouriteHeroes.filter(name => HEROES.some(h => h.name === name)).slice(0, 3);
    if (!Array.isArray(state.profile.featuredAchievements))
        state.profile.featuredAchievements = [];
    state.profile.featuredAchievements = state.profile.featuredAchievements.filter(id => ACHIEVEMENTS.some(a => a.id === id && state.achievements.includes(id))).slice(0, 3);
    if (!Array.isArray(state.profile.showcaseStats))
        state.profile.showcaseStats = ['matches', 'winRate', 'wins', 'operations'];
    const validShowcaseStats = ['matches', 'wins', 'winRate', 'operations', 'contracts', 'potg', 'mvp', 'achievements', 'rank', 'credits'];
    state.profile.showcaseStats = state.profile.showcaseStats.filter((key, index, array) => validShowcaseStats.includes(key) && array.indexOf(key) === index).slice(0, 4);
    if (!Array.isArray(state.cosmeticsUnlocked))
        state.cosmeticsUnlocked = [];
    for (const item of COSMETIC_CATALOG) {
        const isSelected = state.profile[item.slot] === item.value;
        if ((item.default || isSelected) && !state.cosmeticsUnlocked.includes(item.id))
            state.cosmeticsUnlocked.push(item.id);
    }
    if (!Array.isArray(state.heroMasteryRewardsClaimed))
        state.heroMasteryRewardsClaimed = [];
    if (!Array.isArray(state.heroMasteryChallengeClaims)) {
        state.heroMasteryChallengeClaims = [];
        for (const hero of HEROES) {
            const stats = heroMasteryStats(hero.name);
            for (const challenge of HERO_MASTERY_CHALLENGES) {
                if (stats[challenge.metric] >= challenge.target)
                    state.heroMasteryChallengeClaims.push(`${slug(hero.name)}:${challenge.id}`);
            }
        }
    }
    if (!Array.isArray(state.pinnedContracts))
        state.pinnedContracts = [];
    if (!Array.isArray(state.questlineClaims))
        state.questlineClaims = [];
    if (!Array.isArray(state.runHistory))
        state.runHistory = [];
    if (state.run && !state.run.modifier)
        state.run.modifier = { id: 'standard', name: 'Standard issue', description: 'No special rules.' };
    if (state.profile.avatarData && !/^data:image\/(jpeg|png|webp);base64,/.test(state.profile.avatarData))
        state.profile.avatarData = '';
    if (state.profile.bannerData && !/^data:image\/(jpeg|png|webp);base64,/.test(state.profile.bannerData))
        state.profile.bannerData = '';
}
function heroMasteryStats(heroName) {
    const records = state.results.filter(r => r.hero === heroName), wins = records.filter(r => r.won).length;
    const spotlight = records.filter(r => r.performance?.potg || r.performance?.mvp).length;
    const elims = records.reduce((n, r) => n + (r.performance?.eliminations || 0), 0);
    const finalBlows = records.reduce((n, r) => n + (r.performance?.finalBlows || 0), 0);
    const assists = records.reduce((n, r) => n + (r.performance?.assists || 0), 0);
    const potg = records.filter(r => r.performance?.potg).length, mvp = records.filter(r => r.performance?.mvp).length;
    const xp = records.length * 10 + wins * 5 + potg * 10 + mvp * 15 + Math.floor(elims / 4) + Math.floor(finalBlows / 2) + Math.floor(assists / 5);
    let level = 0;
    for (let i = 0; i < HERO_MASTERY_THRESHOLDS.length; i++)
        if (xp >= HERO_MASTERY_THRESHOLDS[i])
            level = i;
    const next = HERO_MASTERY_THRESHOLDS[Math.min(level + 1, HERO_MASTERY_THRESHOLDS.length - 1)] || xp;
    const current = HERO_MASTERY_THRESHOLDS[level] || 0;
    return { matches: records.length, wins, elims, finalBlows, assists, potg, mvp, spotlight, xp, level, next, current, progress: level >= 10 ? 100 : Math.max(0, Math.min(100, (xp - current) / Math.max(1, next - current) * 100)), last: records.length ? records[records.length - 1].at || 0 : 0 };
}
function heroMasterySummary() { const values = HEROES.map(h => ({ hero: h, stats: heroMasteryStats(h.name) })); return { values, played: values.filter(x => x.stats.matches > 0).length, mastered: values.filter(x => x.stats.level >= 4).length, totalXp: values.reduce((n, x) => n + x.stats.xp, 0), top: values.reduce((best, x) => x.stats.xp > best.stats.xp ? x : best, values[0]) }; }
function cosmeticUnlockContext() { const mastery = heroMasterySummary(); return { mastery, heroesAt5: mastery.values.filter(x => x.stats.level >= 4).length, heroesAt10: mastery.values.filter(x => x.stats.level >= 9).length }; }
function syncCosmetics(silent = false) {
    const before = new Set(state.cosmeticsUnlocked || []), ctx = cosmeticUnlockContext();
    for (const item of COSMETIC_CATALOG) {
        if (item.default || before.has(item.id))
            continue;
        if (item.test?.(state, ctx))
            state.cosmeticsUnlocked.push(item.id);
    }
    const newly = state.cosmeticsUnlocked.filter(id => !before.has(id));
    if (!silent)
        for (const id of newly) {
            markCollectionNew(id);
            const item = COSMETIC_CATALOG.find(c => c.id === id);
            if (item)
                pushMessage(`New cosmetic unlocked: ${item.name}.`);
        }
}
function runModifierOptions() {
    return [
        { id: 'standard', name: 'Standard issue', description: 'Play without extra rules or bonuses.' },
        { id: 'double-contract', name: 'Double contract', description: 'Completed contracts pay double XP and credits. Missed contracts cost 2 credits.' },
        { id: 'role-focus', name: 'Role focus', description: 'Choose a role. Wins with that role earn +4 XP and +2 credits.' },
        { id: 'random-deployment', name: 'Random deployment', description: 'The eligible hero is assigned at random when you accept a contract.' },
        { id: 'no-repeat', name: 'No repeat deployments', description: 'Do not use the same hero twice in a run until every eligible hero has been used.' },
        { id: 'bounty-heat', name: 'Bounty heat', description: 'Bounties pay double. Contract payouts are unchanged.' }
    ];
}
function currentRunModifier() { return state.run?.modifier || runModifierOptions()[0]; }
function getQuestlineValue(metric) {
    const results = state.results || [];
    switch (metric) {
        case 'matches': return state.matches;
        case 'contractsCompleted': return state.contractsCompleted;
        case 'operationsCompleted': return state.operationsCompleted;
        case 'longRuns': return state.runHistory.filter(r => (r.matches || 0) >= 10).length;
        case 'potg': return results.filter(r => r.performance?.potg).length;
        case 'mvp': return results.filter(r => r.performance?.mvp).length;
        case 'spotlight': return results.filter(r => r.performance?.potg || r.performance?.mvp).length;
        case 'sGrades': return results.filter(r => r.grade === 'S').length;
        case 'uniqueHeroes': return new Set(results.map(r => r.hero)).size;
        case 'uniqueRoles': return new Set(results.map(r => r.role).filter(Boolean)).size;
        case 'masteryFive': return heroMasterySummary().mastered > 0 ? 1 : 0;
        case 'bountiesCompleted': return state.bountiesCompleted;
        default: return 0;
    }
}
function processQuestlines() {
    if (!Array.isArray(state.questlineClaims))
        state.questlineClaims = [];
    for (const line of QUESTLINES) {
        for (let i = 0; i < line.stages.length; i++) {
            const stage = line.stages[i], key = `${line.id}:${i}`;
            if (state.questlineClaims.includes(key))
                continue;
            if (getQuestlineValue(stage.metric) < stage.target)
                break;
            state.questlineClaims.push(key);
            state.points += stage.xp;
            state.credits += stage.credits;
            if (state.run) {
                state.run.xp += stage.xp;
                state.run.credits += stage.credits;
            }
            pushMessage(`Questline stage complete: ${line.title}, ${stage.label} (+${stage.xp} XP, +${stage.credits} credits)`);
        }
    }
}
function renderQuestlines() {
    if (!$('questlineList'))
        return;
    $('questlineList').innerHTML = QUESTLINES.map(line => {
        const done = line.stages.filter((_, i) => state.questlineClaims.includes(`${line.id}:${i}`)).length;
        return `<article class="questline"><div class="questline-head"><b>${escapeHTML(line.title)}</b><span class="small-muted">${done}/${line.stages.length} stages</span></div><p class="small-muted">${escapeHTML(line.description)}</p><div class="progress"><div class="progress-fill" style="width:${done / line.stages.length * 100}%"></div></div>${line.stages.map((stage, index) => { const complete = state.questlineClaims.includes(`${line.id}:${index}`), visible = index === 0 || state.questlineClaims.includes(`${line.id}:${index - 1}`) || complete; const current = getQuestlineValue(stage.metric); return `<div class="questline-stage ${complete ? 'complete' : ''} ${stage.secret && !visible ? 'secret' : ''}"><div><b>${complete ? '✓ ' : ''}${visible ? escapeHTML(stage.label) : '???'}</b><br><small>${complete ? 'Completed' : visible ? `${Math.min(stage.target, current)} / ${stage.target}` : 'Hidden objective'}</small></div><span>${complete ? 'Claimed' : visible ? `+${stage.xp} XP` : '—'}</span></div>`; }).join('')}</article>`;
    }).join('');
}
const HERO_PORTRAITS = {
    'Ana': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/985b06beae46b7ba3ca87d1512d0fc62ca7f206ceca58ef16fc44d43a1cc84ed.png',
    'Anran': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/2c38b41d79a1ce9a08b9ad8eb7edf3ff819bd448af16a5815be8c7fdb7203aa0.png',
    'Ashe': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/4076bbaa2eb52a0bfe612434071e56e7702d5454473dbbea2f9e392a9d997a94.png',
    'Baptiste': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/d4e6f1ca45d9f88fa89260787397f141a6f007b14e5b26698883b6a17bab9680.png',
    'Bastion': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/4ede795c2a681aaccfa72d0c901cba0cb8a2c292fd6a97b2ba9faed161c2d184.png',
    'Brigitte': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/795fba91376d87d441a7f359ae12a3175dfa95825ccc4414cc6b95b129fc4cb0.png',
    'Cassidy': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/9240cd64cc8ef58df9acbf55204ab1b5d8578f743fda5931f0dbccbd75ab841b.png',
    'D.Mon': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/a46c60b8562fdbd0b8308396d0808f7606fba208bc67cccf3f82fe56d2c73b9d.png',
    'Doctrine': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/2492a15c575c12314907d0d77501ec337b4d56796bc7f03e5dfb50d415612bae.png',
    'Domina': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/1161c112292c56c052c0ae711792fcde06e3251b98bc9709e582dd7585b5dcd6.png',
    'Doomfist': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/ff5c54f43ad253c7faeda9c4ed31d42582ea6b19205d197866f3dd0c0aa14c16.png',
    'D.Va': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/df5a5532862d9292634fb3dc0e51a4705aa601de65e5e815513ccc663d84de56.png',
    'Echo': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/d4f2d5b0c2b7e82d61353186c5f23152ccba9d3569b50839aa580dca3e9114ba.png',
    'Emre': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/c51e2f698138861c0e3b6cfab3c3ca9d67fd709be175e7c397aa6f2649712a30.png',
    'Freja': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/811963897c352d9f178bec882d94bd0281074feee7c429c5145b6b8ea8ebe862.png',
    'Genji': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/156b12c20b1aea872c1eeb5bb37a7de1047b2ab30ecefd0663a8925badde1ea8.png',
    'Hanzo': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/78b61c3e806fb26b02b8980fba62189155074fc15bd865b0883268e546030be5.png',
    'Hazard': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/ca48b96dbae6ea7f58ce8a5e73513c8c62b1685bdbf258020fb78bb21a008b5f.png',
    'Illari': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/ce42d1455e03e79f321345fea84b27a8918b5db8bd7ab9b2ca9e569606ede9e4.png',
    'Jetpack Cat': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/03a184cd0de27091e0099ac22635ad9615a8f6997881a5c25cc5f2444764f729.png',
    'Junker Queen': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/06eeecb359f311f43a8f5121d4f9f3a93c565d70b30e94ef543c05596c9a39dc.png',
    'Junkrat': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/7660b9fc6f25f30858fdd8797fe0d52b2306f1e78fef99843f58a274e69af046.png',
    'Juno': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/c0167d251e57b0aa2b1e16c37d87f0e7c77263db9dd0503d77b5f2589bf3e4a0.png',
    'Kiriko': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/408603fe037e8576078eaac5eab2fb251489ced4003b11f5f522776d43d0b83d.png',
    'Lifeweaver': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/3376515cebed0904012e67e956f6d1b9c12e03da642845eeaf787b7e4c7b339d.png',
    'Lúcio': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/040bb13f5123ab93faad2f95627ba184608aef4b2469a4d3003859c7087df044.png',
    'Mauga': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/33d39bb439c08975197fc52eff4874716839711b5356c4fdc174f9c24bac1d0e.png',
    'Mei': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/4a55ced3bd597fb08e0fde9dc007f8543ac616ba98ca3db9b0e4d871a8ae17f8.png',
    'Mercy': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/3bfb8bd8ec827e53d870f1238ab73d8aa1f5dbfbcfaaf7f96ffcd35b5c6102ab.png',
    'Mizuki': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/a9733c2367e0cbd70b9316fd2e1e17028653ec56d0051ea6ff098531dc4f99fc.png',
    'Moira': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/f48f8485056d5d00dad195859188d23e50f7126b8b08b5646f46ef1b42f5e1de.png',
    'Orisa': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/a73958a28551f5254f3ab3f97c5f5f8d698a95c0b6a515d1a2b1caac169205a6.png',
    'Pharah': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/60ac2d5de4a6d34644d8872233da402f1436c87f804bb11a21661bb30bf4a51f.png',
    'Ramattra': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/ddef7c9fb8ce4256e8508196b486f81950efe7aaa6cf27fec4668beb4cd15774.png',
    'Reaper': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/dc6ff07ac790c00dc95a40882449617bb6e0e38906b353a630cffe0c815270a9.png',
    'Reinhardt': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/551fbe070c16fdfcc17f7f1de63af22c53e7d2f1340fc2f3172441504527bc4e.png',
    'Roadhog': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/89ddf07e4b619ed96169042e296a1b8856d102746f35add88284b44a9a5a6a03.png',
    'Shion': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/070481cf871590a2b45a51d1335f9fe3d65eb4e4d361ecdd998b34fae2ed65d5.png',
    'Sierra': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/4bfd3d8b95844231115cb5bf4db03344c71bc3e865189c52403b2dc51438e63a.png',
    'Sigma': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/a4c032fa466c9a6d9c6974747635d7ef910027f91cd58892af0c899db565f92d.png',
    'Sojourn': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/82b8c1b8765dcb9a0ba16e343c3516bf324c771ac81e9878473280216e70a889.png',
    'Soldier: 76': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/c93b5f0a528c40473188f77cc2a267aee7d5b6cf5c9e104105d634b4388674e2.png',
    'Sombra': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/47727b02a16e3bd7b2447d86ae1edf11587bc320b2aecb4f2f16a7ca4ad4e8a0.png',
    'Symmetra': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/ebec57e8bd68b3d4383edfeb34f8f52dd0b94a6467d594c2fee722e8a97c32aa.png',
    'Torbjörn': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/ce17118cedc29b0d2ac1e059666bed36b9531c85079b0b894bb402d12c917ba9.png',
    'Tracer': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/4504f6f15cb3feaa92ecd38e01dcf751cb5abdac2e0bb52d0555727e53277502.png',
    'Vendetta': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/cf8ffb52b6f315546d5e94e9d6defad5a2c570798776956de23f47536f9529da.png',
    'Venture': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/dcab9123f5f55df22e54d4e797de43c71b917e0149dd059a7fd6136f48464cd0.png',
    'Widowmaker': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/6e4702b45f196aaf51555cf57327322721f45458b17f5f0643ed008a88378259.png',
    'Winston': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/46a10db3aa908c590ddc4e7606376a88143d1f1306ecfbea043263040f9529a5.png',
    'Wrecking Ball': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/9ef1d58867136e0b26f928d896000b9dab216118f6e2f59e53f2e975e1e27afa.png',
    'Wuyang': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/4959500b495b35c0908be2abda56b53f2601b2c5cc39a1cfde8df1bffd38d66d.png',
    'Zarya': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/9b6f63cc66ddf9d5e0862173c733cc0d2e574c5c89357798d91b93b2f95a7080.png',
    'Zenyatta': 'https://d15f34w2p8l1cc.cloudfront.net/overwatch/7d1546b1541a8afc39353f9337a408d6275a141b0432b7e560ef61579996b0fc.png'
};
function renderProfile() {
    normalizeExtendedState();
    const p = state.profile, rank = rankData(), owned = new Set(state.cosmeticsUnlocked);
    const setOptions = (id, type, slot, current) => { const select = $(id); if (!select)
        return; const items = COSMETIC_CATALOG.filter(item => item.slot === slot && owned.has(item.id)); const fallback = slot === 'siteTheme' ? [{ value: 'field', name: 'Field Office, Default' }] : slot === 'aura' ? [{ value: 'none', name: 'No aura' }] : []; const all = [...fallback, ...items.filter(item => !fallback.some(entry => entry.value === item.value))]; select.innerHTML = all.map(item => `<option value="${escapeHTML(item.value)}" ${item.value === current ? 'selected' : ''}>${escapeHTML(item.name)}</option>`).join(''); };
    const heroPortrait = !p.avatarData && p.avatarHero ? HERO_PORTRAITS[p.avatarHero] : null;
    const avatarContent = p.avatarData ? `<img src="${p.avatarData}" alt="Custom operator portrait">` : heroPortrait ? `<img data-hero-portrait src="${heroPortrait}" alt="${escapeHTML(p.avatarHero)} portrait" loading="eager">` : escapeHTML(p.badge);
    $('profileAvatar').innerHTML = avatarContent;
    $('profileAvatar').dataset.frame = p.frame;
    $('profileAvatar').dataset.backdrop = p.backdrop;
    $('profileAvatar').dataset.avatarStyle = p.avatarStyle || 'standard';
    const heroPortraitImage = $('profileAvatar').querySelector('[data-hero-portrait]');
    if (heroPortraitImage)
        heroPortraitImage.addEventListener('error', () => { heroPortraitImage.remove(); $('profileAvatar').textContent = initialsFor(p.avatarHero || p.badge); });
    $('profileBanner').dataset.banner = p.banner || 'field';
    if (p.bannerData)
        $('profileBanner').style.backgroundImage = `url("${p.bannerData}")`;
    else
        $('profileBanner').style.backgroundImage = '';
    $('profileCard').className = `profile-card layout-${p.layout || 'dossier'}`;
    $('profileCard').dataset.aura = p.aura || 'none';
    $('profileCard').dataset.backdrop = p.backdrop || 'grid';
    $('profileSheet').dataset.layout = p.layout || 'dossier';
    $('profileDisplayName').textContent = p.displayName || 'Operator';
    $('profileCallsign').textContent = (state.title || 'Rookie');
    $('profileMottoText').textContent = p.motto || 'No motto set';
    $('profileBio').textContent = `${rank.current.name}, ${state.matches} matches, ${state.contractsCompleted} contracts completed`;
    $('profileBadges').innerHTML = `<span class="profile-badge">${escapeHTML(p.badge)}</span><span class="profile-badge">${escapeHTML(rank.current.name)}</span><span class="profile-badge">Run ${state.run?.number || 1}</span>`;
    const metricOptions = { matches: ['Matches', state.matches], wins: ['Wins', state.wins], winRate: ['Win rate', state.matches ? `${Math.round(state.wins / state.matches * 100)}%` : '—'], operations: ['Operations', state.operationsCompleted], contracts: ['Contracts', state.contractsCompleted], potg: ['POTGs', state.results.filter(r => r.performance?.potg).length], mvp: ['MVPs', state.results.filter(r => r.performance?.mvp).length], achievements: ['Achievements', state.achievements.length], rank: ['Rank', rank.current.name], credits: ['Credits', state.credits] };
    $('profileShowcaseStats').innerHTML = (p.showcaseStats || []).slice(0, 4).map(key => { const item = metricOptions[key]; return item ? `<div class="profile-showcase-stat"><strong>${escapeHTML(item[1])}</strong><span>${escapeHTML(item[0])}</span></div>` : ''; }).join('') || '<div class="empty">Select statistics to showcase.</div>';
    $('profileStatPicker').innerHTML = Object.entries(metricOptions).map(([key, item]) => `<button type="button" class="profile-pick ${(p.showcaseStats || []).includes(key) ? 'active' : ''}" data-profile-stat="${key}" aria-pressed="${(p.showcaseStats || []).includes(key)}">${escapeHTML(item[0])}</button>`).join('');
    const favs = p.favouriteHeroes || [];
    $('profileFavouriteDisplay').innerHTML = favs.length ? favs.map(name => { const h = HEROES.find(x => x.name === name); const stats = heroMasteryStats(name); return `<div class="profile-fav active"><b>${escapeHTML(name)}</b><span>${h?.role || ''}, Mastery ${stats.level}</span></div>`; }).join('') : '<span class="small-muted">Choose up to three heroes below.</span>';
    const featured = (p.featuredAchievements || []).filter(id => state.achievements.includes(id));
    $('profileAchievementDisplay').innerHTML = featured.length ? featured.map(id => { const a = ACHIEVEMENTS.find(x => x.id === id); return `<div class="profile-fav active"><b>${escapeHTML(a?.name || 'Achievement')}</b><span>${escapeHTML(a?.category || 'Career')}</span></div>`; }).join('') : '<span class="small-muted">Feature up to three earned achievements.</span>';
    const records = [['Best streak', state.bestStreak], ['Best run XP', state.bestRunXp], ['Longest run', Math.max(0, ...state.runHistory.map(r => r.matches || 0))], ['Hero mastery', heroMasterySummary().mastered]];
    $('profileRecordDisplay').innerHTML = records.map(([label, value]) => `<div class="profile-showcase-stat"><strong>${value}</strong><span>${label}</span></div>`).join('');
    $('profileDisplayInput').value = p.displayName || 'Operator';
    $('profileMottoInput').value = p.motto || '';
    $('profileTitleInput').innerHTML = state.unlockedTitles.map(t => `<option value="${escapeHTML(t)}" ${state.title === t ? 'selected' : ''}>${escapeHTML(t)}</option>`).join('');
    setOptions('profileInsigniaInput', 'Insignia', 'badge', p.badge);
    setOptions('profileAccentInput', 'Accent', 'accent', p.accent);
    setOptions('profileAvatarStyleInput', 'Portrait style', 'avatarStyle', p.avatarStyle || 'standard');
    setOptions('profileFrameInput', 'Frame', 'frame', p.frame);
    setOptions('profileBackdropInput', 'Background', 'backdrop', p.backdrop);
    setOptions('profileBannerInput', 'Banner', 'banner', p.banner || 'field');
    setOptions('profileTypographyInput', 'Typography', 'typography', p.typography || 'system');
    setOptions('profileLayoutInput', 'Layout', 'layout', p.layout || 'dossier');
    setOptions('profileSiteThemeInput', 'Website theme', 'siteTheme', p.siteTheme || 'field');
    setOptions('profileAuraInput', 'Profile aura', 'aura', p.aura || 'none');
    $('profileHeroInput').innerHTML = `<option value="">Use insignia</option>` + HEROES.map(h => `<option value="${escapeHTML(h.name)}" ${p.avatarHero === h.name ? 'selected' : ''}>${escapeHTML(h.name)}, ${h.role}</option>`).join('');
    $('favouriteHeroCount').textContent = `${favs.length} / 3`;
    const favQuery = ($('favouriteHeroSearch')?.value || '').toLowerCase();
    $('favouriteHeroPicker').innerHTML = HEROES.filter(h => !favQuery || h.name.toLowerCase().includes(favQuery) || h.role.toLowerCase().includes(favQuery)).map(h => `<button type="button" class="profile-pick ${favs.includes(h.name) ? 'active' : ''}" data-favourite-hero="${escapeHTML(h.name)}" title="${escapeHTML(h.role)}">${escapeHTML(h.name)}</button>`).join('');
    const featuredIds = state.profile.featuredAchievements || [];
    $('featuredAchievementCount').textContent = `${featuredIds.length} / 3`;
    $('featuredAchievementPicker').innerHTML = ACHIEVEMENTS.filter(a => state.achievements.includes(a.id)).slice(0, 120).map(a => `<button type="button" class="profile-pick ${featuredIds.includes(a.id) ? 'active' : ''}" data-feature-achievement="${escapeHTML(a.id)}" title="${escapeHTML(a.description)}">${escapeHTML(a.name)}</button>`).join('') || '<div class="empty">Earn an achievement to feature it here.</div>';
    document.documentElement.dataset.accent = p.accent || 'amber';
    document.documentElement.dataset.font = p.typography || 'system';
    document.documentElement.dataset.layout = p.layout || 'dossier';
    document.documentElement.dataset.cosmeticTheme = liveThemePreviewId ? (COSMETIC_CATALOG.find(item => item.id === liveThemePreviewId)?.value || p.siteTheme || 'field') : (p.siteTheme || 'field');
}
function initialsFor(value) { return String(value || 'OW').split(/\s+/).map(part => part[0]).join('').slice(0, 3).toUpperCase(); }
function processHeroMasteryChallenges() {
    for (const hero of HEROES) {
        const stats = heroMasteryStats(hero.name);
        for (const challenge of HERO_MASTERY_CHALLENGES) {
            const key = `${slug(hero.name)}:${challenge.id}`;
            if (state.heroMasteryChallengeClaims.includes(key) || stats[challenge.metric] < challenge.target)
                continue;
            state.heroMasteryChallengeClaims.push(key);
            state.points += challenge.xp;
            state.credits += challenge.credits;
            if (state.run) {
                state.run.xp += challenge.xp;
                state.run.credits += challenge.credits;
            }
            pushMessage(`${hero.name}: ${challenge.label} completed (+${challenge.xp} XP / +${challenge.credits} credits).`);
        }
    }
}
function renderHeroMastery() {
    const summary = heroMasterySummary();
    $('masteryHeroCount').textContent = `${summary.played} of ${HEROES.length} played`;
    $('masterySummary').innerHTML = `<div class="metric"><div class="metric-label">Heroes played</div><div class="metric-value">${summary.played} / ${HEROES.length}</div></div><div class="metric"><div class="metric-label">Mastered heroes</div><div class="metric-value">${summary.mastered}</div></div><div class="metric"><div class="metric-label">Mastery XP</div><div class="metric-value">${summary.totalXp.toLocaleString()}</div></div><div class="metric"><div class="metric-label">Top hero</div><div class="metric-value">${summary.top.stats.matches ? escapeHTML(summary.top.hero.name) : '—'}</div></div>`;
    const query = ($('masterySearch')?.value || '').toLowerCase(), role = document.querySelector('[data-mastery-role].active')?.dataset.masteryRole || 'All', sort = $('masterySort')?.value || 'level';
    let values = summary.values.filter(x => (role === 'All' || x.hero.role === role) && (!query || x.hero.name.toLowerCase().includes(query)));
    values.sort((a, b) => sort === 'name' ? a.hero.name.localeCompare(b.hero.name) : sort === 'matches' ? b.stats.matches - a.stats.matches || a.hero.name.localeCompare(b.hero.name) : sort === 'recent' ? b.stats.last - a.stats.last : b.stats.xp - a.stats.xp || a.hero.name.localeCompare(b.hero.name));
    $('heroMasteryGrid').innerHTML = values.map(({ hero, stats }) => { const challenges = HERO_MASTERY_CHALLENGES.map(challenge => { const done = state.heroMasteryChallengeClaims.includes(`${slug(hero.name)}:${challenge.id}`), current = Math.min(challenge.target, stats[challenge.metric]); return `<div class="mastery-challenge ${done ? 'done' : ''}"><span>${done ? '✓ ' : ''}${escapeHTML(challenge.label)}</span><small>${done ? 'Complete' : `${current}/${challenge.target}`}, +${challenge.xp} XP</small></div>`; }).join(''); return `<article class="hero-mastery-card"><div class="hero-mastery-head"><b>${escapeHTML(hero.name)}</b><span class="mastery-level">${stats.matches ? `Level ${stats.level + 1}` : 'Unplayed'}</span></div><div class="mastery-role">${hero.role}</div><div class="progress" style="margin-top:9px"><div class="progress-fill" style="width:${stats.progress}%"></div></div><div class="mastery-xp"><span>${stats.xp.toLocaleString()} mastery XP</span><span>${stats.level >= 9 ? 'Max' : `${Math.round(stats.progress)}%`}</span></div><div class="mastery-card-stats"><span>${stats.matches} played</span><span>${stats.wins} wins</span><span>${stats.spotlight} spotlight</span></div><div class="mastery-challenges">${challenges}</div>${stats.level >= 4 ? '<div class="mastery-reward-note">Level 5 reward earned</div>' : ''}</article>`; }).join('');
}
function renderCollection() {
    const owned = new Set(state.cosmeticsUnlocked || []), filter = document.querySelector('[data-collection-filter].active')?.dataset.collectionFilter || 'All';
    const cosmeticItems = COSMETIC_CATALOG.map(item => ({ ...item, condition: item.shopPrice ? `Sold in the shop for ${item.shopPrice} credits` : item.condition, owned: owned.has(item.id), cosmetic: true }));
    const titleItems = (state.unlockedTitles || []).map(title => ({ id: `title-${slug(title)}`, type: 'Callsign', name: title, value: title, condition: 'Career reward', owned: true, equipTitle: title }));
    const commendationItems = RANK_REWARDS.filter(item => state.rankRewardsClaimed.includes(item.id)).map(item => ({ id: `commendation-${item.id}`, type: 'Special', name: `${item.rank} commendation`, condition: `${item.credits} credits, ${item.title} callsign`, owned: true }));
    const masteryItems = (state.heroMasteryRewardsClaimed || []).map(key => { const parts = key.split(':'), level = Number(parts.pop()), heroName = HEROES.find(h => slug(h.name) === parts.join(':'))?.name || parts.join(':'); return { id: `mastery-award-${key}`, type: 'Special', name: `${heroName}, Mastery ${level}`, hero: heroName, condition: 'Hero mastery reward', owned: true }; });
    const achievementItems = ACHIEVEMENTS.filter(item => state.achievements.includes(item.id)).map(item => ({ id: `achievement-${item.id}`, type: 'Achievement', name: item.name, category: item.category, condition: item.description, owned: true }));
    const campaignItems = (state.unlockedTitles || []).includes('Campaign Finisher') ? [{ id: 'campaign-medal', type: 'Special', name: 'Campaign finisher medal', condition: 'Completed an eight-operation campaign', owned: true }] : [];
    const allItems = [...cosmeticItems, ...titleItems, ...commendationItems, ...masteryItems, ...achievementItems, ...campaignItems];
    const newSet = new Set(state.newUnlocks || []);
    const items = allItems.filter(item => filter === 'All' || (filter === 'New' ? newSet.has(item.id) : item.type === filter));
    const unlockedCount = allItems.filter(item => item.owned).length, newCount = allItems.filter(item => newSet.has(item.id) && item.owned).length;
    $('collectionCount').textContent = `${unlockedCount} items, ${newCount} new`;
    updateCollectionNewIndicators();
    $('collectionGrid').innerHTML = items.map(item => {
        const isOwned = !!item.owned, isNew = isOwned && newSet.has(item.id);
        const action = item.equipTitle ? `<button class="btn btn-small" type="button" data-equip-title="${escapeHTML(item.equipTitle)}">${state.title === item.equipTitle ? 'Equipped' : 'Equip'}</button>` : item.cosmetic ? `${isOwned ? `<button class="btn btn-small" type="button" data-equip-cosmetic="${escapeHTML(item.id)}">Equip</button>` : item.shopPrice ? `<button class="btn btn-small" type="button" data-visit-shop-cosmetic="${escapeHTML(item.id)}">View in shop</button>` : `<button class="btn btn-small" type="button" disabled>Locked</button>`}<button class="btn btn-small btn-quiet" type="button" data-preview-cosmetic="${escapeHTML(item.id)}">Preview</button>` : `<button class="btn btn-small" type="button" disabled>Collected</button>`;
        return `<article class="collectible ${isOwned ? 'owned' : 'locked'} ${isNew ? 'is-new' : ''}" data-collectible-id="${escapeHTML(item.id)}"><div class="collectible-preview">${collectionItemPreview(item)}</div><div class="collectible-meta"><span class="collectible-type">${escapeHTML(item.type)}</span>${isNew ? '<span class="collectible-new">New</span>' : ''}</div><div class="collectible-name">${escapeHTML(item.name)}</div><div class="collectible-condition">${isOwned ? 'Unlocked' : escapeHTML(item.condition || 'Not yet earned')}</div><div class="collectible-actions">${action}${isNew ? `<button class="btn btn-small btn-quiet" type="button" data-mark-collection-seen="${escapeHTML(item.id)}">Mark viewed</button>` : ''}</div></article>`;
    }).join('') || `<div class="empty">${filter === 'New' ? 'No new unlocks. New rewards will appear here as you earn them.' : 'Nothing in this section yet.'}</div>`;
}
function equipCosmetic(id) {
    const item = COSMETIC_CATALOG.find(x => x.id === id);
    if (!item || !state.cosmeticsUnlocked.includes(id))
        return;
    state.profile[item.slot] = item.value;
    save();
    renderProfile();
    renderTop();
    toast(`${item.name} equipped.`);
}
function applyProfileImage(file, target) {
    if (!file)
        return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
        toast('Choose a PNG, JPG or WebP image.');
        return;
    }
    if (file.size > 5 * 1024 * 1024) {
        toast('Images must be smaller than 5 MB.');
        return;
    }
    const reader = new FileReader();
    reader.onload = () => { const image = new Image(); image.onload = () => { const max = target === 'avatarData' ? 320 : 1400, ratio = Math.min(1, max / Math.max(image.width, image.height)); const canvas = document.createElement('canvas'); canvas.width = Math.max(1, Math.round(image.width * ratio)); canvas.height = Math.max(1, Math.round(image.height * ratio)); const ctx = canvas.getContext('2d'); ctx.drawImage(image, 0, 0, canvas.width, canvas.height); const data = canvas.toDataURL('image/jpeg', .78); state.profile[target] = data; save(); renderProfile(); toast(target === 'avatarData' ? 'Portrait updated.' : 'Banner updated.'); }; image.onerror = () => toast('Could not read that image.'); image.src = String(reader.result); };
    reader.onerror = () => toast('Could not read that image.');
    reader.readAsDataURL(file);
}
function grantHeroMasteryRewards() {
    for (const hero of HEROES) {
        const m = heroMasteryStats(hero.name);
        for (const level of [5, 10]) {
            const key = `${slug(hero.name)}:${level}`;
            if (m.level + 1 < level || state.heroMasteryRewardsClaimed.includes(key))
                continue;
            state.heroMasteryRewardsClaimed.push(key);
            markCollectionNew(`mastery-award-${key}`);
            const xp = level === 5 ? 5 : 10, credits = level === 5 ? 4 : 8;
            state.points += xp;
            state.credits += credits;
            if (state.run) {
                state.run.xp += xp;
                state.run.credits += credits;
            }
            pushMessage(`${hero.name} mastery level ${level} reward: +${xp} XP / +${credits} credits.`);
        }
    }
}
function pinContract(index) { const contract = state.board[index]; if (!contract)
    return; state.pinnedContracts = state.pinnedContracts || []; const exists = state.pinnedContracts.includes(contract.id); if (exists)
    state.pinnedContracts = state.pinnedContracts.filter(id => id !== contract.id);
else
    state.pinnedContracts.push(contract.id); save(); renderBoard(); toast(exists ? 'Contract unpinned.' : 'Contract pinned. It will stay on the board when offers refresh.'); }
function chooseOperationBranch(id) { const op = state.operation; if (!op?.branchOptions || op.branchChoice)
    return; const choice = op.branchOptions.find(option => option.id === id); if (!choice)
    return; op.branchChoice = id; op.steps = choice.steps.map(step => ({ ...step, done: false })); op.progress = 0; save(); renderOperations(); toast(`${choice.title} selected.`); }
function replaceOffer(index) { const offer = state.board[index]; if (offer && (state.pinnedContracts || []).includes(offer.id)) {
    toast('Unpin this contract before replacing it.');
    return;
} if (state.phase !== 'board' || state.credits < 4)
    return; const old = state.board[index]; if (!old)
    return; state.credits -= 4; const keep = state.board.filter((_, i) => i !== index); buildBoard(keep); save(); renderAll(); toast(`${old.difficulty} offer replaced.`); }
const EXPANSION_VERSION = 24;
const CAREER_SLOTS_KEY = 'ow-contract-board-slots-v1';
const ACTIVE_SLOT_KEY = 'ow-contract-board-active-slot-v1';
let careerSlotsReady = false;
let ambienceContext = null;
let ambienceNodes = null;
const _freshStateV22 = freshState;
freshState = function () {
    const fresh = _freshStateV22();
    fresh.version = EXPANSION_VERSION;
    fresh.specialAwards = [];
    fresh.bonusObjectivesCompleted = 0;
    fresh.comboMatches = 0;
    fresh.linkedContracts = [];
    fresh.pendingLinkedContracts = [];
    fresh.activeLinkedContracts = [];
    fresh.linkedAutoPinIds = [];
    fresh.challengePackClaims = [];
    fresh.heroTrials = {};
    fresh.settings = { ...(fresh.settings || {}), sound: true, soundDefaultApplied: true, soundDefaultVersion: 2, ambience: false, ambienceVolume: .16, uiVolume: .75, theme: 'field', compact: false, reduceMotion: false };
    return fresh;
};
const _freshRunV22 = freshRun;
freshRun = function (...args) {
    const run = _freshRunV22(...args);
    run.map = { awaitingChoice: false, routeHistory: [], recoveryStops: 0, sideEncounter: null };
    run.pendingEvent = null;
    run.eventChallenge = null;
    run.eventHistory = [];
    run.eventsGenerated = 0;
    run.eventNextAt = 3;
    run.finale = null;
    run.bonusObjectivesCompleted = 0;
    run.comboMatches = 0;
    return run;
};
function normalizeExpansionState() {
    state.version = EXPANSION_VERSION;
    if (!Array.isArray(state.specialAwards))
        state.specialAwards = [];
    if (!Array.isArray(state.cosmeticSetClaims))
        state.cosmeticSetClaims = [];
    if (!state.profile || typeof state.profile !== 'object')
        state.profile = {};
    if (typeof state.profile.setEffect !== 'string')
        state.profile.setEffect = '';
    if (!Number.isFinite(state.bonusObjectivesCompleted))
        state.bonusObjectivesCompleted = 0;
    if (!Number.isFinite(state.comboMatches))
        state.comboMatches = 0;
    for (const key of ['linkedContracts', 'pendingLinkedContracts', 'activeLinkedContracts', 'linkedAutoPinIds', 'challengePackClaims'])
        if (!Array.isArray(state[key]))
            state[key] = [];
    if (!state.heroTrials || typeof state.heroTrials !== 'object')
        state.heroTrials = {};
    state.settings = { sound: true, ambience: false, ambienceVolume: .16, uiVolume: .75, theme: 'field', compact: false, reduceMotion: false, ...(state.settings || {}) };
    if (!state.settings.soundDefaultApplied) {
        state.settings.sound = true;
        state.settings.soundDefaultApplied = true;
    }
    if (!['field', 'midnight', 'ember', 'ice'].includes(state.settings.theme))
        state.settings.theme = 'field';
    state.settings.ambience = !!state.settings.ambience;
    state.settings.compact = !!state.settings.compact;
    state.settings.reduceMotion = !!state.settings.reduceMotion;
    state.settings.ambienceVolume = Math.max(0, Math.min(1, Number(state.settings.ambienceVolume) || 0));
    state.settings.uiVolume = Math.max(0, Math.min(1, Number(state.settings.uiVolume ?? .75)));
    if (state.run) {
        if (!state.run.map || typeof state.run.map !== 'object')
            state.run.map = { awaitingChoice: false, routeHistory: [], recoveryStops: 0, sideEncounter: null };
        state.run.map = { awaitingChoice: false, routeHistory: [], recoveryStops: 0, sideEncounter: null, ...state.run.map };
        if (!Array.isArray(state.run.map.routeHistory))
            state.run.map.routeHistory = [];
        if (!state.run.pendingEvent)
            state.run.pendingEvent = null;
        if (!state.run.eventChallenge)
            state.run.eventChallenge = null;
        if (!Array.isArray(state.run.eventHistory))
            state.run.eventHistory = [];
        if (!Number.isFinite(state.run.eventsGenerated))
            state.run.eventsGenerated = 0;
        if (!Number.isFinite(state.run.eventNextAt))
            state.run.eventNextAt = (state.run.matches || 0) + 3;
        if (!Number.isFinite(state.run.bonusObjectivesCompleted))
            state.run.bonusObjectivesCompleted = 0;
        if (!Number.isFinite(state.run.comboMatches))
            state.run.comboMatches = 0;
    }
    const validIds = new Set((state.board || []).map(c => c.id));
    state.linkedContracts = state.linkedContracts.filter(id => validIds.has(id));
    state.pinnedContracts = Array.isArray(state.pinnedContracts) ? state.pinnedContracts : [];
    for (const contract of state.board || [])
        if (!contract.bonus)
            attachContractBonus(contract);
    if (state.phase === 'hero' && state.contract && !state.contract.bonus)
        attachContractBonus(state.contract);
}
const _loadV22 = load;
load = function () {
    const loaded = _loadV22();
    if (loaded)
        normalizeExpansionState();
    return loaded;
};
const _saveV22 = save;
save = function () {
    _saveV22();
    if (careerSlotsReady)
        persistActiveCareerSlot();
};
function readCareerSlots() {
    try {
        const parsed = JSON.parse(localStorage.getItem(CAREER_SLOTS_KEY) || '[]');
        return Array.isArray(parsed) ? parsed : [];
    }
    catch {
        return [];
    }
}
function writeCareerSlots(slots) {
    try {
        localStorage.setItem(CAREER_SLOTS_KEY, JSON.stringify(slots));
        return true;
    }
    catch (error) {
        console.warn('Career slots could not be saved:', error);
        toast('Could not save career slots. Export a backup before continuing.', 'error');
        return false;
    }
}
function activeCareerSlotId() { return localStorage.getItem(ACTIVE_SLOT_KEY) || ''; }
function persistActiveCareerSlot() {
    if (!careerSlotsReady)
        return;
    const slots = readCareerSlots(), id = activeCareerSlotId(), active = slots.find(slot => slot.id === id);
    if (!active)
        return;
    active.data = localStorage.getItem(STORAGE_KEY) || JSON.stringify(state);
    active.updatedAt = Date.now();
    writeCareerSlots(slots);
}
function initialiseCareerSlots() {
    let slots = readCareerSlots();
    let activeId = activeCareerSlotId();
    if (!slots.length) {
        activeId = `career-${Date.now().toString(36)}`;
        slots = [{ id: activeId, name: 'Main career', createdAt: Date.now(), updatedAt: Date.now(), data: localStorage.getItem(STORAGE_KEY) || JSON.stringify(state) }];
        writeCareerSlots(slots);
        localStorage.setItem(ACTIVE_SLOT_KEY, activeId);
    }
    else if (!slots.some(slot => slot.id === activeId)) {
        activeId = slots[0].id;
        localStorage.setItem(ACTIVE_SLOT_KEY, activeId);
        if (slots[0].data)
            localStorage.setItem(STORAGE_KEY, slots[0].data);
    }
    careerSlotsReady = true;
    persistActiveCareerSlot();
}
function renderCareerSlots() {
    const host = $('careerSlots');
    if (!host)
        return;
    const slots = readCareerSlots(), active = activeCareerSlotId();
    host.innerHTML = slots.map((slot, index) => {
        let summary = { matches: 0, wins: 0, points: 0 };
        try {
            const data = JSON.parse(slot.data || '{}');
            summary = { matches: data.matches || 0, wins: data.wins || 0, points: data.points || 0 };
        }
        catch { }
        return `<article class="career-slot ${slot.id === active ? 'active' : ''}"><div class="career-slot-index">${String(index + 1).padStart(2, '0')}</div><div class="career-slot-copy"><b>${escapeHTML(slot.name || `Career ${index + 1}`)} ${slot.id === active ? '<span class="slot-active-tag">Active</span>' : ''}</b><span>${summary.matches} matches, ${summary.wins} wins, ${summary.points.toLocaleString()} XP, Saved ${new Date(slot.updatedAt || Date.now()).toLocaleDateString()}</span></div><div class="career-slot-controls">${slot.id !== active ? `<button class="btn btn-small" data-career-slot-switch="${escapeHTML(slot.id)}">Open</button>` : `<button class="btn btn-small" data-career-slot-rename="${escapeHTML(slot.id)}">Rename</button>`}${slot.id !== active ? `<button class="btn btn-small btn-danger" data-career-slot-delete="${escapeHTML(slot.id)}">Delete</button>` : ''}</div></article>`;
    }).join('') || '<div class="empty">No saved careers.</div>';
    const count = $('newCareerSlot');
    if (count)
        count.disabled = slots.length >= 3;
    const duplicate = $('duplicateCareerSlot');
    if (duplicate)
        duplicate.disabled = slots.length >= 3;
}
function careerSlotCreate(name, duplicate = false) {
    persistActiveCareerSlot();
    const slots = readCareerSlots();
    if (slots.length >= 3) {
        toast('All three career slots are in use.', 'error');
        return;
    }
    const id = `career-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    let data;
    const previousState = state;
    if (duplicate) {
        data = localStorage.getItem(STORAGE_KEY) || JSON.stringify(state);
    }
    else {
        const fresh = freshState();
        fresh.onboarded = true;
        fresh.runsStarted = 1;
        fresh.run = freshRun(1);
        state = fresh;
        state.operation = null;
        initialiseRun();
        state.bounties = makeBounties();
        initialiseFieldQuests();
        state.board = [];
        buildBoard();
        data = JSON.stringify(state);
        state = previousState;
    }
    slots.push({ id, name: (name || `Career ${slots.length + 1}`).slice(0, 24), createdAt: Date.now(), updatedAt: Date.now(), data });
    if (!writeCareerSlots(slots)) {
        state = previousState;
        return;
    }
    localStorage.setItem(ACTIVE_SLOT_KEY, id);
    localStorage.setItem(STORAGE_KEY, data);
    careerSlotsReady = true;
    if (!load()) {
        state = previousState;
        toast('New career could not be opened; your previous career remains active.', 'error');
        return;
    }
    renderAll();
    showView('overview');
    renderCareerSlots();
    toast(duplicate ? 'Career duplicated.' : 'New blank career created.');
}
function openCareerSlotNameModal(duplicate = false) {
    if (readCareerSlots().length >= 3) {
        toast('All three career slots are in use.', 'error');
        return;
    }
    openModal(duplicate ? 'Duplicate this career' : 'Create a new career', duplicate ? 'A full copy of this career, including its current run and customisation, will be created in another slot.' : 'Start a separate blank career. Your current career will remain saved in its slot.', 'Continue', () => careerSlotCreate($('careerSlotName')?.value.trim(), duplicate), `<label class="slot-name-label">Career name<input class="search" id="careerSlotName" maxlength="24" value="${duplicate ? 'Career copy' : `Career ${readCareerSlots().length + 1}`}" placeholder="Career name"></label>`);
}
function switchCareerSlot(id) {
    persistActiveCareerSlot();
    const slots = readCareerSlots(), slot = slots.find(item => item.id === id);
    if (!slot || id === activeCareerSlotId())
        return;
    openModal('Switch career?', `Open ${slot.name}? Your current career is saved in its own slot before switching.`, 'Switch career', () => {
        persistActiveCareerSlot();
        localStorage.setItem(ACTIVE_SLOT_KEY, id);
        localStorage.setItem(STORAGE_KEY, slot.data);
        careerSlotsReady = true;
        if (!load()) {
            toast('This career save could not be opened.', 'error');
            return;
        }
        renderAll();
        showView(state.phase === 'hero' ? 'hero' : state.phase === 'match' ? 'match' : 'overview');
        if (state.phase === 'hero')
            renderHeroSelect();
        if (state.phase === 'match')
            renderMatch();
        renderCareerSlots();
        toast(`${slot.name} opened.`);
    });
}
function renameCareerSlot(id) {
    const slot = readCareerSlots().find(x => x.id === id);
    if (!slot)
        return;
    openModal('Rename career slot', 'Choose a name for this saved career.', 'Save name', () => { const next = $('careerSlotName')?.value.trim(); if (!next)
        return; const slots = readCareerSlots(), item = slots.find(x => x.id === id); if (item) {
        item.name = next.slice(0, 24);
        writeCareerSlots(slots);
        renderCareerSlots();
        toast('Career renamed.');
    } }, `<label class="slot-name-label">Career name<input class="search" id="careerSlotName" maxlength="24" value="${escapeHTML(slot.name)}"></label>`);
}
function deleteCareerSlot(id) {
    if (id === activeCareerSlotId())
        return;
    const slot = readCareerSlots().find(x => x.id === id);
    if (!slot)
        return;
    openModal('Delete saved career?', `Permanently delete ${slot.name}? This only removes that slot; your active career is not affected.`, 'Delete slot', () => { const slots = readCareerSlots().filter(x => x.id !== id); writeCareerSlots(slots); renderCareerSlots(); toast('Career slot deleted.'); });
}
function exportAllCareerSlots() {
    persistActiveCareerSlot();
    const payload = { application: 'Overwatch Contract Office career slots', backupVersion: 1, exportedAt: new Date().toISOString(), activeSlot: activeCareerSlotId(), slots: readCareerSlots() };
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'contract-office-all-careers.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast('All career slots exported.');
}
function importAllCareerSlots(file) {
    if (!file)
        return;
    const reader = new FileReader();
    reader.onload = () => {
        let data;
        try {
            data = JSON.parse(String(reader.result));
        }
        catch {
            toast('Invalid backup file.', 'error');
            return;
        }
        if (data?.application !== 'Overwatch Contract Office career slots' || data.backupVersion !== 1 || !Array.isArray(data.slots) || !data.slots.length || data.slots.length > 3 || data.slots.some(slot => typeof slot.id !== 'string' || typeof slot.data !== 'string')) {
            toast('This is not a valid career-slots backup.', 'error');
            return;
        }
        openModal('Restore career slots?', `This replaces the ${readCareerSlots().length} local career slots with ${data.slots.length} careers from the backup. Export the current slots first if you want to keep them.`, 'Restore slots', () => { const previous = localStorage.getItem(CAREER_SLOTS_KEY), previousId = activeCareerSlotId(), previousData = localStorage.getItem(STORAGE_KEY); try {
            writeCareerSlots(data.slots);
            const active = data.slots.find(slot => slot.id === data.activeSlot) || data.slots[0];
            localStorage.setItem(ACTIVE_SLOT_KEY, active.id);
            localStorage.setItem(STORAGE_KEY, active.data);
            if (!load())
                throw new Error('Could not load restored career');
            renderAll();
            showView('overview');
            renderCareerSlots();
            toast('Career slots restored.');
        }
        catch (error) {
            if (previous !== null)
                localStorage.setItem(CAREER_SLOTS_KEY, previous);
            else
                localStorage.removeItem(CAREER_SLOTS_KEY);
            if (previousId)
                localStorage.setItem(ACTIVE_SLOT_KEY, previousId);
            else
                localStorage.removeItem(ACTIVE_SLOT_KEY);
            if (previousData !== null)
                localStorage.setItem(STORAGE_KEY, previousData);
            else
                localStorage.removeItem(STORAGE_KEY);
            toast('Restore failed. Previous career slots were kept.', 'error');
        } });
    };
    reader.readAsText(file);
}
const _initialiseRunV22 = initialiseRun;
initialiseRun = function () { const wasAwaiting = !!state.run?.map?.awaitingChoice; _initialiseRunV22(); if (state.run) {
    if (wasAwaiting && state.operation) {
        state.run.operationQueue = state.run.operationQueue || [];
        state.run.operationQueue.unshift(state.operation);
        state.operation = null;
        state.run.map.awaitingChoice = true;
    }
    state.run.map = state.run.map || { awaitingChoice: false, routeHistory: [], recoveryStops: 0, sideEncounter: null };
    state.run.map = { awaitingChoice: false, routeHistory: [], recoveryStops: 0, sideEncounter: null, ...state.run.map };
    if (!Array.isArray(state.run.map.routeHistory))
        state.run.map.routeHistory = [];
    if (!Array.isArray(state.run.eventHistory))
        state.run.eventHistory = [];
    if (!Number.isFinite(state.run.eventNextAt))
        state.run.eventNextAt = (state.run.matches || 0) + 3;
} };
function grantSpecialAward(id, name, description, toastKind = 'reward') {
    state.specialAwards = Array.isArray(state.specialAwards) ? state.specialAwards : [];
    if (state.specialAwards.some(item => item.id === id))
        return false;
    const item = { id, name, description, unlockedAt: Date.now() };
    state.specialAwards.push(item);
    markCollectionNew(`special-${id}`);
    toast(`${name} unlocked.`, toastKind);
    playSound('reward');
    save();
    return true;
}
const BONUS_OBJECTIVES = {
    easy: [
        { kind: 'stat', metric: 'eliminations', op: 'min', target: 7, label: 'Record 7 or more eliminations' },
        { kind: 'stat', metric: 'deaths', op: 'max', target: 8, label: 'Finish with 8 or fewer deaths' },
        { kind: 'stat', metric: 'finalBlows', op: 'min', target: 3, label: 'Record 3 or more final blows' }
    ],
    medium: [
        { kind: 'stat', metric: 'eliminations', op: 'min', target: 10, label: 'Record 10 or more eliminations' },
        { kind: 'stat', metric: 'finalBlows', op: 'min', target: 4, label: 'Record 4 or more final blows' },
        { kind: 'stat', metric: 'damage', op: 'min', target: 6000, label: 'Deal 6,000 or more damage' },
        { kind: 'stat', metric: 'healing', op: 'min', target: 3500, label: 'Restore 3,500 or more health' }
    ],
    hard: [
        { kind: 'stat', metric: 'finalBlows', op: 'min', target: 5, label: 'Record 5 or more final blows' },
        { kind: 'stat', metric: 'eliminations', op: 'min', target: 12, label: 'Record 12 or more eliminations' },
        { kind: 'stat', metric: 'deaths', op: 'max', target: 6, label: 'Finish with 6 or fewer deaths' },
        { kind: 'accolade-any', keys: ['potg', 'mvp'], label: 'Earn POTG or MVP' }
    ],
    insane: [
        { kind: 'stat', metric: 'eliminations', op: 'min', target: 20, label: 'Record 20 or more eliminations' },
        { kind: 'stat', metric: 'finalBlows', op: 'min', target: 12, label: 'Record 12 or more final blows' },
        { kind: 'stat', metric: 'deaths', op: 'max', target: 3, label: 'Finish with 3 or fewer deaths' },
        { kind: 'stat', metric: 'damage', op: 'min', target: 10000, label: 'Deal 10,000 or more damage' }
    ],
    impossible: [
        { kind: 'stat', metric: 'eliminations', op: 'min', target: 30, label: 'Record 30 or more eliminations' },
        { kind: 'stat', metric: 'finalBlows', op: 'min', target: 18, label: 'Record 18 or more final blows' },
        { kind: 'stat', metric: 'deaths', op: 'max', target: 1, label: 'Finish with 1 or fewer deaths' },
        { kind: 'stat', metric: 'damage', op: 'min', target: 16000, label: 'Deal 16,000 or more damage' }
    ]
};
function attachContractBonus(contract) {
    if (!contract || contract.bonus)
        return contract;
    const choices = BONUS_OBJECTIVES[contract.difficulty] || BONUS_OBJECTIVES.easy;
    let filtered = choices;
    if (contract.targetRole === 'Support')
        filtered = choices.filter(item => item.metric !== 'damage');
    if (contract.targetRole === 'Tank')
        filtered = choices.filter(item => item.metric !== 'healing');
    const bonus = pick(filtered.length ? filtered : choices);
    contract.bonus = { ...bonus, id: `bonus-${slug(contract.id || contract.title)}` };
    return contract;
}
const _makeContractV22 = makeContract;
makeContract = function (args) { return attachContractBonus(_makeContractV22(args)); };
function contractBonusMet(contract, won, performance) {
    const bonus = contract?.bonus;
    if (!bonus)
        return false;
    if (bonus.kind === 'stat') {
        const value = Number(performance[bonus.metric] || 0);
        return bonus.op === 'max' ? value <= bonus.target : value >= bonus.target;
    }
    if (bonus.kind === 'accolade-any')
        return bonus.keys.some(key => !!performance[key]);
    if (bonus.kind === 'win')
        return !!won;
    return false;
}
const _renderContractRowV22 = renderContractRow;
renderContractRow = function (contract, index) {
    let html = _renderContractRowV22(contract, index);
    const linked = (state.linkedContracts || []).includes(contract.id);
    const button = `<button class="contract-link ${linked ? 'linked' : ''}" data-link-contract="${index}" type="button" title="${linked ? 'Remove from combined contract' : 'Include in a combined contract'}">${linked ? 'Linked' : 'Link'}</button>`;
    html = html.replace('<button class="swap"', `${button}<button class="swap"`);
    if (contract.bonus)
        html = html.replace('</p><div class="modifier-line">', `</p><div class="bonus-objective"><span>Optional bonus</span> ${escapeHTML(contract.bonus.label)}</div><div class="modifier-line">`);
    return html;
};
const _inspectContractV22 = inspectContract;
inspectContract = function (index) { _inspectContractV22(index); const c = state.board[index]; if (c?.bonus && $('modalContent'))
    $('modalContent').insertAdjacentHTML('beforeend', `<div class="bonus-detail"><b>Optional bonus objective</b><p>${escapeHTML(c.bonus.label)}</p><span>Completing it grants additional XP and credits.</span></div>`); };
const _renderAcceptedJobV22 = renderAcceptedJob;
renderAcceptedJob = function (target, contract) {
    _renderAcceptedJobV22(target, contract);
    if (contract?.bonus)
        $(target).insertAdjacentHTML('beforeend', `<div class="bonus-detail"><b>Optional bonus</b><p>${escapeHTML(contract.bonus.label)}</p><span>Additional XP and credits are paid when the bonus is achieved.</span></div>`);
    if (target === 'matchJob' && state.activeLinkedContracts?.length)
        $(target).insertAdjacentHTML('beforeend', `<div class="linked-contract-summary"><b>${state.activeLinkedContracts.length} linked contract${state.activeLinkedContracts.length === 1 ? '' : 's'}</b><span>${state.activeLinkedContracts.map(item => escapeHTML(item.title)).join(', ')}</span></div>`);
};
function toggleLinkedContract(index) {
    if (state.phase !== 'board')
        return;
    const item = state.board[index];
    if (!item)
        return;
    const links = state.linkedContracts || [];
    if (links.includes(item.id)) {
        state.linkedContracts = links.filter(id => id !== item.id);
        if ((state.linkedAutoPinIds || []).includes(item.id)) {
            state.pinnedContracts = state.pinnedContracts.filter(id => id !== item.id);
            state.linkedAutoPinIds = state.linkedAutoPinIds.filter(id => id !== item.id);
        }
        toast('Contract removed from the combination.');
    }
    else {
        if (links.length >= 2) {
            toast('You can link up to two extra contracts.', 'error');
            return;
        }
        state.linkedContracts = [...links, item.id];
        if (!state.pinnedContracts.includes(item.id)) {
            state.pinnedContracts.push(item.id);
            state.linkedAutoPinIds.push(item.id);
        }
        toast('Contract linked. Choose another contract as the main assignment.');
    }
    save();
    renderBoard();
}
const _acceptContractV22 = acceptContract;
acceptContract = function (index) {
    const primary = state.board[index];
    state.pendingLinkedContracts = (state.linkedContracts || []).filter(id => id !== primary?.id).map(id => state.board.find(c => c.id === id)).filter(Boolean).map(c => ({ ...c }));
    _acceptContractV22(index);
};
const _chooseHeroV22 = chooseHero;
chooseHero = function (name) {
    const primary = state.contract;
    _chooseHeroV22(name);
    if (state.phase === 'match' && state.hero?.name === name) {
        const linkSource = (state.pendingLinkedContracts?.length ? state.pendingLinkedContracts : (state.activeLinkedContracts || []));
        const compatible = linkSource.filter(c => c.id !== primary?.id && c.eligibleNames?.includes(name));
        const incompatible = linkSource.filter(c => !compatible.some(x => x.id === c.id));
        state.activeLinkedContracts = compatible.slice(0, 2);
        if (incompatible.length)
            toast(`${incompatible.length} linked contract${incompatible.length === 1 ? ' was' : 's were'} not eligible for ${name} and remain on the board.`, 'info');
        const retainedIds = new Set(incompatible.map(c => c.id));
        state.linkedContracts = (state.linkedContracts || []).filter(id => retainedIds.has(id));
        const removedAuto = (state.linkedAutoPinIds || []).filter(id => !retainedIds.has(id));
        state.linkedAutoPinIds = (state.linkedAutoPinIds || []).filter(id => retainedIds.has(id));
        state.pendingLinkedContracts = [];
        save();
        renderMatch();
    }
};
const _completeContractV22 = completeContract;
completeContract = function (won) {
    const contract = state.contract ? { ...state.contract, bonus: state.contract.bonus ? { ...state.contract.bonus } : null } : null;
    const hero = state.hero ? { ...state.hero } : null;
    const performance = readPerformance();
    const linked = (state.activeLinkedContracts || []).map(item => ({ ...item }));
    const bonusMet = contractBonusMet(contract, won, performance);
    const oldEventChallenge = state.run?.eventChallenge ? { ...state.run.eventChallenge } : null;
    const finaleWasActive = !!state.run?.finale?.active;
    _completeContractV22(won);
    const result = state.results[state.results.length - 1];
    if (!result || !hero)
        return;
    const notes = [];
    if (bonusMet && result.success) {
        state.bonusObjectivesCompleted = (state.bonusObjectivesCompleted || 0) + 1;
        state.run.bonusObjectivesCompleted = (state.run.bonusObjectivesCompleted || 0) + 1;
        result.bonusCompleted = true;
        notes.push(`Optional bonus completed: ${contract.bonus.label}.`);
        if (state.bonusObjectivesCompleted === 1)
            grantSpecialAward('bonus-first', 'Bonus Hunter', 'Completed your first optional contract bonus.', 'cosmetic');
        if (state.bonusObjectivesCompleted === 5)
            grantSpecialAward('bonus-five', 'Bonus Specialist', 'Completed five optional contract bonuses.', 'cosmetic');
        if (state.bonusObjectivesCompleted === 15)
            grantSpecialAward('bonus-fifteen', 'Bonus Collector', 'Completed fifteen optional contract bonuses.', 'cosmetic');
        toast('Optional contract bonus completed.', 'objective');
    }
    const linkedNotes = [];
    let linkedSuccesses = 0;
    for (const secondary of linked) {
        const success = contractSuccess(secondary, hero, won, performance);
        const payout = success ? 3 + Math.floor(secondary.points / 2) : 0;
        if (success) {
            linkedSuccesses++;
            state.contractsCompleted++;
            state.run.contractsCompleted++;
            state.points += secondary.points;
            state.credits += payout;
            state.run.xp += secondary.points;
            state.run.credits += payout;
            processContractMastery(secondary.category);
            linkedNotes.push({ title: secondary.title, difficulty: secondary.difficulty, hero: hero.name, success: true, xp: secondary.points, credits: payout });
        }
        else {
            state.contractsFailed++;
            state.run.contractsFailed++;
            linkedNotes.push({ title: secondary.title, difficulty: secondary.difficulty, hero: hero.name, success: false, xp: 0, credits: 0 });
        }
    }
    const totalSuccessful = (result.success ? 1 : 0) + linkedSuccesses;
    if (totalSuccessful >= 2) {
        state.comboMatches = (state.comboMatches || 0) + 1;
        state.run.comboMatches = (state.run.comboMatches || 0) + 1;
        grantSpecialAward('contract-combo-two', 'Double Assignment', 'Completed two or more contracts in one match.', 'achievement');
    }
    if (totalSuccessful >= 3)
        grantSpecialAward('contract-combo-three', 'Triple Assignment', 'Completed three contracts in a single match.', 'achievement');
    if (linkedNotes.length) {
        result.combinedContracts = linkedNotes;
        for (const item of linkedNotes)
            notes.push(`${item.success ? 'Linked contract complete' : 'Linked contract missed'}: ${item.title}${item.success ? ` (+${item.xp} XP / ${item.credits} CR)` : ''}.`);
    }
    state.activeLinkedContracts = [];
    state.pendingLinkedContracts = [];
    const consumed = new Set(linked.map(item => item.id));
    state.linkedContracts = (state.linkedContracts || []).filter(id => !consumed.has(id));
    state.pinnedContracts = (state.pinnedContracts || []).filter(id => !consumed.has(id));
    state.linkedAutoPinIds = (state.linkedAutoPinIds || []).filter(id => !consumed.has(id));
    if (linked.length) {
        const keep = (state.board || []).filter(item => !consumed.has(item.id));
        buildBoard(keep);
        processFieldQuests();
        processQuestlines();
        checkRunMilestones();
        checkRunDirective();
        processAchievements();
        processRankMilestones();
    }
    if (oldEventChallenge) {
        state.run.eventChallenge = null;
        const eventWon = oldEventChallenge.kind === 'next-win' ? !!won : oldEventChallenge.kind === 'next-win-8-elims' ? !!won && (Number(performance.eliminations || 0) >= 8 || performance.potg || performance.mvp) : !!won;
        if (eventWon) {
            grantSpecialAward(oldEventChallenge.rewardId, oldEventChallenge.rewardName, oldEventChallenge.description, 'reward');
            notes.push(`Run event completed: ${oldEventChallenge.title}.`);
        }
        else
            notes.push(`Run event expired: ${oldEventChallenge.title}.`);
    }
    const map = state.run.map || (state.run.map = { awaitingChoice: false, routeHistory: [], recoveryStops: 0, sideEncounter: null });
    if (map.sideEncounter && !map.sideEncounter.done) {
        const side = map.sideEncounter;
        side.remaining = Math.max(0, (side.remaining ?? 2) - 1);
        const sideMet = side.kind === 'clean-win' ? !!won && Number(performance.deaths || 0) <= 7 : !!won && (Number(performance.eliminations || 0) >= 8 || performance.potg || performance.mvp);
        if (sideMet) {
            side.done = true;
            grantSpecialAward(side.rewardId, side.rewardName, side.description, 'reward');
            notes.push(`Optional encounter cleared: ${side.title}.`);
        }
        else if (side.remaining === 0) {
            side.done = true;
            notes.push(`Optional encounter expired: ${side.title}.`);
        }
    }
    if (!state.run.pendingEvent && state.run.eventsGenerated < 6 && state.run.matches >= state.run.eventNextAt) {
        state.run.pendingEvent = makeRunEvent();
        state.run.eventsGenerated++;
        state.run.eventNextAt = state.run.matches + 2 + Math.floor(Math.random() * 3);
        notes.push(`A field event is waiting: ${state.run.pendingEvent.title}.`);
    }
    if (finaleWasActive && state.run.finale?.active)
        advanceRunFinale(result);
    processChallengePacks();
    processHeroTrial(result);
    processCosmeticSets();
    save();
    renderAll();
    if ($('modalContent')) {
        if (bonusMet && result.success)
            $('modalContent').insertAdjacentHTML('beforeend', `<div class="after-action-note expansion-note"><b>Optional bonus complete</b><span>${escapeHTML(contract.bonus.label)}</span></div>`);
        if (linkedNotes.length)
            $('modalContent').insertAdjacentHTML('beforeend', `<div class="after-action-note expansion-note"><b>Combined contracts</b>${linkedNotes.map(item => `<span>${item.success ? '✓' : '×'} ${escapeHTML(item.title)}${item.success ? `, +${item.xp} XP / +${item.credits} CR` : ''}</span>`).join('')}</div>`);
        if (notes.length)
            $('modalContent').insertAdjacentHTML('beforeend', `<div class="after-action-note expansion-note"><b>Run updates</b>${notes.map(item => `<span>${escapeHTML(item)}</span>`).join('')}</div>`);
        if (state.run.pendingEvent)
            $('modalContent').insertAdjacentHTML('beforeend', renderRunEventPanel());
    }
    if (state.run.pendingEvent)
        renderCampaignMap();
};
function startRunFinale() {
    const run = state.run;
    if (!run || run.finale?.completed || run.finale?.active)
        return;
    run.finale = { active: true, completed: false, startedAt: Date.now(), objectives: [
            { id: 'win', label: 'Win one match', current: 0, target: 1, done: false },
            { id: 'hard', label: 'Complete a Hard-or-higher contract', current: 0, target: 1, done: false },
            { id: 'signature', label: 'Record 10+ eliminations, POTG or MVP in one match', current: 0, target: 1, done: false }
        ] };
    run.map.awaitingChoice = false;
    state.operation = null;
    pushMessage('Finale unlocked: complete all three objectives to clear the campaign.');
    toast('Finale encounter unlocked.', 'operation');
    save();
}
finishOperationCampaign = startRunFinale;
function advanceRunFinale(result) {
    const finale = state.run?.finale;
    if (!finale?.active || finale.completed)
        return;
    const p = result.performance || {};
    for (const objective of finale.objectives) {
        if (objective.done)
            continue;
        if (objective.id === 'win' && result.won)
            objective.current = 1;
        if (objective.id === 'hard' && result.success && ['hard', 'insane', 'impossible'].includes(result.difficulty))
            objective.current = 1;
        if (objective.id === 'signature' && (Number(p.eliminations || 0) >= 10 || p.potg || p.mvp))
            objective.current = 1;
        objective.current = Math.min(objective.target, objective.current);
        if (objective.current >= objective.target) {
            objective.done = true;
            toast(`Finale objective complete: ${objective.label}.`, 'objective');
        }
    }
    if (finale.objectives.every(item => item.done))
        completeRunFinale();
}
function completeRunFinale() {
    const run = state.run;
    if (!run?.finale?.active || run.finale.completed)
        return;
    run.finale.completed = true;
    run.finale.active = false;
    run.operationCampaignComplete = true;
    if (!run.campaignRewardClaimed) {
        run.campaignRewardClaimed = true;
        state.points += 35;
        state.credits += 25;
        run.xp += 35;
        run.credits += 25;
    }
    if (!state.unlockedTitles.includes('Campaign Finisher')) {
        state.unlockedTitles.push('Campaign Finisher');
        markCollectionNew(`title-${slug('Campaign Finisher')}`);
    }
    grantSpecialAward('campaign-finale-clear', 'Campaign Closer', 'Cleared the eight-operation campaign and its finale.', 'operation');
    pushMessage('Campaign finale cleared. Campaign Finisher callsign awarded.');
    save();
    renderOperations();
}
const _processOperationV22 = processOperation;
processOperation = function (...args) {
    const before = state.run?.operationsCompleted || 0;
    _processOperationV22(...args);
    const run = state.run;
    if (!run || run.finale?.active || run.operationCampaignComplete)
        return;
    if ((run.operationsCompleted || 0) > before && state.operation && run.operationsCompleted < run.operationsTotal) {
        run.operationQueue = Array.isArray(run.operationQueue) ? run.operationQueue : [];
        run.operationQueue.unshift(state.operation);
        state.operation = null;
        run.map = run.map || { awaitingChoice: false, routeHistory: [], recoveryStops: 0, sideEncounter: null };
        run.map.awaitingChoice = true;
    }
};
const _chooseOperationBranchV22 = chooseOperationBranch;
chooseOperationBranch = function (id) {
    _chooseOperationBranchV22(id);
    const op = state.operation;
    if (op?.routeRisk && !op.steps.some(step => step.id === 'route-risk-check'))
        op.steps.push({ id: 'route-risk-check', kind: 'stat-max', metric: 'deaths', threshold: 6, label: 'High-risk route: finish one match with 6 or fewer deaths', done: false });
    save();
    renderOperations();
};
function chooseCampaignRoute(route) {
    const run = state.run;
    if (!run?.map?.awaitingChoice || !run.operationQueue?.length)
        return;
    const op = run.operationQueue.shift();
    if (!op)
        return;
    const map = run.map;
    let label = 'Direct route';
    if (route === 'high-risk') {
        label = 'High-risk route';
        op.routeRisk = true;
        const step = { id: 'route-risk-check', kind: 'stat-max', metric: 'deaths', threshold: 6, label: 'High-risk route: finish one match with 6 or fewer deaths', done: false };
        if (op.branchOptions)
            op.branchOptions.forEach(option => option.steps.push({ ...step }));
        else
            op.steps.push(step);
        toast('High-risk route selected. An extra survival objective has been added.', 'info');
    }
    else if (route === 'recovery') {
        if ((map.recoveryStops || 0) >= 2) {
            run.operationQueue.unshift(op);
            toast('Both recovery stops have been used this run.', 'error');
            return;
        }
        map.recoveryStops = (map.recoveryStops || 0) + 1;
        label = 'Recovery stop';
        if ((run.hardContractsOwed || 0) > 0) {
            run.hardContractsOwed = Math.max(0, run.hardContractsOwed - 1);
            toast('Recovery stop cleared one Hard-or-higher order.', 'reward');
        }
        else {
            state.tokens++;
            toast('Recovery stop supplied one refresh token.', 'reward');
        }
    }
    else if (route === 'detour') {
        label = 'Optional detour';
        map.sideEncounter = { title: 'Roadside challenge', description: 'Win a match with 8+ eliminations, POTG or MVP within your next two matches.', kind: 'spotlight-win', remaining: 2, done: false, rewardId: `detour-${run.number}-${run.operationsCompleted}`, rewardName: 'Roadside Merit', };
        toast('Optional encounter added. It runs alongside your next operation.', 'objective');
    }
    map.routeHistory.push({ stage: run.operationsCompleted, operation: op.title, route, label, at: Date.now() });
    map.awaitingChoice = false;
    state.operation = op;
    save();
    renderAll();
}
function renderCampaignMap() {
    const host = $('campaignMap');
    if (!host)
        return;
    const run = state.run || freshRun(1), map = run.map || { awaitingChoice: false, routeHistory: [], recoveryStops: 0 };
    const completed = (run.operationHistory || []).slice(-8);
    const current = state.operation;
    const nodes = Array.from({ length: run.operationsTotal || OPERATIONS_PER_RUN }, (_, index) => {
        const history = run.operationHistory?.[index], active = current && index === run.operationsCompleted, chosen = map.routeHistory?.find(entry => entry.stage === index);
        const cls = history ? 'cleared' : active ? 'active' : 'queued';
        return `<div class="map-node ${cls}"><span class="map-node-number">${history ? '✓' : String(index + 1).padStart(2, '0')}</span><div><b>${escapeHTML(history?.title || (active ? current?.title : run.operationQueue?.[Math.max(0, index - run.operationsCompleted - 1)]?.title) || `Assignment ${index + 1}`)}</b><small>${history ? 'Cleared' : active ? 'Current operation' : chosen ? escapeHTML(chosen.label) : 'Queued'}</small></div></div>`;
    }).join('<div class="map-connector"></div>');
    const routes = map.awaitingChoice ? `<div class="route-choice-grid"><button class="route-choice" data-campaign-route="direct"><b>Direct route</b><span>Continue with the next operation as issued.</span></button><button class="route-choice risk" data-campaign-route="high-risk"><b>High-risk route</b><span>Add a survival objective to the next operation. Clear it for a route commendation.</span></button><button class="route-choice" data-campaign-route="recovery" ${(map.recoveryStops || 0) >= 2 ? 'disabled' : ''}><b>Recovery stop</b><span>${(run.hardContractsOwed || 0) > 0 ? 'Remove one outstanding Hard-or-higher order.' : 'Receive one refresh token.'} ${2 - (map.recoveryStops || 0)} remaining.</span></button><button class="route-choice" data-campaign-route="detour"><b>Optional detour</b><span>Take a two-match side encounter for a unique collectible.</span></button></div>` : '';
    const event = run.pendingEvent ? renderRunEventPanel() : '', challenge = map.sideEncounter && !map.sideEncounter.done ? `<div class="map-side-encounter"><b>Optional encounter, ${escapeHTML(map.sideEncounter.title)}</b><span>${escapeHTML(map.sideEncounter.description)} (${map.sideEncounter.remaining} matches remaining)</span></div>` : '';
    host.innerHTML = `<div class="campaign-map-track">${nodes}</div>${routes}${challenge}${event}${run.finale?.active ? renderFinaleContent() : ''}${run.operationCampaignComplete ? '<div class="notice good">Campaign complete. Start another run whenever you are ready.</div>' : ''}`;
    const progress = $('campaignMapProgress');
    if (progress)
        progress.textContent = run.operationCampaignComplete ? 'Campaign cleared' : `Stage ${Math.min(run.operationsCompleted + 1, run.operationsTotal)} of ${run.operationsTotal}`;
}
function renderFinaleContent() {
    const finale = state.run?.finale;
    if (!finale)
        return '';
    return `<div class="finale-objectives">${finale.objectives.map(item => `<div class="finale-objective ${item.done ? 'done' : ''}"><span>${item.done ? '✓' : '○'}</span><div><b>${escapeHTML(item.label)}</b><small>${item.current}/${item.target}</small></div></div>`).join('')}</div><p class="small-muted">Complete the three objectives across your next matches. No additional XP is awarded for difficulty.</p>`;
}
const _renderOperationsV22 = renderOperations;
renderOperations = function () { _renderOperationsV22(); renderCampaignMap(); const panel = $('finalePanel'); if (panel) {
    panel.classList.toggle('hide', !state.run?.finale?.active);
    $('finaleContent').innerHTML = renderFinaleContent();
} };
const RUN_EVENTS = [
    { id: 'supply-cache', title: 'Unattended supply cache', description: 'A field cache has been left behind. Choose a small immediate supply.', options: [{ id: 'token', label: 'Take one refresh token', detail: 'One free board refresh.' }, { id: 'credits', label: 'Take 8 credits', detail: 'Add 8 credits to your balance.' }] },
    { id: 'rival-wager', title: 'A rival makes an offer', description: 'A familiar opponent wants to see what you can do next match.', options: [{ id: 'accept', label: 'Accept the wager', detail: 'Win your next match to earn a unique rival commendation.' }, { id: 'decline', label: 'Decline politely', detail: 'Take 4 credits instead.' }] },
    { id: 'field-repair', title: 'Field technician', description: 'A technician offers a quick adjustment before your next deployment.', options: [{ id: 'orders', label: 'Clear one Hard order', detail: 'Remove one outstanding order, if you have one.' }, { id: 'token', label: 'Take a refresh token', detail: 'Receive one board refresh token.' }] },
    { id: 'signal-cache', title: 'Unusual signal', description: 'A signal cache is broadcasting from a nearby position.', options: [{ id: 'investigate', label: 'Investigate', detail: 'Win your next match with 8+ eliminations, POTG or MVP for a unique collectible.' }, { id: 'pass', label: 'Leave it alone', detail: 'No risk, no reward.' }] },
    { id: 'quartermaster', title: 'Quartermaster’s favour', description: 'The quartermaster can issue one small supply before your next match.', options: [{ id: 'insurance', label: 'Take contract insurance', detail: 'Insurance is active for your next contract.' }, { id: 'credits', label: 'Take 5 credits', detail: 'Add 5 credits immediately.' }] }
];
function makeRunEvent() { const template = pick(RUN_EVENTS); return { ...template, createdAt: Date.now() }; }
function renderRunEventPanel() {
    const event = state.run?.pendingEvent;
    if (!event)
        return '';
    return `<section class="run-event-panel" id="runEventPanel"><div class="run-event-overline">Between-match event</div><h3>${escapeHTML(event.title)}</h3><p>${escapeHTML(event.description)}</p><div class="run-event-options">${event.options.map(option => `<button class="run-event-choice" data-run-event="${escapeHTML(option.id)}"><b>${escapeHTML(option.label)}</b><span>${escapeHTML(option.detail)}</span></button>`).join('')}</div></section>`;
}
function resolveRunEvent(choiceId) {
    const run = state.run, event = run?.pendingEvent;
    if (!event)
        return;
    const option = event.options.find(item => item.id === choiceId);
    if (!option)
        return;
    if (event.id === 'supply-cache') {
        if (choiceId === 'token')
            state.tokens++;
        else
            state.credits += 8;
    }
    else if (event.id === 'rival-wager') {
        if (choiceId === 'accept')
            run.eventChallenge = { kind: 'next-win', title: 'Rival’s wager', description: 'Win your next match to earn the Rival’s Respect badge.', rewardId: `rival-respect-${run.number}`, rewardName: 'Rival’s Respect' };
        else
            state.credits += 4;
    }
    else if (event.id === 'field-repair') {
        if (choiceId === 'orders' && (run.hardContractsOwed || 0) > 0)
            run.hardContractsOwed = Math.max(0, run.hardContractsOwed - 1);
        else if (choiceId === 'orders' || choiceId === 'token')
            state.tokens++;
    }
    else if (event.id === 'signal-cache') {
        if (choiceId === 'investigate')
            run.eventChallenge = { kind: 'next-win-8-elims', title: 'Signal cache', description: 'Win your next match with 8+ eliminations, POTG or MVP.', rewardId: `signal-cache-${run.number}`, rewardName: 'Signal Intercept' };
    }
    else if (event.id === 'quartermaster') {
        if (choiceId === 'insurance')
            state.insurance = true;
        else
            state.credits += 5;
    }
    run.eventHistory = Array.isArray(run.eventHistory) ? run.eventHistory : [];
    run.eventHistory.push({ id: event.id, title: event.title, choice: option.label, at: Date.now() });
    run.pendingEvent = null;
    save();
    renderOperations();
    renderTop();
    toast(`Event resolved: ${option.label}.`, 'reward');
    const card = $('runEventPanel');
    if (card)
        card.outerHTML = '<div class="run-event-resolved">Event decision recorded.</div>';
}
if ($('contractList'))
    $('contractList').addEventListener('click', event => { const button = event.target.closest('[data-link-contract]'); if (button) {
        event.preventDefault();
        event.stopPropagation();
        toggleLinkedContract(Number(button.dataset.linkContract));
    } });
if ($('campaignMap'))
    $('campaignMap').addEventListener('click', event => {
        const route = event.target.closest('[data-campaign-route]');
        if (route) {
            chooseCampaignRoute(route.dataset.campaignRoute);
            return;
        }
        const eventChoice = event.target.closest('[data-run-event]');
        if (eventChoice)
            resolveRunEvent(eventChoice.dataset.runEvent);
    });
$('cosmeticSets')?.addEventListener('click', event => { const button = event.target.closest('[data-cosmetic-set]'); if (!button)
    return; const id = button.dataset.cosmeticSet; if (!(state.cosmeticSetClaims || []).includes(id))
    return; state.profile.setEffect = id; save(); renderProfile(); renderCosmeticSets(); toast('Cosmetic set effect equipped.', 'cosmetic'); });
if ($('modalContent'))
    $('modalContent').addEventListener('click', event => { const choice = event.target.closest('[data-run-event]'); if (choice)
        resolveRunEvent(choice.dataset.runEvent); });
const CHALLENGE_PACKS = [
    { id: 'sharpshooter', name: 'Sharpshooter', description: 'Make your eliminations count.', stages: [
            { label: 'Record 3+ final blows in three matches', test: r => r.filter(x => (x.performance?.finalBlows || 0) >= 3).length >= 3 },
            { label: 'Record 5+ final blows in two matches', test: r => r.filter(x => (x.performance?.finalBlows || 0) >= 5).length >= 2 },
            { label: 'Record 7+ final blows in one match', test: r => r.some(x => (x.performance?.finalBlows || 0) >= 7) }
        ] },
    { id: 'anchor', name: 'The Anchor', description: 'Hold the frontline and stay in the fight.', stages: [
            { label: 'Play five Tank matches', test: r => r.filter(x => x.role === 'Tank').length >= 5 },
            { label: 'Win two Tank matches', test: r => r.filter(x => x.role === 'Tank' && x.won).length >= 2 },
            { label: 'Record 2,000+ mitigation or finish a Tank match with 6 or fewer deaths', test: r => r.some(x => x.role === 'Tank' && ((x.performance?.mitigation || 0) >= 2000 || (x.performance?.deaths ?? 99) <= 6)) }
        ] },
    { id: 'support-specialist', name: 'Support Specialist', description: 'Keep the team standing.', stages: [
            { label: 'Play five Support matches', test: r => r.filter(x => x.role === 'Support').length >= 5 },
            { label: 'Win two Support matches', test: r => r.filter(x => x.role === 'Support' && x.won).length >= 2 },
            { label: 'Restore 3,500+ health in one Support match', test: r => r.some(x => x.role === 'Support' && (x.performance?.healing || 0) >= 3500) }
        ] },
    { id: 'roster-explorer', name: 'Roster Explorer', description: 'Learn the full range of the roster.', stages: [
            { label: 'Play eight different heroes', test: r => new Set(r.map(x => x.hero)).size >= 8 },
            { label: 'Play at least one match in all three roles', test: r => new Set(r.map(x => x.role).filter(Boolean)).size >= 3 },
            { label: 'Win with four different heroes', test: r => new Set(r.filter(x => x.won).map(x => x.hero)).size >= 4 }
        ] },
    { id: 'spotlight', name: 'In the Spotlight', description: 'Put together matches worth remembering.', stages: [
            { label: 'Record a POTG or MVP', test: r => r.some(x => x.performance?.potg || x.performance?.mvp) },
            { label: 'Record three combined POTG or MVP accolades', test: r => r.filter(x => x.performance?.potg || x.performance?.mvp).length >= 3 },
            { label: 'Win a match with POTG or MVP', test: r => r.some(x => x.won && (x.performance?.potg || x.performance?.mvp)) }
        ] },
    { id: 'steady-hand', name: 'Steady Hand', description: 'Build repeatable, controlled performances.', stages: [
            { label: 'Finish three matches with 7 or fewer deaths', test: r => r.filter(x => Number.isFinite(x.performance?.deaths) && x.performance.deaths <= 7).length >= 3 },
            { label: 'Win three matches', test: r => r.filter(x => x.won).length >= 3 },
            { label: 'Finish a winning match with 5 or fewer deaths', test: r => r.some(x => x.won && Number.isFinite(x.performance?.deaths) && x.performance.deaths <= 5) }
        ] }
];
function challengePackProgress(pack) { const results = state.results || [], claimed = (state.challengePackClaims || []).includes(pack.id); const stages = pack.stages.map(stage => !!stage.test(results)); return { stages, completed: claimed || stages.every(Boolean), done: stages.filter(Boolean).length }; }
function processChallengePacks() {
    for (const pack of CHALLENGE_PACKS) {
        const progress = challengePackProgress(pack);
        if (progress.completed && !(state.challengePackClaims || []).includes(pack.id)) {
            state.challengePackClaims.push(pack.id);
            grantSpecialAward(`challenge-pack-${pack.id}`, `${pack.name} complete`, `Completed all stages of the ${pack.name} challenge pack.`, 'achievement');
        }
    }
}
function renderChallengePacks() {
    const host = $('challengePackGrid');
    if (!host)
        return;
    host.innerHTML = CHALLENGE_PACKS.map(pack => { const progress = challengePackProgress(pack); return `<article class="challenge-pack ${progress.completed ? 'complete' : ''}"><div class="challenge-pack-head"><div><b>${escapeHTML(pack.name)}</b><p>${escapeHTML(pack.description)}</p></div><span>${progress.done}/${pack.stages.length}</span></div><div class="progress"><div class="progress-fill" style="width:${progress.done / pack.stages.length * 100}%"></div></div><div class="challenge-pack-stages">${pack.stages.map((stage, index) => `<div class="challenge-pack-stage ${progress.stages[index] ? 'done' : ''}"><span>${progress.stages[index] ? '✓' : index + 1}</span>${escapeHTML(stage.label)}</div>`).join('')}</div>${progress.completed ? '<div class="challenge-pack-reward">Collectible unlocked</div>' : '<div class="small-muted">Reward: permanent pack commendation</div>'}</article>`; }).join('');
}
const _renderChallengesV22 = renderChallenges;
renderChallenges = function () { _renderChallengesV22(); renderChallengePacks(); };
function ensureHeroTrial(heroName) {
    state.heroTrials = state.heroTrials || {};
    if (!state.heroTrials[heroName])
        state.heroTrials[heroName] = { matches: 0, wins: 0, signature: false, completed: false };
    return state.heroTrials[heroName];
}
function processHeroTrial(result) {
    const hero = HEROES.find(item => item.name === result.hero);
    if (!hero)
        return;
    const trial = ensureHeroTrial(hero.name), p = result.performance || {};
    trial.matches++;
    if (result.won)
        trial.wins++;
    if (hero.role === 'Tank')
        trial.signature = trial.signature || Number(p.mitigation || 0) >= 2000 || Number(p.deaths || 99) <= 6 || p.potg || p.mvp;
    else if (hero.role === 'Support')
        trial.signature = trial.signature || Number(p.healing || 0) >= 3500 || Number(p.eliminations || 0) >= 7 || p.potg || p.mvp;
    else
        trial.signature = trial.signature || Number(p.finalBlows || 0) >= 4 || Number(p.eliminations || 0) >= 9 || p.potg || p.mvp;
    if (!trial.completed && trial.matches >= 3 && trial.wins >= 2 && trial.signature) {
        trial.completed = true;
        grantSpecialAward(`hero-trial-${slug(hero.name)}`, `${hero.name} trial crest`, `Completed the three-stage mastery trial for ${hero.name}.`, 'mastery');
    }
}
function renderHeroTrials() {
    const host = $('heroTrialGrid');
    if (!host)
        return;
    const query = ($('masterySearch')?.value || '').trim().toLowerCase(), role = document.querySelector('[data-mastery-role].active')?.dataset.masteryRole || 'All';
    const rows = HEROES.filter(hero => (role === 'All' || hero.role === role) && (!query || hero.name.toLowerCase().includes(query))).map(hero => { const trial = state.heroTrials?.[hero.name] || { matches: 0, wins: 0, signature: false, completed: false }; const stages = [trial.matches >= 3, trial.wins >= 2, trial.signature]; return `<article class="hero-trial ${trial.completed ? 'complete' : ''}"><div class="hero-trial-top"><b>${escapeHTML(hero.name)}</b><span>${trial.completed ? 'Complete' : `${stages.filter(Boolean).length}/3`}</span></div><div class="hero-trial-role">${hero.role}</div><div class="hero-trial-steps">${['Play 3 matches', 'Win 2 matches', 'Complete one signature performance'].map((label, index) => `<div class="hero-trial-step ${stages[index] ? 'done' : ''}"><i>${stages[index] ? '✓' : index + 1}</i>${label}</div>`).join('')}</div>${trial.completed ? '<small>Unique hero trial crest unlocked</small>' : '<small>Reward: hero-specific trial crest</small>'}</article>`; }).join('');
    host.innerHTML = rows;
}
const _renderHeroMasteryV22 = renderHeroMastery;
renderHeroMastery = function () { _renderHeroMasteryV22(); renderHeroTrials(); };
const COSMETIC_SETS = [
    { id: 'nightwatch-set', name: 'Nightwatch', description: 'A cool, understated command look.', items: ['shop-badge-orbit', 'shop-frame-cobalt', 'shop-backdrop-midnight', 'shop-banner-bluehour', 'shop-accent-cobalt'], effect: 'A blue edge light around the profile dossier.' },
    { id: 'afterburn-set', name: 'Afterburn', description: 'Warm metal, red enamel and ember tones.', items: ['shop-badge-comet', 'shop-frame-crimson', 'shop-backdrop-ember', 'shop-banner-ember', 'shop-accent-crimson'], effect: 'A low ember accent behind the profile banner.' },
    { id: 'signal-set', name: 'Signal Array', description: 'Geometric insignia with cool green-blue accents.', items: ['shop-badge-hex', 'shop-frame-verdant', 'shop-backdrop-carbon', 'shop-banner-aurora', 'shop-accent-cyan'], effect: 'A subtle signal-line treatment on the profile card.' }
];
function processCosmeticSets() {
    const owned = new Set(state.cosmeticsUnlocked || []);
    state.cosmeticSetClaims = Array.isArray(state.cosmeticSetClaims) ? state.cosmeticSetClaims : [];
    for (const set of COSMETIC_SETS)
        if (set.items.every(id => owned.has(id)) && !state.cosmeticSetClaims.includes(set.id)) {
            state.cosmeticSetClaims.push(set.id);
            grantSpecialAward(`cosmetic-set-${set.id}`, `${set.name} set completed`, set.effect, 'cosmetic');
        }
}
function renderCosmeticSets() {
    const host = $('cosmeticSets');
    if (!host)
        return;
    const owned = new Set(state.cosmeticsUnlocked || []), claims = state.cosmeticSetClaims || [];
    host.innerHTML = COSMETIC_SETS.map(set => { const count = set.items.filter(id => owned.has(id)).length, complete = count === set.items.length; return `<article class="cosmetic-set ${complete ? 'complete' : ''}"><div class="cosmetic-set-head"><div><b>${escapeHTML(set.name)}</b><span>${escapeHTML(set.description)}</span></div><strong>${count}/${set.items.length}</strong></div><div class="cosmetic-set-pieces">${set.items.map(id => { const item = COSMETIC_CATALOG.find(entry => entry.id === id); return `<span class="cosmetic-set-piece ${owned.has(id) ? 'owned' : ''}" title="${escapeHTML(item?.name || id)}">${owned.has(id) ? '✓' : '○'}</span>`; }).join('')}</div><p>${complete ? `Set effect unlocked: ${escapeHTML(set.effect)}` : escapeHTML(set.effect)}</p><button type="button" class="btn btn-small" data-cosmetic-set="${set.id}" ${complete ? '' : 'disabled'}>${state.profile?.setEffect === set.id ? 'Equipped effect' : complete ? 'Equip set effect' : 'Collect all pieces'}</button></article>`; }).join('');
}
const _renderCollectionV22 = renderCollection;
renderCollection = function () {
    _renderCollectionV22();
    const filter = document.querySelector('[data-collection-filter].active')?.dataset.collectionFilter || 'All';
    if (filter === 'All' || filter === 'Special' || filter === 'New') {
        const host = $('collectionGrid');
        const awards = state.specialAwards || [];
        if (awards.length) {
            const visibleAwards = awards.filter(item => {
                const id = `special-${item.id}`;
                return filter !== 'New' || (state.newUnlocks || []).includes(id);
            });
            if (visibleAwards.length) {
                const markup = visibleAwards.map(item => {
                    const id = `special-${item.id}`, isNew = (state.newUnlocks || []).includes(id);
                    return `<article class="collectible owned ${isNew ? 'is-new' : ''}" data-collectible-id="${escapeHTML(id)}"><div class="collectible-preview">${collectionItemPreview({ type: 'Special', name: item.name, description: item.description })}</div><div class="collectible-meta"><span class="collectible-type">Special</span>${isNew ? '<span class="collectible-new">New</span>' : ''}</div><div class="collectible-name">${escapeHTML(item.name)}</div><div class="collectible-condition">${escapeHTML(item.description)}</div><div class="collectible-actions">${isNew ? `<button class="btn btn-small btn-quiet" type="button" data-mark-collection-seen="${escapeHTML(id)}">Mark viewed</button>` : ''}</div></article>`;
                }).join('');
                host.insertAdjacentHTML('beforeend', markup);
            }
        }
    }
    renderCosmeticSets();
    const count = $('collectionCount');
    if (count) {
        const match = count.textContent.match(/^(\d+) items(?:, (\d+) new)?$/);
        const baseItems = match ? Number(match[1]) : 0, baseNew = match ? Number(match[2] || 0) : 0;
        const awards = state.specialAwards || [], specialNew = awards.filter(item => (state.newUnlocks || []).includes(`special-${item.id}`)).length;
        count.textContent = `${baseItems + awards.length} items, ${baseNew + specialNew} new`;
    }
};
const _buyCosmeticV22 = buyCosmetic;
buyCosmetic = function (id) { _buyCosmeticV22(id); processCosmeticSets(); renderCosmeticSets(); };
const _runGradeV22 = runGrade;
runGrade = function (run) {
    const base = _runGradeV22(run);
    if (!run || run.matches < 3)
        return { ...base, medal: 'Unranked', medalScore: 0 };
    const winRate = run.wins / run.matches, contractRate = run.contractsCompleted / run.matches, operationRate = (run.operationsCompleted || 0) / Math.max(1, run.operationsTotal || OPERATIONS_PER_RUN), bountyRate = Math.min(1, (run.bountiesCompleted || 0) / 5);
    let score = winRate * 35 + contractRate * 30 + operationRate * 25 + bountyRate * 10;
    if (run.difficulty === 'veteran')
        score += 2;
    if (run.difficulty === 'legendary')
        score += 4;
    if (run.finale?.completed)
        score += 4;
    score = Math.min(100, Math.round(score));
    const medal = score >= 92 ? 'Platinum' : score >= 78 ? 'Gold' : score >= 62 ? 'Silver' : 'Bronze';
    return { ...base, medal, medalScore: score };
};
const _runRecapMarkupV22 = runRecapMarkup;
runRecapMarkup = function (run) {
    const html = _runRecapMarkupV22(run), grade = runGrade(run);
    return html.replace('</div><div class="notice">', `</div><div class="run-medal-line medal-${String(grade.medal).toLowerCase()}"><b>${escapeHTML(grade.medal)}</b><span>${grade.medalScore}/100, Run medal</span></div><div class="notice">`);
};
const _archiveCurrentRunV22 = archiveCurrentRun;
archiveCurrentRun = function () { _archiveCurrentRunV22(); const record = state.runHistory?.[0]; if (state.run?.matches > 0 && record?.number === state.run.number) {
    const grade = runGrade(state.run);
    record.medal = grade.medal;
    record.medalScore = grade.medalScore;
    if (grade.medal === 'Gold' || grade.medal === 'Platinum')
        grantSpecialAward(`run-medal-${grade.medal.toLowerCase()}`, `${grade.medal} campaign medal`, `Earned a ${grade.medal} medal for a completed run.`, 'reward');
} };
function applyInterfaceSettings() {
    const settings = state.settings || {};
    document.documentElement.dataset.theme = settings.theme || 'field';
    document.body.classList.toggle('compact-ui', !!settings.compact);
    document.documentElement.dataset.motion = settings.reduceMotion ? 'reduce' : 'full';
}
const _renderCareerV22 = renderCareer;
renderCareer = function () {
    _renderCareerV22();
    renderCareerSlots();
    if ($('interfaceTheme'))
        $('interfaceTheme').value = state.settings.theme || 'field';
    if ($('dashboardDensity'))
        $('dashboardDensity').value = state.settings.compact ? 'compact' : 'comfortable';
    if ($('ambienceToggle'))
        $('ambienceToggle').checked = !!state.settings.ambience;
    if ($('reduceMotionToggle'))
        $('reduceMotionToggle').checked = !!state.settings.reduceMotion;
    if ($('uiVolume'))
        $('uiVolume').value = state.settings.uiVolume ?? .75;
    if ($('ambienceVolume'))
        $('ambienceVolume').value = state.settings.ambienceVolume ?? .16;
};
function stopAmbience() {
    if (!ambienceNodes)
        return;
    try {
        ambienceNodes.gain.gain.setTargetAtTime(0, ambienceContext.currentTime, .25);
        const nodes = ambienceNodes;
        setTimeout(() => { try {
            nodes.oscillators.forEach(osc => osc.stop());
            nodes.oscillators.forEach(osc => osc.disconnect());
            nodes.gain.disconnect();
        }
        catch { } }, 900);
    }
    catch { }
    ambienceNodes = null;
}
function updateAmbience() {
    if (!state.settings.ambience || Number(state.settings.ambienceVolume) <= 0) {
        stopAmbience();
        return;
    }
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass)
            return;
        ambienceContext = ambienceContext || new AudioContextClass();
        if (ambienceContext.state === 'suspended')
            ambienceContext.resume();
        if (!ambienceNodes) {
            const gain = ambienceContext.createGain();
            gain.gain.value = 0;
            gain.connect(ambienceContext.destination);
            const oscillators = [55, 82.4, 110].map((freq, index) => { const osc = ambienceContext.createOscillator(); osc.type = index === 1 ? 'sine' : 'triangle'; osc.frequency.value = freq; osc.detune.value = index === 2 ? 4 : 0; osc.connect(gain); osc.start(); return osc; });
            ambienceNodes = { gain, oscillators };
        }
        ambienceNodes.gain.gain.setTargetAtTime(.006 * Number(state.settings.ambienceVolume), ambienceContext.currentTime, .6);
    }
    catch (error) {
        console.debug('Ambience unavailable:', error);
    }
}
const _playSoundV22 = playSound;
playSound = function (kind = 'tap') {
    if (!state?.settings?.sound)
        return;
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass)
            return;
        audioContext = audioContext || new AudioContextClass();
        if (audioContext.state === 'suspended')
            audioContext.resume();
        const osc = audioContext.createOscillator(), gain = audioContext.createGain(), notes = kind === 'reward' ? [620, 820, 1040] : kind === 'error' ? [260, 190] : [420], now = audioContext.currentTime;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[0], now);
        if (notes[1])
            osc.frequency.setValueAtTime(notes[1], now + .08);
        if (notes[2])
            osc.frequency.setValueAtTime(notes[2], now + .16);
        const volume = Math.max(0, Math.min(1, Number(state.settings.uiVolume ?? .75)));
        gain.gain.setValueAtTime(.0001, now);
        gain.gain.exponentialRampToValueAtTime(.055 * volume, now + .012);
        gain.gain.exponentialRampToValueAtTime(.0001, now + .24);
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.start(now);
        osc.stop(now + .25);
    }
    catch (error) {
        console.debug('Sound unavailable:', error);
    }
};
function setInterfaceSetting(key, value) {
    if (key === 'uiVolume' || key === 'ambienceVolume')
        value = Math.max(0, Math.min(1, Number(value) || 0));
    state.settings[key] = value;
    save();
    applyInterfaceSettings();
    updateAmbience();
}
const _renderProfileV22 = renderProfile;
renderProfile = function () { _renderProfileV22(); if ($('profileSetEffect'))
    $('profileSetEffect').value = state.profile.setEffect || ''; const card = $('profileCard'); if (card)
    card.dataset.setEffect = state.profile.setEffect || ''; };
const _renderAllV22 = renderAll;
renderAll = function () { processChallengePacks(); processCosmeticSets(); _renderAllV22(); applyInterfaceSettings(); renderCampaignMap(); renderChallengePacks(); renderHeroTrials(); renderCosmeticSets(); renderCareerSlots(); updateAmbience(); };
const _renderBoardV22 = renderBoard;
renderBoard = function () {
    _renderBoardV22();
    const query = ($('contractSearch')?.value || '').trim().toLowerCase(), family = $('contractFamilyFilter')?.value || 'all';
    document.querySelectorAll('#contractList .contract-row').forEach((row, index) => { const c = state.board[index]; if (!c)
        return; const category = (c.category || '').toLowerCase(), text = `${c.title} ${c.description} ${c.category}`.toLowerCase(); let type = 'other'; if (isRoleOrHeroAssignment(c))
        type = 'assignment';
    else if (/accolade|potg|mvp|team kill/.test(category))
        type = 'accolade';
    else if (/survival|death/.test(category))
        type = 'survival';
    else if (/performance|stat|combat|role/.test(category))
        type = 'performance'; row.hidden = !!((query && !text.includes(query)) || (family !== 'all' && family !== type)); });
};
$('careerSlots')?.addEventListener('click', event => {
    const sw = event.target.closest('[data-career-slot-switch]'), rename = event.target.closest('[data-career-slot-rename]'), del = event.target.closest('[data-career-slot-delete]');
    if (sw)
        switchCareerSlot(sw.dataset.careerSlotSwitch);
    if (rename)
        renameCareerSlot(rename.dataset.careerSlotRename);
    if (del)
        deleteCareerSlot(del.dataset.careerSlotDelete);
});
$('newCareerSlot')?.addEventListener('click', () => openCareerSlotNameModal(false));
$('duplicateCareerSlot')?.addEventListener('click', () => openCareerSlotNameModal(true));
$('exportAllCareers')?.addEventListener('click', exportAllCareerSlots);
$('importAllCareers')?.addEventListener('click', () => $('importAllCareersFile')?.click());
$('importAllCareersFile')?.addEventListener('change', event => { const file = event.target.files?.[0]; if (file)
    importAllCareerSlots(file); event.target.value = ''; });
$('interfaceTheme')?.addEventListener('change', event => setInterfaceSetting('theme', event.target.value));
$('dashboardDensity')?.addEventListener('change', event => setInterfaceSetting('compact', event.target.value === 'compact'));
$('ambienceToggle')?.addEventListener('change', event => setInterfaceSetting('ambience', event.target.checked));
$('reduceMotionToggle')?.addEventListener('change', event => setInterfaceSetting('reduceMotion', event.target.checked));
$('uiVolume')?.addEventListener('input', event => setInterfaceSetting('uiVolume', event.target.value));
$('ambienceVolume')?.addEventListener('input', event => setInterfaceSetting('ambienceVolume', event.target.value));
document.addEventListener('pointerdown', () => { if (state.settings.ambience)
    updateAmbience(); }, { passive: true });
document.addEventListener('keydown', event => {
    const target = event.target, typing = target && (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable);
    if (event.key === '?' && !typing) {
        openModal('Keyboard shortcuts', 'Use these shortcuts to move around the Contract Office.', '', null, `<div class="shortcut-list"><span><kbd>Alt</kbd> + <kbd>1–0</kbd> Navigate views</span><span><kbd>/</kbd> Focus search</span><span><kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd> Accept contract offers</span><span><kbd>Esc</kbd> Close dialog</span></div>`);
        return;
    }
    if (typing)
        return;
    if (event.altKey && /^[0-9]$/.test(event.key)) {
        event.preventDefault();
        const map = { 1: 'overview', 2: 'dispatch', 3: 'operations', 4: 'challenges', 5: 'mastery', 6: 'achievements', 7: 'profile', 8: 'collection', 9: 'shop', 0: 'career' };
        const name = map[event.key];
        if (name) {
            showView(name);
            if (name === 'dispatch' && state.phase === 'hero')
                showView('hero');
            if (name === 'dispatch' && state.phase === 'match')
                showView('match');
        }
        return;
    }
    if (event.key === '/') {
        event.preventDefault();
        const visible = document.querySelector('.view.active');
        const input = visible?.querySelector('input[type="search"]');
        input?.focus();
        return;
    }
    if (['1', '2', '3'].includes(event.key) && activeTab === 'dispatch' && state.phase === 'board' && !$('modalBackdrop').classList.contains('hide'))
        return;
    if (['1', '2', '3'].includes(event.key) && activeTab === 'dispatch' && state.phase === 'board') {
        event.preventDefault();
        acceptContract(Number(event.key) - 1);
        return;
    }
});
$('contractSearch')?.addEventListener('input', renderBoard);
$('contractFamilyFilter')?.addEventListener('change', renderBoard);
$('campaignMap')?.addEventListener('click', event => { const b = event.target.closest('[data-campaign-route]'); if (b)
    chooseCampaignRoute(b.dataset.campaignRoute); });
function ensureCareerSlotBootstrap() {
    if (!careerSlotsReady)
        initialiseCareerSlots();
}
const _loadWithCareerSlotRecoveryV22 = load;
load = function () {
    let valid = false;
    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
        valid = !!stored && SAVE_VERSIONS.includes(stored.version) && Array.isArray(stored.results) && Array.isArray(stored.logs);
    }
    catch { }
    if (!valid) {
        const slots = readCareerSlots(), active = activeCareerSlotId(), candidate = slots.find(slot => slot.id === active) || slots[0];
        if (candidate?.data) {
            try {
                const backup = JSON.parse(candidate.data);
                if (SAVE_VERSIONS.includes(backup.version) && Array.isArray(backup.results) && Array.isArray(backup.logs)) {
                    localStorage.setItem(STORAGE_KEY, candidate.data);
                    localStorage.setItem(ACTIVE_SLOT_KEY, candidate.id);
                }
            }
            catch { }
        }
    }
    return _loadWithCareerSlotRecoveryV22();
};
const _resetCareerWithSlotsV22 = resetCareer;
resetCareer = function () {
    careerSlotsReady = false;
    localStorage.removeItem(CAREER_SLOTS_KEY);
    localStorage.removeItem(ACTIVE_SLOT_KEY);
    _resetCareerWithSlotsV22();
    careerSlotsReady = false;
    initialiseCareerSlots();
    renderCareerSlots();
};
const CONTRACT_BOARD_DEFAULTS = { easy: 1, medium: 1, hard: 1, insane: 1, impossible: 1 };
const CONTRACT_BONUS_PAYOUTS = {
    easy: { xp: 2, credits: 2 }, medium: { xp: 4, credits: 3 }, hard: { xp: 6, credits: 4 },
    insane: { xp: 9, credits: 6 }, impossible: { xp: 13, credits: 9 }
};
const CONTRACT_DIFFICULTY_MASTERY = {
    easy: [{ target: 5, rank: 'Field Initiate', xp: 10, credits: 8 }, { target: 15, rank: 'Field Regular', xp: 18, credits: 12 }, { target: 30, rank: 'Field Veteran', xp: 30, credits: 20 }, { target: 50, rank: 'Field Expert', xp: 45, credits: 30 }],
    medium: [{ target: 4, rank: 'Combat Initiate', xp: 12, credits: 9 }, { target: 10, rank: 'Combat Regular', xp: 22, credits: 15 }, { target: 20, rank: 'Combat Veteran', xp: 36, credits: 24 }, { target: 35, rank: 'Combat Expert', xp: 55, credits: 36 }],
    hard: [{ target: 3, rank: 'Hard Operator', xp: 16, credits: 12 }, { target: 8, rank: 'Hard Specialist', xp: 28, credits: 20 }, { target: 16, rank: 'Hard Veteran', xp: 45, credits: 32 }, { target: 28, rank: 'Hard Elite', xp: 70, credits: 48 }],
    insane: [{ target: 2, rank: 'Insane Initiate', xp: 20, credits: 15 }, { target: 5, rank: 'Insane Specialist', xp: 36, credits: 26 }, { target: 10, rank: 'Insane Veteran', xp: 58, credits: 42 }, { target: 18, rank: 'Insane Elite', xp: 90, credits: 65 }],
    impossible: [{ target: 1, rank: 'Impossible Proven', xp: 30, credits: 22 }, { target: 3, rank: 'Impossible Specialist', xp: 55, credits: 40 }, { target: 6, rank: 'Impossible Veteran', xp: 85, credits: 62 }, { target: 12, rank: 'Impossible Elite', xp: 130, credits: 95 }]
};
const CONTRACT_CHAIN_TEMPLATES = [
    { id: 'pressure-campaign', title: 'Pressure Campaign', description: 'Build momentum over three separate matches, finishing with a high-impact victory.', xp: 42, credits: 28, stages: [
            { label: 'Record 12+ eliminations in one match', requirements: [{ type: 'stat', metric: 'eliminations', op: 'min', target: 12, label: '12+ eliminations' }] },
            { label: 'Win a match', requirements: [{ type: 'win', label: 'Win the match' }] },
            { label: 'Win with 18+ eliminations', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 18, label: '18+ eliminations' }] }
        ] },
    { id: 'frontline-campaign', title: 'Frontline Campaign', description: 'A Tank-focused sequence testing mitigation, endurance and match control.', xp: 46, credits: 30, stages: [
            { label: 'Play Tank and mitigate 5,000 damage', role: 'Tank', requirements: [{ type: 'stat', metric: 'mitigation', op: 'min', target: 5000, label: '5,000+ mitigation' }] },
            { label: 'Win a match as Tank', role: 'Tank', requirements: [{ type: 'win', label: 'Win the match' }] },
            { label: 'Win as Tank with 10,000 mitigation', role: 'Tank', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'mitigation', op: 'min', target: 10000, label: '10,000+ mitigation' }] }
        ] },
    { id: 'support-network', title: 'Support Network', description: 'Keep the team alive across a sequence of increasingly demanding Support matches.', xp: 46, credits: 30, stages: [
            { label: 'Restore 5,000 health as Support', role: 'Support', requirements: [{ type: 'stat', metric: 'healing', op: 'min', target: 5000, label: '5,000+ healing' }] },
            { label: 'Win a match as Support', role: 'Support', requirements: [{ type: 'win', label: 'Win the match' }] },
            { label: 'Win as Support with 10,000 healing and 5 or fewer deaths', role: 'Support', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'healing', op: 'min', target: 10000, label: '10,000+ healing' }, { type: 'stat', metric: 'deaths', op: 'max', target: 5, label: '5 or fewer deaths' }] }
        ] },
    { id: 'clean-operations', title: 'Clean Operations', description: 'A three-match survival chain. Every stage demands discipline, not just damage.', xp: 50, credits: 34, stages: [
            { label: 'Finish a match with 5 or fewer deaths', requirements: [{ type: 'stat', metric: 'deaths', op: 'max', target: 5, label: '5 or fewer deaths' }] },
            { label: 'Finish a match with 2 or fewer deaths', requirements: [{ type: 'stat', metric: 'deaths', op: 'max', target: 2, label: '2 or fewer deaths' }] },
            { label: 'Win with zero deaths and 15+ eliminations', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'deaths', op: 'max', target: 0, label: 'Zero deaths' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 15, label: '15+ eliminations' }] }
        ] },
    { id: 'highlight-tour', title: 'Highlight Tour', description: 'Earn increasingly difficult combat highlights across separate matches.', xp: 48, credits: 32, stages: [
            { label: 'Record a 3+ player multikill', requirements: [{ type: 'stat', metric: 'multikills', op: 'min', target: 1, label: '1+ multikill' }] },
            { label: 'Earn POTG, MVP or a team kill', requirements: [{ type: 'accolade-any', keys: ['potg', 'mvp', 'teamKill'], label: 'POTG, MVP or team kill' }] },
            { label: 'Win with 2+ multikills and 12+ final blows', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'multikills', op: 'min', target: 2, label: '2+ multikills' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 12, label: '12+ final blows' }] }
        ] }
];
PERFORMANCE_CONTRACTS.easy.push({ title: 'Gravity Has Opinions', category: 'Environmental', description: 'Secure an environmental kill.', kind: 'stat', metric: 'environmentalKills', threshold: 1, points: 6, requirement: '1+ environmental kill' }, { title: 'Three at Once', category: 'Multikill', description: 'Get a 3+ player multikill.', kind: 'stat', metric: 'multikills', threshold: 1, points: 6, requirement: '1+ multikill' }, { title: 'Quick Patch', category: 'Role performance', role: 'Support', description: 'As Support, restore at least 3,500 health.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'healing', op: 'min', target: 3500, label: '3,500+ healing' }], points: 7, requirement: '3,500+ healing' });
PERFORMANCE_CONTRACTS.medium.push({ title: 'No-Death Victory', category: 'Survival', description: 'Win a match without dying.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'deaths', op: 'max', target: 0, label: 'Zero deaths' }], points: 16, requirement: 'Victory and zero deaths' }, { title: 'Environmental Control', category: 'Environmental', description: 'Secure two environmental kills in one match.', kind: 'stat', metric: 'environmentalKills', threshold: 2, points: 13, requirement: '2+ environmental kills' }, { title: 'Crowd Control', category: 'Multikill', description: 'Record two 3+ player multikills.', kind: 'stat', metric: 'multikills', threshold: 2, points: 14, requirement: '2+ multikills' }, { title: 'Long Shift Medic', category: 'Role performance', role: 'Support', description: 'As Support, restore 7,500 health.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'healing', op: 'min', target: 7500, label: '7,500+ healing' }], points: 14, requirement: '7,500+ healing' });
PERFORMANCE_CONTRACTS.hard.push({ title: 'Flawless Victory', category: 'Survival', description: 'Win the match without a single death.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'deaths', op: 'max', target: 0, label: 'Zero deaths' }], points: 22, requirement: 'Victory and zero deaths' }, { title: 'Gravity Specialist', category: 'Environmental', description: 'Secure three environmental kills in one match.', kind: 'stat', metric: 'environmentalKills', threshold: 3, points: 22, requirement: '3+ environmental kills' }, { title: 'Feed Flood', category: 'Multikill', description: 'Record three 3+ player multikills.', kind: 'stat', metric: 'multikills', threshold: 3, points: 23, requirement: '3+ multikills' }, { title: 'Emergency Ward', category: 'Role performance', role: 'Support', description: 'As Support, restore 10,000 health and finish with 4 or fewer deaths.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'healing', op: 'min', target: 10000, label: '10,000+ healing' }, { type: 'stat', metric: 'deaths', op: 'max', target: 4, label: '4 or fewer deaths' }], points: 24, requirement: '10,000+ healing and 4 or fewer deaths' });
PERFORMANCE_CONTRACTS.insane.push({ title: 'Perfect Engagement', category: 'Survival', description: 'Win with 20+ eliminations and zero deaths.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 20, label: '20+ eliminations' }, { type: 'stat', metric: 'deaths', op: 'max', target: 0, label: 'Zero deaths' }], points: 42, requirement: 'Victory, 20+ eliminations and zero deaths' }, { title: 'Environmental Menace', category: 'Environmental', description: 'Secure three environmental kills in one match.', kind: 'stat', metric: 'environmentalKills', threshold: 3, points: 39, requirement: '3+ environmental kills' }, { title: 'Fourfold Feed', category: 'Multikill', description: 'Record four 3+ player multikills.', kind: 'stat', metric: 'multikills', threshold: 4, points: 42, requirement: '4+ multikills' }, { title: 'Field Hospital', category: 'Role performance', role: 'Support', description: 'As Support, restore 15,000 health and finish with 3 or fewer deaths.', kind: 'challenge', requirements: [{ type: 'stat', metric: 'healing', op: 'min', target: 15000, label: '15,000+ healing' }, { type: 'stat', metric: 'deaths', op: 'max', target: 3, label: '3 or fewer deaths' }], points: 44, requirement: '15,000+ healing and 3 or fewer deaths' });
PERFORMANCE_CONTRACTS.impossible.push({ title: 'Deathless Domination', category: 'Survival', description: 'Win with 30+ eliminations and no deaths.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 30, label: '30+ eliminations' }, { type: 'stat', metric: 'deaths', op: 'max', target: 0, label: 'Zero deaths' }], points: 62, requirement: 'Victory, 30+ eliminations and zero deaths' }, { title: 'Gravity Is Optional', category: 'Environmental', description: 'Win after securing four environmental kills.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'environmentalKills', op: 'min', target: 4, label: '4+ environmental kills' }], points: 60, requirement: 'Victory and 4+ environmental kills' }, { title: 'Fivefold Feed', category: 'Multikill', description: 'Record five 3+ player multikills.', kind: 'stat', metric: 'multikills', threshold: 5, points: 62, requirement: '5+ multikills' }, { title: 'Unbreakable Lifeline', category: 'Role performance', role: 'Support', description: 'As Support, win with 20,000 healing and zero deaths.', kind: 'challenge', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'healing', op: 'min', target: 20000, label: '20,000+ healing' }, { type: 'stat', metric: 'deaths', op: 'max', target: 0, label: 'Zero deaths' }], points: 66, requirement: 'Victory, 20,000+ healing and zero deaths' });
BONUS_OBJECTIVES.easy.push({ kind: 'stat', metric: 'healing', op: 'min', target: 2500, label: 'Restore 2,500 or more health' }, { kind: 'stat', metric: 'environmentalKills', op: 'min', target: 1, label: 'Secure an environmental kill' });
BONUS_OBJECTIVES.medium.push({ kind: 'stat', metric: 'mitigation', op: 'min', target: 5000, label: 'Mitigate 5,000 or more damage' }, { kind: 'stat', metric: 'environmentalKills', op: 'min', target: 1, label: 'Secure an environmental kill' }, { kind: 'stat', metric: 'multikills', op: 'min', target: 1, label: 'Record a 3+ player multikill' });
BONUS_OBJECTIVES.hard.push({ kind: 'stat', metric: 'healing', op: 'min', target: 9000, label: 'Restore 9,000 or more health' }, { kind: 'stat', metric: 'environmentalKills', op: 'min', target: 2, label: 'Secure 2 environmental kills' }, { kind: 'stat', metric: 'multikills', op: 'min', target: 2, label: 'Record 2 multikills' });
BONUS_OBJECTIVES.insane.push({ kind: 'stat', metric: 'healing', op: 'min', target: 15000, label: 'Restore 15,000 or more health' }, { kind: 'stat', metric: 'environmentalKills', op: 'min', target: 3, label: 'Secure 3 environmental kills' }, { kind: 'stat', metric: 'multikills', op: 'min', target: 3, label: 'Record 3 multikills' });
BONUS_OBJECTIVES.impossible.push({ kind: 'stat', metric: 'healing', op: 'min', target: 20000, label: 'Restore 20,000 or more health' }, { kind: 'stat', metric: 'environmentalKills', op: 'min', target: 4, label: 'Secure 4 environmental kills' }, { kind: 'stat', metric: 'multikills', op: 'min', target: 4, label: 'Record 4 multikills' }, { kind: 'stat', metric: 'deaths', op: 'max', target: 0, label: 'Finish with zero deaths' });
const _freshStateContractFeatures = freshState;
freshState = function () {
    const fresh = _freshStateContractFeatures();
    fresh.contractChainOffer = null;
    fresh.activeContractChain = null;
    fresh.contractChainHistory = [];
    fresh.contractChainsCompleted = 0;
    fresh.bossOffer = null;
    fresh.bossBoardsSinceOffer = 0;
    fresh.contractSource = null;
    fresh.difficultyMasteryClaims = [];
    fresh.difficultyMasteryInitialized = true;
    return fresh;
};
function normalizedBoardCounts() {
    return { ...CONTRACT_BOARD_DEFAULTS };
}
function normalizeContractFeatureState() {
    delete state.boardSettings;
    if (!Array.isArray(state.contractChainHistory))
        state.contractChainHistory = [];
    if (!Number.isFinite(state.contractChainsCompleted))
        state.contractChainsCompleted = state.contractChainHistory.length;
    if (!Number.isFinite(state.bossBoardsSinceOffer))
        state.bossBoardsSinceOffer = 4;
    if (!state.contractChainOffer && !state.activeContractChain)
        state.contractChainOffer = makeContractChainOffer();
    if (!state.bossOffer && state.bossBoardsSinceOffer >= 4) {
        state.bossOffer = makeBossContract();
        state.bossBoardsSinceOffer = 0;
    }
    if (!Number.isFinite(state.contractStreak))
        state.contractStreak = 0;
    if (!Number.isFinite(state.bestContractStreak))
        state.bestContractStreak = 0;
    if (!Array.isArray(state.difficultyMasteryClaims))
        state.difficultyMasteryClaims = [];
    if (typeof state.difficultyMasteryInitialized !== 'boolean') {
        state.difficultyMasteryInitialized = true;
        const records = contractResultRows();
        for (const level of CONTRACT_DIFFICULTY_LEVELS) {
            const count = records.filter(row => row.difficulty === level && row.success).length;
            for (const tier of CONTRACT_DIFFICULTY_MASTERY[level])
                if (count >= tier.target)
                    state.difficultyMasteryClaims.push(`${level}-${tier.target}`);
        }
    }
    if (state.bossOffer && !isUsableContract(state.bossOffer))
        state.bossOffer = null;
    if (state.activeContractChain && (!Array.isArray(state.activeContractChain.stages) || !state.activeContractChain.stages.length))
        state.activeContractChain = null;
    if (state.contractChainOffer && (!Array.isArray(state.contractChainOffer.stages) || !state.contractChainOffer.stages.length))
        state.contractChainOffer = null;
}
const _normalizeExpansionStateContractFeatures = normalizeExpansionState;
normalizeExpansionState = function (...args) {
    _normalizeExpansionStateContractFeatures(...args);
    normalizeContractFeatureState();
};
function makeContractChainOffer() {
    const template = pick(CONTRACT_CHAIN_TEMPLATES);
    return { ...template, id: `${template.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, stages: template.stages.map(stage => ({ ...stage, requirements: stage.requirements.map(req => ({ ...req })) })), stageIndex: 0, failedMatches: 0, acceptedAt: null };
}
function makeBossContract() {
    const jobs = [
        { role: 'Tank', title: 'Warden of the Breach', description: 'Win as Tank with 18,000 mitigation, 25 eliminations and no more than 4 deaths.', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'mitigation', op: 'min', target: 18000, label: '18,000+ mitigation' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 25, label: '25+ eliminations' }, { type: 'stat', metric: 'deaths', op: 'max', target: 4, label: '4 or fewer deaths' }] },
        { role: 'Damage', title: 'No Survivors', description: 'Win as Damage with 35 eliminations, 20 final blows, 2 multikills and no more than 4 deaths.', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 35, label: '35+ eliminations' }, { type: 'stat', metric: 'finalBlows', op: 'min', target: 20, label: '20+ final blows' }, { type: 'stat', metric: 'multikills', op: 'min', target: 2, label: '2+ multikills' }, { type: 'stat', metric: 'deaths', op: 'max', target: 4, label: '4 or fewer deaths' }] },
        { role: 'Support', title: 'Guardian Under Fire', description: 'Win as Support with 20,000 healing, 20 eliminations and no more than 3 deaths.', requirements: [{ type: 'win', label: 'Win the match' }, { type: 'stat', metric: 'healing', op: 'min', target: 20000, label: '20,000+ healing' }, { type: 'stat', metric: 'eliminations', op: 'min', target: 20, label: '20+ eliminations' }, { type: 'stat', metric: 'deaths', op: 'max', target: 3, label: '3 or fewer deaths' }] }
    ];
    const job = pick(jobs);
    const contract = makeContract({ title: job.title, category: 'Boss contract', description: job.description, points: 95, kind: 'challenge', difficulty: 'impossible', eligibleNames: rolePool([job.role]), extra: { targetRole: job.role, requirements: job.requirements, requirementMode: 'all', requirement: 'Boss contract, complete every condition', isBoss: true } });
    contract.boss = true;
    return contract;
}
buildBoard = function (keep = []) {
    normalizeContractFeatureState();
    const counts = normalizedBoardCounts();
    const recent = new Set([...(state.logs || []).slice(0, 24).map(x => x.contract), ...(state.board || []).map(x => x.title), ...keep.map(x => x.title)]);
    const pinned = (state.pinnedContracts || []).map(id => (state.board || []).find(item => item.id === id)).filter(Boolean);
    const candidates = [...keep, ...pinned.filter(item => !keep.some(kept => kept.id === item.id))];
    const next = [];
    const usedIds = new Set();
    const usedFamilies = new Set();
    for (const level of CONTRACT_DIFFICULTY_LEVELS) {
        const target = counts[level];
        const kept = candidates.filter(item => item?.difficulty === level && !usedIds.has(item.id)).slice(0, target);
        for (const item of kept) {
            next.push(item);
            usedIds.add(item.id);
            usedFamilies.add(contractDiversityFamily(item));
        }
    }
    const hasAssignment = next.some(isRoleOrHeroAssignment);
    const assignmentLevels = CONTRACT_DIFFICULTY_LEVELS.filter(level => ['easy', 'medium', 'hard'].includes(level) && next.filter(item => item.difficulty === level).length < counts[level]);
    if (!hasAssignment && assignmentLevels.length) {
        const level = pick(assignmentLevels);
        const pool = offerPool(level).filter(isRoleOrHeroAssignment);
        const fresh = pool.filter(item => !recent.has(item.title));
        const assignment = pick(fresh.length ? fresh : pool);
        if (assignment) {
            next.push(assignment);
            usedIds.add(assignment.id);
            recent.add(assignment.title);
            usedFamilies.add(contractDiversityFamily(assignment));
        }
    }
    for (const level of CONTRACT_DIFFICULTY_LEVELS) {
        const target = counts[level];
        let current = next.filter(item => item.difficulty === level).length;
        let attempts = 0;
        while (current < target && attempts < target * 20 + 20) {
            attempts++;
            const pool = offerPool(level).filter(item => !usedIds.has(item.id));
            const fresh = pool.filter(item => !recent.has(item.title));
            const chosen = chooseBoardOffer(fresh.length ? fresh : pool, recent, usedFamilies);
            if (!chosen)
                break;
            next.push(chosen);
            usedIds.add(chosen.id);
            recent.add(chosen.title);
            usedFamilies.add(contractDiversityFamily(chosen));
            current++;
        }
    }
    state.board = CONTRACT_DIFFICULTY_LEVELS.flatMap(level => next.filter(item => item.difficulty === level));
    state.pinnedContracts = (state.pinnedContracts || []).filter(id => state.board.some(item => item.id === id));
    state.linkedContracts = (state.linkedContracts || []).filter(id => state.board.some(item => item.id === id));
    boardCounter++;
    if (!state.contractChainOffer && !state.activeContractChain)
        state.contractChainOffer = makeContractChainOffer();
    if (!state.bossOffer) {
        state.bossBoardsSinceOffer = (state.bossBoardsSinceOffer || 0) + 1;
        if (state.bossBoardsSinceOffer >= 5 || Math.random() < .18) {
            state.bossOffer = makeBossContract();
            state.bossBoardsSinceOffer = 0;
        }
    }
};
function bonusPayoutFor(difficulty) { return CONTRACT_BONUS_PAYOUTS[difficulty] || CONTRACT_BONUS_PAYOUTS.easy; }
const _renderContractRowFeatures = renderContractRow;
renderContractRow = function (contract, index) {
    let html = _renderContractRowFeatures(contract, index);
    if (contract?.bonus) {
        const payout = bonusPayoutFor(contract.difficulty);
        html = html.replace('<span>Optional bonus</span>', `<span>Optional bonus (+${payout.xp} XP, +${payout.credits} credits):</span>`);
    }
    return html;
};
const _renderAcceptedJobFeatures = renderAcceptedJob;
renderAcceptedJob = function (target, contract) {
    _renderAcceptedJobFeatures(target, contract);
    if (contract?.bonus) {
        const payout = bonusPayoutFor(contract.difficulty);
        const detail = $(target)?.querySelector('.bonus-detail span');
        if (detail)
            detail.textContent = `Bonus payout: +${payout.xp} XP / +${payout.credits} credits if achieved.`;
    }
};
const _inspectContractFeatures = inspectContract;
inspectContract = function (index) {
    _inspectContractFeatures(index);
    const contract = state.board[index];
    if (contract?.bonus) {
        const detail = $('modalContent')?.querySelector('.bonus-detail span');
        if (detail) {
            const payout = bonusPayoutFor(contract.difficulty);
            detail.textContent = `Bonus payout: +${payout.xp} XP / +${payout.credits} credits.`;
        }
    }
};
function acceptBossContract() {
    if (state.phase !== 'board' || !state.bossOffer)
        return;
    const contract = state.bossOffer;
    if ((state.run?.hardContractsOwed || 0) > 0 && !contractIsAtLeast(contract.difficulty, 'hard'))
        return;
    state.contract = contract;
    state.contractSource = 'boss';
    state.bossOffer = null;
    state.pendingLinkedContracts = [];
    state.activeLinkedContracts = [];
    state.linkedContracts = [];
    state.hero = null;
    state.phase = 'hero';
    activeFilter = 'All';
    $('heroSearch').value = '';
    save();
    if (currentRunModifier().id === 'random-deployment') {
        const list = eligibleHeroes();
        if (list.length) {
            chooseHero(pick(list).name);
            toast(`Random deployment: ${state.hero.name}.`);
            return;
        }
    }
    renderHeroSelect();
    showView('hero');
}
const _acceptContractFeatures = acceptContract;
acceptContract = function (index) {
    _acceptContractFeatures(index);
    if (state.contract && state.phase !== 'board')
        state.contractSource = 'board';
};
function inspectBossContract() {
    const contract = state.bossOffer;
    if (!contract)
        return;
    const objectives = (contract.requirements || []).map(item => `<li>${escapeHTML(item.label)}</li>`).join('');
    openModal(contract.title, 'A rare Boss contract. Every condition must be met in the same match.', 'Accept boss contract', acceptBossContract, `<dl class="details-list"><dt>Difficulty</dt><dd>Impossible (boss)</dd><dt>Eligible heroes</dt><dd>${escapeHTML(contractEligibilityText(contract))}</dd><dt>Conditions</dt><dd><ul>${objectives}</ul></dd><dt>Base reward</dt><dd>+${contract.points} XP plus ${3 + Math.floor(contract.points / 2)} credits</dd></dl>`);
}
function acceptContractChainOffer() {
    if (state.phase !== 'board' || state.activeContractChain || !state.contractChainOffer)
        return;
    state.activeContractChain = { ...state.contractChainOffer, stages: state.contractChainOffer.stages.map(stage => ({ ...stage, requirements: stage.requirements.map(req => ({ ...req })) })), stageIndex: 0, failedMatches: 0, acceptedAt: Date.now() };
    state.contractChainOffer = null;
    save();
    renderContractOfficeExtras();
    toast('Multi-match contract chain accepted. Progress carries over between matches.', 'objective');
}
function abandonContractChain() {
    if (!state.activeContractChain)
        return;
    openModal('Abandon contract chain', 'This will discard the current chain and its unfinished stages.', 'Abandon chain', () => { const { stageIndex, failedMatches, acceptedAt, ...original } = state.activeContractChain; original.stages = (original.stages || []).map(({ completed, completedAt, completedWith, ...stage }) => stage); state.activeContractChain = null; state.contractChainOffer = original; save(); renderAll(); toast('Contract chain abandoned. It stays on offer.'); });
}
function processActiveContractChain(hero, won, performance, result) {
    const chain = state.activeContractChain;
    if (!chain)
        return null;
    const index = chain.stageIndex || 0, stage = chain.stages[index];
    if (!stage)
        return null;
    const roleMet = !stage.role || hero.role === stage.role;
    const requirementsMet = (stage.requirements || []).every(requirement => requirementMet(requirement, hero, won, performance));
    if (!roleMet || !requirementsMet) {
        chain.failedMatches = (chain.failedMatches || 0) + 1;
        return { advanced: false, message: `Chain stage ${index + 1} not yet complete: ${stage.label}.` };
    }
    stage.completed = true;
    stage.completedAt = Date.now();
    stage.completedWith = hero.name;
    chain.stageIndex = index + 1;
    result.chainStageCompleted = stage.label;
    if (chain.stageIndex >= chain.stages.length) {
        const reward = { xp: chain.xp, credits: chain.credits };
        state.points += reward.xp;
        state.credits += reward.credits;
        if (state.run) {
            state.run.xp += reward.xp;
            state.run.credits += reward.credits;
        }
        state.contractChainsCompleted = (state.contractChainsCompleted || 0) + 1;
        state.contractChainHistory.unshift({ id: chain.id, title: chain.title, completedAt: Date.now(), xp: reward.xp, credits: reward.credits, stages: chain.stages.length });
        state.contractChainHistory = state.contractChainHistory.slice(0, 30);
        result.chainCompleted = chain.title;
        result.chainXP = reward.xp;
        result.chainCredits = reward.credits;
        const message = `Contract chain completed: ${chain.title} (+${reward.xp} XP / +${reward.credits} credits).`;
        state.activeContractChain = null;
        state.contractChainOffer = makeContractChainOffer();
        return { advanced: true, completed: true, xp: reward.xp, credits: reward.credits, message };
    }
    return { advanced: true, completed: false, message: `Contract chain advanced: stage ${chain.stageIndex}/${chain.stages.length} complete.` };
}
function renderContractOfficeExtras() {
    const host = $('contractOfficeExtras');
    if (!host)
        return;
    let chain = '';
    if (state.activeContractChain) {
        const active = state.activeContractChain, completed = Math.min(active.stageIndex || 0, active.stages.length), percent = completed / active.stages.length * 100;
        chain = `<section class="office-card chain-card"><div class="office-card-head"><div><span class="office-eyebrow">Multi-match assignment</span><h3>${escapeHTML(active.title)}</h3></div><span class="office-count">${completed}/${active.stages.length} stages</span></div><p>${escapeHTML(active.description)}</p><div class="progress"><div class="progress-fill" style="width:${percent}%"></div></div><div class="chain-stages">${active.stages.map((stage, index) => `<div class="chain-stage ${index < completed ? 'done' : index === completed ? 'current' : ''}"><span>${index < completed ? '✓' : index + 1}</span><div><b>${escapeHTML(stage.label)}</b>${stage.role ? `<small>${escapeHTML(stage.role)} only</small>` : ''}</div></div>`).join('')}</div><div class="office-card-foot"><span>Progress is saved between matches, ${active.failedMatches || 0} attempts without advancing</span><button type="button" class="btn btn-small" data-abandon-chain>Abandon chain</button></div></section>`;
    }
    else if (state.contractChainOffer) {
        const offer = state.contractChainOffer;
        chain = `<section class="office-card chain-card"><div class="office-card-head"><div><span class="office-eyebrow">Multi-match assignment</span><h3>${escapeHTML(offer.title)}</h3></div><span class="office-count">${offer.stages.length} stages</span></div><p>${escapeHTML(offer.description)}</p><div class="chain-stages">${offer.stages.map((stage, index) => `<div class="chain-stage"><span>${index + 1}</span><div><b>${escapeHTML(stage.label)}</b>${stage.role ? `<small>${escapeHTML(stage.role)} only</small>` : ''}</div></div>`).join('')}</div><div class="office-card-foot"><span>Reward: +${offer.xp} XP / +${offer.credits} CR, one stage can clear per match</span><button type="button" class="btn btn-small btn-primary" data-accept-chain ${state.phase !== 'board' ? 'disabled' : ''}>Accept chain</button></div></section>`;
    }
    else {
        chain = `<section class="office-card chain-card"><div class="office-card-head"><div><span class="office-eyebrow">Multi-match assignment</span><h3>Contract chain unavailable</h3></div></div><p>A new chain will appear after the current assignment is resolved.</p></section>`;
    }
    let boss = '';
    if (state.bossOffer) {
        const offer = state.bossOffer;
        boss = `<section class="office-card boss-card"><div class="office-card-head"><div><span class="office-eyebrow">Rare high-risk offer</span><h3>${escapeHTML(offer.title)}</h3></div><span class="boss-tag">Boss</span></div><p>${escapeHTML(offer.description)}</p><div class="boss-requirement-list">${offer.requirements.map(req => `<span>${escapeHTML(req.label)}</span>`).join('')}</div><div class="office-card-foot"><span>+${offer.points} XP, ${escapeHTML(contractEligibilityText(offer))}</span><div class="office-inline-actions"><button type="button" class="btn btn-small" data-inspect-boss>Inspect</button><button type="button" class="btn btn-small btn-primary" data-accept-boss ${state.phase !== 'board' ? 'disabled' : ''}>Accept boss contract</button></div></div></section>`;
    }
    else {
        boss = `<section class="office-card boss-card boss-quiet"><div class="office-card-head"><div><span class="office-eyebrow">Rare high-risk offer</span><h3>No boss signal detected</h3></div><span class="boss-tag">Rare</span></div><p>Boss contracts are uncommon. Keep completing matches or refreshing the board; an offer is guaranteed within five board rotations.</p></section>`;
    }
    host.innerHTML = `<div class="contract-office-grid">${chain}${boss}</div>`;
}
function contractResultRows() {
    const rows = [];
    for (const result of state.results || []) {
        const performance = result.performance && typeof result.performance === 'object' ? result.performance : {};
        if (CONTRACT_DIFFICULTY_LEVELS.includes(result.difficulty))
            rows.push({ hero: result.hero, role: result.role, difficulty: result.difficulty, success: !!result.success, xp: Number(result.points) || 0, credits: Number(result.credits) || 0, at: result.at || 0, boss: !!result.boss, performance });
        for (const linked of result.combinedContracts || []) {
            if (!CONTRACT_DIFFICULTY_LEVELS.includes(linked.difficulty))
                continue;
            rows.push({ hero: linked.hero || result.hero, role: result.role, difficulty: linked.difficulty, success: !!linked.success, xp: Number(linked.xp) || 0, credits: Number(linked.credits) || 0, at: result.at || 0, boss: false, performance });
        }
    }
    return rows;
}
function processDifficultyMasteryRewards() {
    const rows = contractResultRows(), messages = [];
    for (const level of CONTRACT_DIFFICULTY_LEVELS) {
        const completed = rows.filter(row => row.difficulty === level && row.success).length;
        for (const tier of CONTRACT_DIFFICULTY_MASTERY[level]) {
            const id = `${level}-${tier.target}`;
            if (completed < tier.target || (state.difficultyMasteryClaims || []).includes(id))
                continue;
            state.difficultyMasteryClaims.push(id);
            state.points += tier.xp;
            state.credits += tier.credits;
            if (state.run) {
                state.run.xp += tier.xp;
                state.run.credits += tier.credits;
            }
            messages.push(`${level.toUpperCase()} mastery reached ${tier.rank}: +${tier.xp} XP / +${tier.credits} CR.`);
            if (tier === CONTRACT_DIFFICULTY_MASTERY[level][CONTRACT_DIFFICULTY_MASTERY[level].length - 1])
                grantSpecialAward(`contract-difficulty-${level}`, `${level[0].toUpperCase() + level.slice(1)} mastery insignia`, `Reached the highest contract mastery rank for ${level} difficulty.`, 'mastery');
        }
    }
    return messages;
}
function renderDifficultyMastery() {
    const host = $('difficultyMastery');
    if (!host)
        return;
    const rows = contractResultRows();
    host.innerHTML = `<div class="difficulty-mastery-grid">${CONTRACT_DIFFICULTY_LEVELS.map(level => {
        const completed = rows.filter(row => row.difficulty === level && row.success).length;
        const next = CONTRACT_DIFFICULTY_MASTERY[level].find(tier => completed < tier.target);
        const current = CONTRACT_DIFFICULTY_MASTERY[level].filter(tier => completed >= tier.target).slice(-1)[0];
        const percent = next ? Math.min(100, completed / next.target * 100) : 100;
        return `<article class="difficulty-mastery-card"><div class="difficulty-mastery-head"><span class="grade ${level}">${level}</span><b>${current ? escapeHTML(current.rank) : 'Unranked'}</b></div><div class="difficulty-mastery-count">${completed} completed${next ? `, ${next.target - completed} to ${next.rank}` : ', MAX RANK'}</div><div class="progress"><div class="progress-fill" style="width:${percent}%"></div></div><div class="difficulty-mastery-milestones">${CONTRACT_DIFFICULTY_MASTERY[level].map(tier => `<span class="${completed >= tier.target ? 'earned' : ''}">${tier.target}, ${escapeHTML(tier.rank)}</span>`).join('')}</div></article>`;
    }).join('')}</div>`;
}
function renderContractStatistics() {
    const host = $('contractStatistics');
    if (!host)
        return;
    const rows = contractResultRows();
    const metricValue = (row, key) => Math.max(0, Number(row.performance?.[key]) || 0);
    const summarize = items => {
        const completed = items.filter(row => row.success).length, failed = items.length - completed;
        const best = key => items.reduce((value, row) => Math.max(value, metricValue(row, key)), 0);
        return { attempts: items.length, completed, failed, completionRate: items.length ? Math.round(completed / items.length * 100) : 0, failureRate: items.length ? Math.round(failed / items.length * 100) : 0, xp: items.reduce((sum, row) => sum + row.xp, 0), credits: items.reduce((sum, row) => sum + row.credits, 0), bestElims: best('eliminations'), bestFinalBlows: best('finalBlows'), bestDamage: best('damage') };
    };
    const difficultyRows = CONTRACT_DIFFICULTY_LEVELS.map(level => ({ level, ...summarize(rows.filter(row => row.difficulty === level)) }));
    const heroes = {};
    for (const row of rows) {
        if (!row.hero)
            continue;
        const item = heroes[row.hero] || (heroes[row.hero] = { matches: [], role: row.role });
        item.matches.push(row);
    }
    const heroRows = Object.entries(heroes).map(([name, item]) => [name, { ...summarize(item.matches), role: item.role }]).sort((a, b) => b[1].attempts - a[1].attempts || b[1].completed - a[1].completed || a[0].localeCompare(b[0]));
    const recordMetrics = [['Eliminations', 'eliminations'], ['Final blows', 'finalBlows'], ['Damage', 'damage'], ['Healing', 'healing'], ['Mitigation', 'mitigation'], ['Environmental kills', 'environmentalKills'], ['Multikills', 'multikills']];
    const records = recordMetrics.map(([label, key]) => {
        const best = rows.reduce((current, row) => { const value = metricValue(row, key); return value > current.value ? { value, hero: row.hero || 'Unknown' } : current; }, { value: 0, hero: '—' });
        return { label, ...best };
    });
    const deathless = rows.filter(row => metricValue(row, 'deaths') === 0);
    records.push({ label: 'Deathless matches', value: deathless.length, hero: deathless.length ? ([...new Set(deathless.map(row => row.hero).filter(Boolean))].length === 1 ? deathless[0].hero : 'Multiple heroes') : '—' });
    const currentStreak = Number(state.run?.contractStreak) || 0, bestRunStreak = Number(state.run?.bestContractStreak) || 0, lifetimeStreak = Number(state.bestContractStreak) || bestRunStreak;
    const nextStreak = currentStreak + 1, nextBonusXp = Math.min(20, Math.max(0, (nextStreak - 1) * 2)), nextBonusCredits = Math.min(10, Math.max(0, nextStreak - 1));
    const tierCards = difficultyRows.map(row => `<article class="contract-stat-tier-card"><div class="contract-stat-tier-head"><span class="grade ${row.level}">${row.level}</span><b>${row.completionRate}% completed</b></div><div class="contract-stat-tier-counts"><span>${row.attempts} attempts</span><span>${row.completed} done</span><span>${row.failed} missed</span></div><div class="contract-stat-tier-rates"><span>Completion <b>${row.completionRate}%</b></span><span>Failure <b>${row.failureRate}%</b></span></div><div class="contract-stat-tier-record">Best: ${row.bestElims} eliminations, ${row.bestFinalBlows} final blows, ${row.bestDamage.toLocaleString()} damage</div><div class="contract-stat-tier-reward">Earned: +${row.xp.toLocaleString()} XP / +${row.credits.toLocaleString()} CR</div></article>`).join('');
    const heroCards = heroRows.length ? heroRows.map(([name, item]) => `<article class="contract-stat-hero-card"><div class="contract-stat-hero-head"><b>${escapeHTML(name)}</b><small class="role-${roleClass(item.role)}">${escapeHTML(item.role || '')}</small></div><div class="contract-stat-hero-summary">${item.attempts} attempts, ${item.completed} completed, ${item.failed} failed</div><div class="contract-stat-hero-rates"><span>Completion <b>${item.completionRate}%</b></span><span>Failure <b>${item.failureRate}%</b></span></div><div class="contract-stat-hero-record">Best: ${item.bestElims} eliminations, ${item.bestFinalBlows} final blows, ${item.bestDamage.toLocaleString()} damage</div><div class="contract-stat-hero-reward">Rewards: +${item.xp.toLocaleString()} XP / +${item.credits.toLocaleString()} CR</div></article>`).join('') : '<div class="empty">Hero contract statistics will appear after your first contract.</div>';
    host.innerHTML = `<section class="contract-streak-panel"><div class="contract-stat-subhead">Completion streaks</div><div class="contract-streak-metrics"><div><span>Current streak</span><b>${currentStreak}</b></div><div><span>Best this run</span><b>${bestRunStreak}</b></div><div><span>Lifetime record</span><b>${lifetimeStreak}</b></div><div><span>Next success bonus</span><b>+${nextBonusXp} XP / +${nextBonusCredits} CR</b></div></div><p>Each consecutive completed contract increases the payout by +2 XP and +1 credit, up to +20 XP / +10 credits. Missing a contract resets the current run streak.</p></section><div class="contract-stat-subhead">By difficulty</div><div class="contract-stat-difficulty-grid">${tierCards}</div><div class="contract-stat-subhead">Career performance records</div><div class="contract-stat-record-grid">${records.map(record => `<article class="contract-stat-record-card"><span>${record.label}</span><b>${record.value.toLocaleString()}</b><small>${escapeHTML(record.hero)}</small></article>`).join('')}</div><div class="contract-stat-subhead">By hero</div><div class="contract-stat-hero-grid">${heroCards}</div><div class="contract-stat-foot">${rows.length} recorded contract attempts, includes combined contracts, boss contracts: ${rows.filter(row => row.boss && row.success).length} completed</div>`;
}
const _saveContractFeatures = save;
save = function () { normalizeContractFeatureState(); _saveContractFeatures(); };
const _renderBoardContractFeatures = renderBoard;
renderBoard = function () { _renderBoardContractFeatures(); renderContractOfficeExtras(); };
const _renderCareerContractFeatures = renderCareer;
renderCareer = function () { _renderCareerContractFeatures(); renderDifficultyMastery(); renderContractStatistics(); };
const _renderAllContractFeatures = renderAll;
renderAll = function () { _renderAllContractFeatures(); renderContractOfficeExtras(); renderDifficultyMastery(); renderContractStatistics(); };
const _completeContractContractFeatures = completeContract;
completeContract = function (won) {
    if (state.phase !== 'match' || !state.contract || !state.hero)
        return;
    const contract = state.contract ? { ...state.contract, bonus: state.contract.bonus ? { ...state.contract.bonus } : null, requirements: state.contract.requirements?.map(req => ({ ...req })) } : null;
    const hero = state.hero ? { ...state.hero } : null;
    const performance = readPerformance();
    const bonusMet = contractBonusMet(contract, won, performance);
    const wasBoss = state.contractSource === 'boss' || !!contract?.boss;
    _completeContractContractFeatures(won);
    const result = state.results[state.results.length - 1];
    if (!result || !hero)
        return;
    const updates = [];
    if (wasBoss) {
        result.boss = true;
        result.bossTitle = contract.title;
    }
    if (bonusMet && result.success) {
        const payout = bonusPayoutFor(contract.difficulty);
        state.points += payout.xp;
        state.credits += payout.credits;
        if (state.run) {
            state.run.xp += payout.xp;
            state.run.credits += payout.credits;
        }
        result.points = (Number(result.points) || 0) + payout.xp;
        result.credits = (Number(result.credits) || 0) + payout.credits;
        result.bonusXP = payout.xp;
        result.bonusCredits = payout.credits;
        updates.push(`Bonus payout: +${payout.xp} XP / +${payout.credits} credits.`);
    }
    const chainUpdate = processActiveContractChain(hero, won, performance, result);
    if (chainUpdate) {
        updates.push(chainUpdate.message);
        if (chainUpdate.completed)
            toast('Multi-match contract chain completed.', 'objective');
        else if (chainUpdate.advanced)
            toast('Contract chain stage completed.', 'objective');
    }
    state.contractSource = null;
    updates.push(...processDifficultyMasteryRewards());
    if (updates.length && $('modalContent'))
        $('modalContent').insertAdjacentHTML('beforeend', `<div class="after-action-note expansion-note"><b>Contract office updates</b>${updates.map(item => `<span>${escapeHTML(item)}</span>`).join('')}</div>`);
    if (bonusMet && result.success && $('modalContent')) {
        const note = $('modalContent').querySelector('.bonus-detail span');
        if (note) {
            const payout = bonusPayoutFor(contract.difficulty);
            note.textContent = `Bonus objective complete, +${payout.xp} XP / +${payout.credits} credits.`;
        }
    }
    save();
    renderAll();
};
$('contractOfficeExtras')?.addEventListener('click', event => {
    const target = event.target.closest('button');
    if (!target)
        return;
    if (target.matches('[data-accept-chain]')) {
        acceptContractChainOffer();
        return;
    }
    if (target.matches('[data-abandon-chain]')) {
        abandonContractChain();
        return;
    }
    if (target.matches('[data-inspect-boss]')) {
        inspectBossContract();
        return;
    }
    if (target.matches('[data-accept-boss]')) {
        acceptBossContract();
        return;
    }
});
document.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => { const tab = button.dataset.tab; if (tab === 'dispatch' && state.phase === 'hero') {
    renderHeroSelect();
    showView('hero');
    return;
} if (tab === 'dispatch' && state.phase === 'match') {
    renderMatch();
    showView('match');
    return;
} showView(tab); if (tab === 'operations')
    renderOperations(); if (tab === 'challenges')
    renderChallenges(); if (tab === 'mastery')
    renderHeroMastery(); if (tab === 'achievements')
    renderAchievements(); if (tab === 'profile')
    renderProfile(); if (tab === 'collection')
    renderCollection(); if (tab === 'career')
    renderCareer(); if (tab === 'shop')
    renderShop(); }));
$('dashboardDispatchBtn').addEventListener('click', () => { if (state.phase === 'hero') {
    renderHeroSelect();
    showView('hero');
}
else if (state.phase === 'match') {
    renderMatch();
    showView('match');
}
else
    showView('dispatch'); });
$('dashboardOperationsBtn').addEventListener('click', () => { renderOperations(); showView('operations'); });
$('dashboardDirective')?.addEventListener('click', () => { renderOperations(); showView('operations'); });
$('dashboardShopBtn').addEventListener('click', () => { renderShop(); showView('shop'); });
$('dashboardContracts').addEventListener('click', event => { const button = event.target.closest('[data-dashboard-inspect]'); if (button)
    inspectContract(Number(button.dataset.dashboardInspect)); });
$('dashboardAssignment').addEventListener('click', event => { if (event.target.closest('#dashboardResumeBtn')) {
    if (state.phase === 'hero') {
        renderHeroSelect();
        showView('hero');
    }
    else if (state.phase === 'match') {
        renderMatch();
        showView('match');
    }
} if (event.target.closest('#dashboardOperationBtn')) {
    renderOperations();
    showView('operations');
} });
$('contractList').addEventListener('click', event => { const accept = event.target.closest('[data-accept]'); const details = event.target.closest('[data-details]'); const swap = event.target.closest('[data-swap]'); const pin = event.target.closest('[data-pin]'); if (pin) {
    pinContract(Number(pin.dataset.pin));
    return;
} if (accept) {
    acceptContract(Number(accept.dataset.accept));
    return;
} if (details) {
    inspectContract(Number(details.dataset.details));
    return;
} if (swap) {
    replaceOffer(Number(swap.dataset.swap));
} });
$('heroGrid').addEventListener('click', event => { const button = event.target.closest('[data-hero]'); if (button)
    chooseHero(button.dataset.hero); });
$('heroSearch').addEventListener('input', renderHeroSelect);
document.querySelectorAll('#heroView .filter[data-role]').forEach(button => button.addEventListener('click', () => { activeFilter = button.dataset.role; document.querySelectorAll('#heroView .filter[data-role]').forEach(item => item.classList.toggle('active', item === button)); renderHeroSelect(); }));
$('backToBoardBtn').addEventListener('click', () => { if (state.contractSource === 'boss' && state.contract && !state.bossOffer)
    state.bossOffer = state.contract; state.contractSource = null; state.contract = null; state.phase = 'board'; save(); showView('dispatch'); });
$('changeHeroBtn').addEventListener('click', () => { if (currentRunModifier().id === 'random-deployment') {
    toast('Random deployment: your hero is assigned and cannot be changed.', 'error');
    return;
} state.hero = null; state.phase = 'hero'; save(); renderHeroSelect(); showView('hero'); });
$('winBtn').addEventListener('click', () => completeContract(true));
$('lossBtn').addEventListener('click', () => completeContract(false));
document.querySelectorAll('#performanceReport input').forEach(input => { input.addEventListener('input', syncPerformance); input.addEventListener('change', syncPerformance); });
$('tokenRefreshBtn').addEventListener('click', () => refreshBoard(true));
$('creditRefreshBtn').addEventListener('click', () => buy('refresh'));
$('shopGrid').addEventListener('click', event => { const button = event.target.closest('[data-buy]'); if (button)
    buy(button.dataset.buy); });
$('shopCosmeticGrid').addEventListener('click', event => { const preview = event.target.closest('[data-preview-cosmetic]'); if (preview) {
    previewCosmetic(preview.dataset.previewCosmetic);
    return;
} const button = event.target.closest('[data-buy-cosmetic]'); if (button)
    buyCosmetic(button.dataset.buyCosmetic); });
$('shopCosmeticSearch').addEventListener('input', renderCosmeticShop);
$('shopCosmeticFilter').addEventListener('change', renderCosmeticShop);
$('titleSelect').addEventListener('change', () => { if (state.unlockedTitles.includes($('titleSelect').value)) {
    state.title = $('titleSelect').value;
    save();
    renderTop();
    renderDashboard();
    toast(`Callsign set to ${state.title}.`);
} });
function exportCareer() {
    try {
        const payload = { ...state, version: SAVE_VERSION, exportedAt: new Date().toISOString(), application: 'Overwatch Contract Office' };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob), link = document.createElement('a');
        link.href = url;
        link.download = `overwatch-contract-office-run-${state.runsStarted || 1}-backup.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        toast('Career backup exported.');
    }
    catch (error) {
        console.warn(error);
        toast('Could not export career backup.');
    }
}
function importCareerFile(file) {
    if (!file)
        return;
    const reader = new FileReader();
    reader.onload = () => {
        let imported;
        try {
            imported = JSON.parse(String(reader.result));
        }
        catch (error) {
            toast('That file is not valid JSON.');
            return;
        }
        if (!imported || !SAVE_VERSIONS.includes(imported.version) || !Array.isArray(imported.results) || !Array.isArray(imported.logs)) {
            toast('This does not look like a Contract Office career backup.');
            return;
        }
        openModal('Replace this career?', 'Importing a backup replaces the career currently stored in this browser. Export the current career first if you want to keep a copy.', 'Import backup', () => {
            const previous = localStorage.getItem(STORAGE_KEY);
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(imported));
                if (!load())
                    throw new Error('Save could not be loaded');
                renderAll();
                showView(state.phase === 'hero' ? 'hero' : state.phase === 'match' ? 'match' : 'overview');
                if (state.phase === 'hero')
                    renderHeroSelect();
                if (state.phase === 'match')
                    renderMatch();
                toast('Career backup imported.');
            }
            catch (error) {
                if (previous !== null)
                    localStorage.setItem(STORAGE_KEY, previous);
                else
                    localStorage.removeItem(STORAGE_KEY);
                console.warn(error);
                toast('Import failed. Your previous career was restored.');
            }
        }, `<p class="backup-note">${escapeHTML(imported.results.length)} match records, ${escapeHTML(imported.achievements?.length || 0)} achievements, ${escapeHTML(imported.runHistory?.length || 0)} archived runs.</p>`);
    };
    reader.onerror = () => toast('Could not read that file.');
    reader.readAsText(file);
}
function toggleSound(value) { state.settings.sound = !!value; state.settings.soundDefaultApplied = true; state.settings.soundDefaultVersion = 2; save(); renderTop(); if (state.settings.sound)
    playSound('reward'); }
$('soundBtn').addEventListener('click', () => toggleSound(!state.settings.sound));
$('soundToggle').addEventListener('change', () => toggleSound($('soundToggle').checked));
$('profileBadge').addEventListener('change', () => { state.profile.badge = $('profileBadge').value; save(); renderTop(); renderCareer(); });
$('profileAccent').addEventListener('change', () => { state.profile.accent = $('profileAccent').value; save(); renderTop(); renderCareer(); });
$('profileFrame').addEventListener('change', () => { state.profile.frame = $('profileFrame').value; save(); renderCareer(); });
$('profileBackdrop').addEventListener('change', () => { state.profile.backdrop = $('profileBackdrop').value; save(); renderCareer(); });
$('profileMotto').addEventListener('input', () => { state.profile.motto = $('profileMotto').value.slice(0, 56); $('profileMottoPreview').textContent = state.profile.motto || 'No motto set'; save(); });
$('achievementFilter').addEventListener('change', () => { achievementFilter = $('achievementFilter').value; renderAchievements(); });
$('achievementCategory').addEventListener('change', renderAchievements);
$('achievementSearch').addEventListener('input', renderAchievements);
$('fieldQuestList').addEventListener('click', event => { const button = event.target.closest('[data-quest-replace]'); if (button)
    replaceFieldQuest(Number(button.dataset.questReplace)); });
function updateProfileField(field, value) { state.profile[field] = value; save(); renderProfile(); renderTop(); }
$('profileDisplayInput').addEventListener('input', () => { state.profile.displayName = $('profileDisplayInput').value.slice(0, 24); $('profileDisplayName').textContent = state.profile.displayName || 'Operator'; save(); });
$('profileMottoInput').addEventListener('input', () => { state.profile.motto = $('profileMottoInput').value.slice(0, 56); $('profileMottoText').textContent = state.profile.motto || 'No motto set'; $('profileMottoPreview').textContent = state.profile.motto || 'No motto set'; save(); });
[['profileTitleInput', 'title'], ['profileInsigniaInput', 'badge'], ['profileAvatarStyleInput', 'avatarStyle'], ['profileAccentInput', 'accent'], ['profileFrameInput', 'frame'], ['profileBackdropInput', 'backdrop'], ['profileBannerInput', 'banner'], ['profileTypographyInput', 'typography'], ['profileLayoutInput', 'layout'], ['profileSiteThemeInput', 'siteTheme'], ['profileAuraInput', 'aura'], ['profileHeroInput', 'avatarHero']].forEach(([id, field]) => $(id).addEventListener('change', () => { if (field === 'title') {
    if (state.unlockedTitles.includes($(id).value))
        state.title = $(id).value;
}
else if (field === 'avatarHero') {
    state.profile.avatarHero = $(id).value;
    state.profile.avatarData = '';
    save();
    renderProfile();
    renderTop();
    toast($(id).value ? `${$(id).value} portrait equipped.` : 'Portrait reset to insignia.');
}
else
    updateProfileField(field, $(id).value); save(); renderAll(); }));
$('profileSetEffect')?.addEventListener('change', event => { const id = event.target.value; if (id && !(state.cosmeticSetClaims || []).includes(id)) {
    toast('Complete the cosmetic set to unlock its effect.', 'error');
    event.target.value = '';
    return;
} state.profile.setEffect = id; save(); renderProfile(); toast(id ? 'Cosmetic set effect equipped.' : 'Cosmetic set effect removed.'); });
$('profileAvatarUpload').addEventListener('change', event => applyProfileImage(event.target.files?.[0], 'avatarData'));
$('profileBannerUpload').addEventListener('change', event => applyProfileImage(event.target.files?.[0], 'bannerData'));
$('clearAvatarUpload').addEventListener('click', () => { state.profile.avatarData = ''; save(); renderProfile(); });
$('clearBannerUpload').addEventListener('click', () => { state.profile.bannerData = ''; save(); renderProfile(); });
$('profileResetBtn').addEventListener('click', () => openModal('Reset profile appearance?', 'This resets only your profile design. Your career progress, unlocks and match history remain untouched.', 'Reset appearance', () => { const old = state.profile; state.profile = { ...old, displayName: 'Operator', avatarHero: '', avatarData: '', avatarStyle: 'standard', banner: 'field', bannerData: '', accent: 'amber', frame: 'field', backdrop: 'grid', typography: 'system', layout: 'dossier', siteTheme: 'field', aura: 'none', badge: 'OW', motto: 'Ready when called' }; save(); renderProfile(); renderTop(); toast('Profile appearance reset.'); }));
$('profileExportBtn').addEventListener('click', exportCareer);
$('profileImportBtn').addEventListener('click', () => $('importSaveFile').click());
$('operationSteps').addEventListener('click', event => { const button = event.target.closest('[data-operation-branch]'); if (button)
    chooseOperationBranch(button.dataset.operationBranch); });
$('collectionFilters').addEventListener('click', event => { const button = event.target.closest('[data-collection-filter]'); if (!button)
    return; document.querySelectorAll('[data-collection-filter]').forEach(x => { x.classList.toggle('active', x === button); x.setAttribute('aria-pressed', x === button ? 'true' : 'false'); }); renderCollection(); });
$('collectionMarkViewed').addEventListener('click', () => { if (!(state.newUnlocks || []).length)
    return; markCollectionSeen(); toast('All new unlocks marked as viewed.'); });
$('collectionGrid').addEventListener('click', event => { const seen = event.target.closest('[data-mark-collection-seen]'); if (seen) {
    markCollectionSeen(seen.dataset.markCollectionSeen);
    return;
} const cosmeticPreviewButton = event.target.closest('[data-preview-cosmetic]'); if (cosmeticPreviewButton) {
    previewCosmetic(cosmeticPreviewButton.dataset.previewCosmetic);
    return;
} const visitShop = event.target.closest('[data-visit-shop-cosmetic]'); if (visitShop) {
    const item = COSMETIC_CATALOG.find(entry => entry.id === visitShop.dataset.visitShopCosmetic);
    if (item) {
        $('shopCosmeticSearch').value = item.name;
        $('shopCosmeticFilter').value = item.type;
        renderShop();
        showView('shop');
    }
    return;
} const button = event.target.closest('[data-equip-cosmetic]'); if (button) {
    equipCosmetic(button.dataset.equipCosmetic);
    return;
} const titleButton = event.target.closest('[data-equip-title]'); if (titleButton) {
    const title = titleButton.dataset.equipTitle;
    if (!state.unlockedTitles.includes(title))
        return;
    state.title = title;
    save();
    renderAll();
    toast(`${title} equipped.`);
} });
$('favouriteHeroPicker').addEventListener('click', event => { const button = event.target.closest('[data-favourite-hero]'); if (!button)
    return; const name = button.dataset.favouriteHero; const list = state.profile.favouriteHeroes || []; state.profile.favouriteHeroes = list.includes(name) ? list.filter(x => x !== name) : list.length < 3 ? [...list, name] : list.slice(1).concat(name); save(); renderProfile(); });
$('favouriteHeroSearch').addEventListener('input', renderProfile);
$('featuredAchievementPicker').addEventListener('click', event => { const button = event.target.closest('[data-feature-achievement]'); if (!button)
    return; const id = button.dataset.featureAchievement, list = state.profile.featuredAchievements || []; state.profile.featuredAchievements = list.includes(id) ? list.filter(x => x !== id) : list.length < 3 ? [...list, id] : list.slice(1).concat(id); save(); renderProfile(); });
$('profileStatPicker').addEventListener('click', event => { const button = event.target.closest('[data-profile-stat]'); if (!button)
    return; const key = button.dataset.profileStat, items = state.profile.showcaseStats || []; if (items.includes(key))
    state.profile.showcaseStats = items.filter(x => x !== key);
else if (items.length < 4)
    state.profile.showcaseStats = [...items, key];
else {
    toast('Choose up to four showcase statistics.');
    return;
} save(); renderProfile(); });
$('masterySearch').addEventListener('input', renderHeroMastery);
$('masterySort').addEventListener('change', renderHeroMastery);
document.querySelectorAll('[data-mastery-role]').forEach(button => button.addEventListener('click', () => { document.querySelectorAll('[data-mastery-role]').forEach(x => x.classList.toggle('active', x === button)); renderHeroMastery(); }));
$('helpBtn').addEventListener('click', () => startTutorial(0));
$('dashboardExportBtn')?.addEventListener('click', exportCareer);
$('newRunBtn').addEventListener('click', promptNewRun);
$('operationsNewRunBtn').addEventListener('click', promptNewRun);
$('resetCareerBtn').addEventListener('click', promptFullReset);
$('exportSaveBtn').addEventListener('click', exportCareer);
$('importSaveBtn').addEventListener('click', () => $('importSaveFile').click());
$('importSaveFile').addEventListener('change', event => { const file = event.target.files?.[0]; if (file)
    importCareerFile(file); event.target.value = ''; });
$('runHistory').addEventListener('click', event => { const button = event.target.closest('[data-run-summary]'); if (button)
    inspectRun(Number(button.dataset.runSummary)); });
$('fullHistory').addEventListener('click', event => { const button = event.target.closest('[data-result-detail]'); if (button)
    inspectResult(Number(button.dataset.resultDetail)); });
document.addEventListener('click', event => { const button = event.target.closest('button'); if (button && !button.disabled && button.id !== 'soundBtn')
    playSound('tap'); });
$('cancelModal').addEventListener('click', () => closeModal());
$('confirmModal').addEventListener('click', () => { const action = modalAction; closeModal(true); if (typeof action === 'function')
    action(); });
$('modalBackdrop').addEventListener('click', event => { if (event.target === $('modalBackdrop'))
    closeModal(); });
document.addEventListener('keydown', event => { if (!$('modalBackdrop').classList.contains('hide') && event.key === 'Tab') {
    const modal = $('modalBackdrop').querySelector('.modal');
    const focusable = [...modal.querySelectorAll('button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),a[href],[tabindex]:not([tabindex="-1"])')].filter(el => el.offsetParent !== null);
    if (!focusable.length) {
        event.preventDefault();
        return;
    }
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
    }
    else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    }
} if (event.key === 'Escape' && !$('modalBackdrop').classList.contains('hide'))
    closeModal();
else if (event.key === 'Escape' && liveThemePreviewId)
    exitLiveThemePreview(); });
const _loadWithSoundDefaultV2 = load;
load = function () {
    let stored = null;
    try {
        stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    }
    catch { }
    const loaded = _loadWithSoundDefaultV2();
    if (loaded && stored?.settings?.soundDefaultVersion !== 2) {
        state.settings.sound = true;
        state.settings.soundDefaultApplied = true;
        state.settings.soundDefaultVersion = 2;
        save();
    }
    return loaded;
};
// Only offer initial run setup when this browser has no career data yet.
// Check before load()/save() and career-slot bootstrapping create the first save.
let hasExistingCareerOnEntry = true;
try {
    hasExistingCareerOnEntry = !!(localStorage.getItem(STORAGE_KEY) || localStorage.getItem(CAREER_SLOTS_KEY));
}
catch (error) {
    console.warn('Could not check the existing career before startup:', error);
}
if (!load()) {
    state = freshState();
    normalizeExtendedState();
    normalizeExpansionState();
    initialiseRun();
    initialiseFieldQuests();
    buildBoard();
    save();
}
normalizeExpansionState();
ensureCareerSlotBootstrap();
renderAll();
showView(state.phase === 'hero' ? 'hero' : state.phase === 'match' ? 'match' : 'overview');
if (state.phase === 'hero')
    renderHeroSelect();
if (state.phase === 'match')
    renderMatch();
if (!hasExistingCareerOnEntry)
    promptNewRun(true);
